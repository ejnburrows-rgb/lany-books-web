import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  answerShop,
  byId,
  SHOP_TOPICS,
  type Lang,
  type ShopLink,
  type ShopReply,
} from '../lib/gretel-lany';

type Message = {
  from: 'user' | 'gretel';
  text: string;
  links?: ShopLink[];
  lang?: Lang;
  next?: string[];
};

type Props = {
  initialLang: Lang;
  onOpen: () => void;
};

const GRETEL_IMG = '/images/gretel/gretel-headset.jpg';

const INTRO: Record<Lang, { greeting: string; subtitle: string; placeholder: string; buttonLabel: string }> = {
  es: {
    greeting: '¡Hola! Soy Gretel. Te ayudo a conocer los libros y materiales de LANY Books. ¿Qué te gustaría saber?',
    subtitle: 'Asistente LANY Books',
    placeholder: 'Escribe tu pregunta…',
    buttonLabel: 'Pregúntale a Gretel',
  },
  en: {
    greeting: "Hi! I'm Gretel. I can help you learn about LANY Books materials and teaching kits. What would you like to explore?",
    subtitle: 'LANY Books Assistant',
    placeholder: 'Type your question…',
    buttonLabel: 'Ask Gretel',
  },
};

function playVoice(text: string, lang: Lang) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === 'en' ? 'en-US' : 'es-ES';
  utterance.rate = 0.95;
  utterance.pitch = 1.15;
  window.speechSynthesis.speak(utterance);
}

