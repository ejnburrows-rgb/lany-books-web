import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { getBrochureSpreads, physicalKitComponents, type BrochureSpread } from '../config/brochureData'

interface CartillaBrochureProps {
  lang: 'en' | 'es'
}

type BrochureTab = 'interactive' | 'all-pages'

const spanishAvailability = {
  'AVAILABLE NOW': 'Disponible',
  'OPTIONAL': 'Complementario',
  'COMING SOON': 'Próximamente',
  'REVIEW REQUIRED': 'Por confirmar',
  'CONCEPT': 'Concepto',
}

type BrochureImage = {
  src: string
  title: string
  caption: string
}

export function CartillaBrochure({ lang }: CartillaBrochureProps) {
  const spreads = getBrochureSpreads(lang)
  const kitItems = physicalKitComponents[lang]

  const printStack = useRef<HTMLDivElement>(null)
  const [activeTab, setActiveTab] = useState<BrochureTab>('interactive')
  const [activeSpreadIndex, setActiveSpreadIndex] = useState(0)
  const [lightboxItem, setLightboxItem] = useState<BrochureImage | null>(null)

  const currentSpread = spreads[activeSpreadIndex] || spreads[0]

  const handlePrintBrochure = async () => {
    flushSync(() => setActiveTab('all-pages'))
    const images = Array.from(printStack.current?.querySelectorAll('img') ?? [])
    await Promise.allSettled([document.fonts.ready, ...images.map((image) => image.decode())])
    window.print()
  }

  const openImageInLightbox = (src: string, title: string, caption: string) => {
    setLightboxItem({ src, title, caption })
  }

  const renderSpreadPage = (spread: BrochureSpread, index: number, isFullView = false) => (
    <article
      key={spread.id}
      className={`brochure-page-sheet ${isFullView ? 'brochure-page-sheet--print' : ''}`}
      data-testid={`brochure-page-${index + 1}`}
    >
      {/* Top Editorial Running Header */}
      <header className="brochure-sheet-header">
        <div className="brochure-sheet-brand">
          <img
            src="/images/gretel/logo-open-book.png"
            alt="LANY Books"
            className="brochure-sheet-logo"
          />
          <div>
            <span className="brochure-sheet-imprint">
              {lang === 'es' ? 'Editorial LANY Books' : 'LANY Books Publishing'} · La Cartilla de Gretel
            </span>
            <strong className="brochure-sheet-folio">{spread.pageNumber}</strong>
          </div>
        </div>
        <span className="brochure-sheet-badge">{spread.badge}</span>
      </header>

      {/* Main Editorial Spread Body */}
      <div className="brochure-sheet-grid">
        {/* Left Column: Narrative, Pedagogical Sequence, Highlights & Specimen Box */}
        <div className="brochure-sheet-narrative">
          <div className="brochure-sheet-title-group">
            <span className="brochure-page-pill">
              {lang === 'es'
                ? `Página ${String(spread.pageIndex).padStart(2, '0')} de 10`
                : `Page ${String(spread.pageIndex).padStart(2, '0')} of 10`}
            </span>
            <h3 className="brochure-sheet-title">{spread.title}</h3>
            <p className="brochure-sheet-subtitle">{spread.subtitle}</p>
          </div>

          <p className="brochure-sheet-desc">{spread.description}</p>

          <div className="brochure-highlights-card">
            <h4>{spread.highlightsTitle}</h4>
            <ul className="brochure-highlights-list">
              {spread.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          {spread.ecosystemTags ? (
            <div className="brochure-ecosystem-tags">
              {spread.ecosystemTags.map((tagItem) => (
                <div key={tagItem.label} className="brochure-eco-row">
                  <div className="brochure-eco-row__top">
                    <strong>{tagItem.label}</strong>
                    <span
                      className={`brochure-status-tag brochure-status-tag--${tagItem.status
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`}
                    >
                      {lang === 'es' ? spanishAvailability[tagItem.status] : tagItem.status}
                    </span>
                  </div>
                  <p>{tagItem.detail}</p>
                </div>
              ))}
            </div>
          ) : null}

          {spread.sampleBox ? (
            <div className="brochure-specimen-box">
              <div className="brochure-specimen-header">
                <span className="brochure-specimen-kicker">{spread.sampleBox.kicker}</span>
                <strong>{spread.sampleBox.heading}</strong>
              </div>
              <div className="brochure-specimen-lines">
                {spread.sampleBox.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              {spread.sampleBox.vocab ? (
                <div className="brochure-specimen-vocab">
                  {spread.sampleBox.vocab.map((word) => (
                    <span key={word} className="brochure-vocab-chip">
                      {word}
                    </span>
                  ))}
                </div>
              ) : null}
              <p className="brochure-specimen-footer">{spread.sampleBox.footerNote}</p>
            </div>
          ) : null}
        </div>

        {/* Right Column: Upgraded Approved Visual Assets with Layered Presentation */}
        <div className="brochure-sheet-visuals">
          <figure className="brochure-visual-card brochure-visual-card--primary">
            <div className="brochure-visual-frame">
              <img
                src={spread.primaryImage}
                alt={spread.primaryImageAlt}
                loading={isFullView || index === 0 ? 'eager' : 'lazy'}
                onClick={() =>
                  openImageInLightbox(spread.primaryImage, spread.title, spread.primaryImageCaption)
                }
              />
              <button
                type="button"
                className="brochure-zoom-btn no-print"
                onClick={() =>
                  openImageInLightbox(spread.primaryImage, spread.title, spread.primaryImageCaption)
                }
              >
                {lang === 'es' ? 'Ampliar imagen ↗' : 'Enlarge image ↗'}
              </button>
            </div>
            <figcaption>{spread.primaryImageCaption}</figcaption>
          </figure>

          <figure className="brochure-visual-card brochure-visual-card--secondary">
            <div className="brochure-visual-frame brochure-visual-frame--secondary">
              <img
                src={spread.secondaryImage}
                alt={spread.secondaryImageAlt}
                loading={isFullView ? 'eager' : 'lazy'}
                onClick={() =>
                  openImageInLightbox(
                    spread.secondaryImage,
                    spread.title,
                    spread.secondaryImageCaption
                  )
                }
              />
            </div>
            <figcaption>{spread.secondaryImageCaption}</figcaption>
          </figure>
        </div>
      </div>

      {/* Consistent Editorial Page Footer */}
      <footer className="brochure-sheet-footer">
        <span>
          {lang === 'es'
            ? 'La Cartilla de Gretel · Autora: Leonor Lopetegui · Ilustraciones: Estela de Armas Plasencia'
            : 'La Cartilla de Gretel · Author: Leonor Lopetegui · Illustrations: Estela de Armas Plasencia'}
        </span>
        <strong>
          LANY Books LLC ·{' '}
          {lang === 'es'
            ? `Página ${String(spread.pageIndex).padStart(2, '0')} / 10`
            : `Page ${String(spread.pageIndex).padStart(2, '0')} / 10`}
        </strong>
      </footer>
    </article>
  )

  return (
    <section
      id="brochure"
      className="section brochure-section"
      aria-labelledby="brochure-section-title"
    >
      {/* Top Header & Navigation Controls */}
      <div className="brochure-top-bar no-print">
        <div className="brochure-top-intro">
          <div className="eyebrowPill">
            <img
              src="/images/gretel/logo-open-book.png"
              alt=""
              className="eyebrowMiniLogo"
            />
            <p className="eyebrow">
              {lang === 'es'
                ? 'Documento de Marketing del Producto Físico · 10 Páginas'
                : 'Redesigned Physical-Product Marketing Document · 10 Pages'}
            </p>
          </div>
          <h2 id="brochure-section-title">
            {lang === 'es'
              ? 'Folleto Oficial Rediseñado: La Cartilla de Gretel (Edición Física)'
              : 'Redesigned Official Brochure: La Cartilla de Gretel (Physical Edition)'}
          </h2>
          <p className="lead">
            {lang === 'es'
              ? 'Una edición editorial cálida, colorida y fiel a la estética de LANY Books que reemplaza el folleto PDF antiguo con todas las fotografías e ilustraciones mejoradas y aprobadas.'
              : 'An editorial-quality, warm, colorful marketing brochure matching LANY Books aesthetics — replacing the legacy PDF with your upgraded, owner-approved product and classroom imagery.'}
          </p>
        </div>

        <div className="brochure-export-actions">
          <button
            type="button"
            className="button primary"
            onClick={handlePrintBrochure}
            data-testid="print-brochure-btn"
          >
            {lang === 'es' ? 'Imprimir / Guardar PDF (10 Páginas)' : 'Print / Save 10-Page PDF'}
          </button>
        </div>
      </div>

      {/* Main Workspace Mode Tabs */}
      <div className="brochure-mode-tabs no-print" role="tablist" aria-label={lang === 'es' ? 'Vistas del folleto' : 'Brochure views'}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'interactive'}
          className={`brochure-mode-tab ${activeTab === 'interactive' ? 'active' : ''}`}
          onClick={() => setActiveTab('interactive')}
        >
          {lang === 'es' ? '1. Folleto Interactivo (10 Páginas)' : '1. Interactive 10-Page Brochure'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'all-pages'}
          className={`brochure-mode-tab ${activeTab === 'all-pages' ? 'active' : ''}`}
          onClick={() => setActiveTab('all-pages')}
        >
          {lang === 'es'
            ? '2. Ver las 10 páginas'
            : '2. View all 10 pages'}
        </button>
      </div>

      {/* TAB 1: Interactive 10-Page Brochure Inspector */}
      {activeTab === 'interactive' ? (
        <div className="brochure-interactive-view">
          {/* 10-Page Selector Strip */}
          <div className="brochure-page-selector no-print" role="navigation" aria-label={lang === 'es' ? 'Páginas del folleto' : 'Brochure pages'}>
            {spreads.map((spread, idx) => (
              <button
                key={spread.id}
                type="button"
                className={`brochure-page-btn ${idx === activeSpreadIndex ? 'active' : ''}`}
                onClick={() => setActiveSpreadIndex(idx)}
                data-testid={`select-brochure-page-${idx + 1}`}
              >
                <span className="brochure-page-btn__num">P.{String(idx + 1).padStart(2, '0')}</span>
                <span className="brochure-page-btn__label">
                  {spread.pageNumber.split('·')[1]?.trim() || spread.title}
                </span>
              </button>
            ))}
          </div>

          {/* Active Spread Sheet */}
          {renderSpreadPage(currentSpread, activeSpreadIndex, false)}

          {/* Bottom Prev / Next Page Bar */}
          <div className="brochure-pagination-bar no-print">
            <button
              type="button"
              className="button secondary"
              disabled={activeSpreadIndex === 0}
              onClick={() => setActiveSpreadIndex((current) => Math.max(0, current - 1))}
            >
              {lang === 'es' ? '← Página anterior' : '← Previous Page'}
            </button>
            <span className="brochure-pagination-status">
              {lang === 'es'
                ? `Mostrando Página ${activeSpreadIndex + 1} de ${spreads.length}`
                : `Viewing Page ${activeSpreadIndex + 1} of ${spreads.length}`}
            </span>
            <button
              type="button"
              className="button primary"
              disabled={activeSpreadIndex === spreads.length - 1}
              onClick={() =>
                setActiveSpreadIndex((current) => Math.min(spreads.length - 1, current + 1))
              }
            >
              {lang === 'es' ? 'Página siguiente →' : 'Next Page →'}
            </button>
          </div>
        </div>
      ) : null}

      {/* TAB 2: Full 10-Page Print / PDF View + Complete 10-Piece Kit Inventory */}
      {activeTab === 'all-pages' ? (
        <div className="brochure-all-pages-stack" ref={printStack}>
          {spreads.map((spread, idx) => renderSpreadPage(spread, idx, true))}

          {/* Complete 10-Piece Kit Reference Sheet */}
          <div className="brochure-kit-inventory-card no-print">
            <div className="brochure-kit-inventory-header">
              <div>
                <p className="eyebrow">
                  {lang === 'es'
                    ? 'Materiales del aula'
                    : 'Classroom materials'}
                </p>
                <h3>
                  {lang === 'es'
                    ? 'Componentes Incluidos en el Paquete Físico Completo'
                    : 'Components Included in the Complete Physical Package'}
                </h3>
              </div>
              <img
                src="/images/gretel/logo-open-book.png"
                alt="LANY Books"
                className="brochure-sheet-logo"
              />
            </div>

            <div className="brochure-kit-grid">
              {kitItems.map((item) => (
                <div key={item.num} className="brochure-kit-item">
                  <div className="brochure-kit-item__top">
                    <span className="brochure-kit-num">{item.num}</span>
                    <span className="brochure-kit-cat">{item.category}</span>
                  </div>
                  <strong>{item.name}</strong>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {lightboxItem ? (
        <div
          className="brochure-lightbox no-print"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div className="brochure-lightbox__card" onClick={(e) => e.stopPropagation()}>
            <div className="brochure-lightbox__top">
              <div>
                <h4>{lightboxItem.title}</h4>
              </div>
              <button
                type="button"
                className="smallButton dark"
                onClick={() => setLightboxItem(null)}
              >
                {lang === 'es' ? 'Cerrar ✕' : 'Close ✕'}
              </button>
            </div>
            <div className="brochure-lightbox__img-box">
              <img src={lightboxItem.src} alt={lightboxItem.title} />
            </div>
            <p className="brochure-lightbox__caption">{lightboxItem.caption}</p>
          </div>
        </div>
      ) : null}
    </section>
  )
}