export function GretelAssistant({ initialLang, onOpen }: Props) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>(initialLang);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [autoVoice, setAutoVoice] = useState(false);
  const [listening, setListening] = useState(false);
  const [hasSpeechRecognition, setHasSpeechRecognition] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLang(initialLang);
  }, [initialLang]);

  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    setHasSpeechRecognition(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
  }, []);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, typing, open]);

  const switchLanguage = (newLang: Lang) => {
    setLang(newLang);
    window.speechSynthesis?.cancel();
    setMessages([]);
  };

  const handleAsk = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || typing) return;

    setMessages((prev) => [...prev, { from: 'user', text: trimmed, lang }]);
    setInput('');
    setTyping(true);

    const reply: ShopReply = answerShop(trimmed, lang);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: 'gretel',
          text: reply.text,
          links: reply.links,
          lang: reply.lang,
          next: reply.next,
        },
      ]);
      setTyping(false);

      if (autoVoice) {
        playVoice(reply.text, reply.lang);
      }
    }, 450);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleAsk(input);
  };

  const startListening = () => {
    const w = window as unknown as Record<string, new () => any>;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;

    const recognizer = new SR();
    recognizer.lang = lang === 'en' ? 'en-US' : 'es-ES';
    recognizer.interimResults = false;
    recognizer.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      handleAsk(text);
    };
    recognizer.onend = () => setListening(false);
    recognizer.onerror = () => setListening(false);
    setListening(true);
    recognizer.start();
  };

  const greeting: Message = { from: 'gretel', text: INTRO[lang].greeting, lang, next: SHOP_TOPICS };
  const lastMessage = messages.at(-1) ?? greeting;

  return (
    <>
      <button
        type="button"
        className="gretelLauncher"
        onClick={() => {
          onOpen();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={INTRO[lang].buttonLabel}
      >
        <img src={GRETEL_IMG} alt="" className="gretelLauncherAvatar" />
        <span className="gretelLauncherText">
          <span className="gretelLauncherTitle">Gretel</span>
        </span>
      </button>
      {open && (
        <dialog
          ref={dialogRef}
          className="gretelDrawer no-print"
          onClose={() => setOpen(false)}
          lang={lang}
          aria-label={INTRO[lang].subtitle}
        >
          <header className="gretelDrawerHeader">
            <div className="gretelHeaderProfile">
              <img src={GRETEL_IMG} alt="Gretel" className="gretelHeaderAvatar" />
              <div>
                <h2 className="gretelHeaderTitle">Gretel</h2>
                <p className="gretelHeaderSub">{INTRO[lang].subtitle}</p>
              </div>
            </div>

            <div className="gretelHeaderActions">
              <button
                type="button"
                className={`gretelVoiceToggle ${autoVoice ? 'active' : ''}`}
                onClick={() => setAutoVoice((v) => !v)}
                aria-pressed={autoVoice}
                title={lang === 'en' ? 'Auto read aloud' : 'Lectura automática en voz alta'}
                aria-label={lang === 'en' ? 'Toggle speech voice' : 'Alternar voz en audio'}
              >
                🔊
              </button>

              <div className="gretelLangPills">
                <button
                  type="button"
                  className={lang === 'es' ? 'active' : ''}
                  onClick={() => switchLanguage('es')}
                >
                  ES
                </button>
                <button
                  type="button"
                  className={lang === 'en' ? 'active' : ''}
                  onClick={() => switchLanguage('en')}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                className="gretelCloseBtn"
                onClick={() => {
                  window.speechSynthesis?.cancel();
                  dialogRef.current?.close();
                }}
                aria-label={lang === 'en' ? 'Close Gretel' : 'Cerrar Gretel'}
              >
                ✕
              </button>
            </div>
          </header>

          <div className="gretelMessages" tabIndex={0} aria-live="polite">
            {[greeting, ...messages].map((m, idx) => (
              <div
                key={idx}
                className={`gretelMsgRow ${m.from === 'user' ? 'userRow' : 'gretelRow'}`}
              >
                {m.from === 'gretel' && (
                  <img src={GRETEL_IMG} alt="" className="gretelMsgAvatar" />
                )}
                <div className={`gretelBubble ${m.from === 'user' ? 'userBubble' : 'gretelBubbleStyle'}`}>
                  <p className="gretelBubbleText" lang={m.lang}>{m.text}</p>

                  {m.links && m.links.length > 0 && (
                    <div className="gretelLinkList">
                      {m.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className="gretelSectionLink"
                          lang={m.lang}
                          onClick={() => dialogRef.current?.close()}
                        >
                          → {link.label[m.lang ?? lang]}
                        </a>
                      ))}
                    </div>
                  )}

                  {m.from === 'gretel' && (
                    <button
                      type="button"
                      className="gretelPlayAudioBtn"
                      onClick={() => playVoice(m.text, m.lang ?? lang)}
                      aria-label={lang === 'en' ? 'Listen to answer' : 'Escuchar respuesta'}
                      title={lang === 'en' ? 'Listen to answer' : 'Escuchar respuesta'}
                    >
                      ▶ {lang === 'en' ? 'Listen' : 'Escuchar'}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="gretelMsgRow gretelRow">
                <img src={GRETEL_IMG} alt="" className="gretelMsgAvatar" />
                <div className="gretelBubble gretelBubbleStyle gretelTyping">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {!typing && lastMessage?.from === 'gretel' && lastMessage.next && (
            <div className="gretelChipsBar" aria-label={lang === 'es' ? 'Temas sugeridos' : 'Suggested topics'}>
              {lastMessage.next.map((topicId) => {
                const topic = byId(topicId);
                if (!topic) return null;
                const label = topic.ask[lang];
                return (
                  <button
                    key={topicId}
                    type="button"
                    className="gretelTopicChip"
                    onClick={() => handleAsk(label)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          <form className="gretelInputBar" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={listening ? (lang === 'en' ? 'Listening…' : 'Escuchando…') : INTRO[lang].placeholder}
              aria-label={INTRO[lang].placeholder}
              disabled={typing}
            />

            {hasSpeechRecognition && (
              <button
                type="button"
                className={`gretelMicBtn ${listening ? 'listening' : ''}`}
                onClick={startListening}
                disabled={typing || listening}
                aria-label={lang === 'en' ? 'Voice dictation' : 'Dictar por voz'}
              >
                🎤
              </button>
            )}

            <button
              type="submit"
              className="gretelSendBtn"
              disabled={!input.trim() || typing}
              aria-label={lang === 'en' ? 'Send message' : 'Enviar mensaje'}
            >
              ➤
            </button>
          </form>
        </dialog>
      )}
    </>
  );
}
