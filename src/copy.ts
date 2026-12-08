export type Lang = 'en' | 'es'
export type Credit = [string, string]

export const copy = {
  en: {
    pageTitle: 'La Cartilla de Gretel — Spanish Reading Program | LANY Books',
    skipToContent: 'Skip to content',
    nav: ['Home', 'Brochure', 'Method', 'Editions', 'Complete Kit', 'Retailers', 'Schools', 'Author', 'Contact'],
    navAria: 'Main navigation',
    brandAria: 'LANY Books home',
    menuToggleAria: 'Toggle navigation menu',
    trustAria: 'About La Cartilla de Gretel',
    coverAlt: 'La Cartilla de Gretel — Student book cover',
    coverLoading: 'Cover photo loading',
    kitAlt: 'La Cartilla de Gretel — 92-page Student Workbook and Classroom Phonetic Curriculum',
    kitLoading: 'Curriculum preview loading',
    flipchartLoading: 'Flipchart page loading',
    toggle: 'Español',
    eyebrow: 'LANY Books Publishing presents',
    title: 'La Cartilla de Gretel',
    subtitle: 'A phonetic Spanish reading and writing program for Kindergarten, First Grade, and Second Grade.',
    heroText:
      'A structured Spanish literacy curriculum by veteran educator Leonor Lopetegui that guides children step by step from the five pure vowel sounds to syllables, words, sentences, paragraphs, and poems — in print and digital formats.',
    viewIncluded: "View What's Included",
    exploreMaterials: 'Compare Print & Classroom Editions',
    requestInfo: 'Request Information',
    trust: [
      'Created by veteran educator Leonor Lopetegui',
      '100% Native Spanish Controlled Phonetic Method',
      'Kindergarten, 1st & 2nd Grade',
      'Student Workbook & Classroom Materials'
    ],
    heroPills: [
      [
        '92-Page Student Workbook',
        '24 structured Spanish phonics lessons progressing from pure vowels to syllables, words, sentences, and poems'
      ],
      [
        'Classroom Materials',
        'Classroom flipchart, reproducible charts, homework, and evaluations'
      ],
      [
        'LANY Books Publishing House',
        'Publisher of La Cartilla de Gretel by Leonor Lopetegui'
      ]
    ] as [string, string][],
    programLabel: 'How the Program Works',
    methodTitle: 'A controlled Spanish phonetic method that builds step by step.',
    methodSteps: [
      [
        'Pure Vowel & Letter Sounds',
        'Children master the 5 invariant Spanish vowel sounds (A, E, I, O, U) and initial consonants through clear visual and auditory associations.'
      ],
      [
        'Controlled Syllables',
        'Each consonant is paired systematically with the 5 vowels (ma, me, mi, mo, mu) so students decode syllables naturally without guessing.'
      ],
      [
        'Complete Spanish Words',
        'Students combine only the syllables they have already mastered to read and write real Spanish words with immediate comprehension.'
      ],
      [
        'Meaningful Sentences',
        'Learners transition smoothly from individual words to structured, age-appropriate sentences in both print and script.'
      ],
      [
        'Connected Paragraphs',
        'Short reading passages strengthen fluency, reading comprehension, dictation, and expressive Spanish writing.'
      ],
      [
        'Musical Poems & Stories',
        'Every unit culminates in rhythmic flipchart poems and stories that celebrate fluency, pronunciation, and love for reading.'
      ]
    ],
    methodText: [
      'La Cartilla de Gretel is a comprehensive program for Kindergarten, First Grade, and Second Grade that teaches the true mechanics of reading and writing in Spanish.',
      'Unlike sight-word memorization, the method uses clear sound associations and a strictly controlled sequence from letter sounds to syllables, words, sentences, paragraphs, and poems.',
      'Every letter and phonetic sound is explicitly introduced and practiced before it ever appears in a word or sentence — ensuring zero guesswork and 100% decoding confidence.'
    ],
    diffLabel: 'Why It Is Different From Any Other Program',
    diffTitle: 'Purpose-built for the Spanish language — never a translation of English phonics.',
    diffLead:
      'Many Spanish reading materials simply translate English sight-word curricula. La Cartilla de Gretel was engineered from the ground up around how children actually hear, blend, and write Spanish.',
    diffPillars: [
      [
        'Native Syllable-Timed Spanish Phonetics',
        'Built around the 5 pure, unchanging vowel sounds of Spanish (A, E, I, O, U) and direct consonant-vowel blending rather than English letter-name or sight-word memorization.'
      ],
      [
        '100% Controlled Sequence — Zero Guessing',
        'Students never face a word containing a letter or syllable they have not yet learned. Every page builds logically on the previous lesson so children experience continuous success.'
      ],
      [
        'Coordinated Print Materials',
        'The Student Workbook, reproducible syllable charts, and classroom flipchart follow the same phonics sequence.'
      ],
      [
        'Over 50 Years of Classroom Proven Results',
        'Created and refined across five decades of real classroom teaching by educator Leonor Lopetegui for Kindergarten, First Grade, and Second Grade learners.'
      ]
    ] as [string, string][],
    publishingLabel: 'LANY Books Publishing & Imprint',
    publishingTitle: 'Spanish reading materials from LANY Books',
    publishingLead:
      'LANY Books LLC is the imprint for La Cartilla de Gretel by Leonor Lopetegui.',
    publishingCards: [
      [
        'Print Student Workbooks & Classroom Editions',
        'Clear, flexible formats for individual students, classrooms, and schools',
        'Formats shown include an individual Student Workbook (24 phonics lessons), a 10-copy Print Classroom Pack with reproducible syllable charts, or a 25-copy Full Classroom Kit with the classroom flipchart.'
      ],
      [
        'Upcoming Books by Leonor Lopetegui',
        'Expanding the LANY Books Publishing catalog',
        'Beyond La Cartilla de Gretel, LANY Books is preparing additional Spanish educational titles, readers, and children’s books authored by veteran educator Leonor Lopetegui.'
      ]
    ] as [string, string, string][],
    retailTitle: 'Retailer listings',
    retailLead: 'Check the listing for current format, price, and availability.',
    retailPending: 'No verified retailer listings are currently published.',
    buyLabel: 'Print & Classroom Editions',
    buyTitle: 'Transparent formats for families, teachers, and classrooms.',
    buyLead: 'Online checkout is not enabled. Each edition below lists its exact included materials so you can request the format that fits your classroom or home.',
    contactCta: 'Contact for more information',
    packageLabel: 'Curriculum Materials Architecture',
    includedTitle: 'How the complete classroom curriculum materials are organized',
    includedLead: 'When schools adopt the complete classroom presentation system, the materials are organized into three clear instructional categories:',
    packageGroups: [
      ['Student practice materials', ['92-page Student Workbook (24 sequential phonics lessons)', 'Reproducible homework practice pages', 'Reproducible syllabic and vowel charts']],
      ['Teacher & assessment materials', ["Teacher's Guide", 'Reproducible student evaluations', 'Evaluation answer key', 'Answer key to the syllabic charts']],
      ['Classroom presentation materials', ['17" × 22" tabletop flipchart and easel', 'Audio recordings of the poems included in the flipchart', '5 felt vowel dolls (a, e, i, o, u)']]
    ] as [string, string[]][],
    packageNote: 'Note: Individual Student Workbooks (1 copy) and 10-Copy Classroom Packs are ordered separately from the full classroom presentation materials. See the edition cards above for exact contents.',
    schoolsLabel: 'For schools & teachers',
    schoolsTitle: 'School and classroom inquiries.',
    schoolsLead: 'Contact LANY Books for current availability, pricing, and ordering information for classroom or school use.',
    schoolsPoints: [
      'Current classroom-set availability',
      'Current school-ordering options',
      'Product and package information',
      'Availability and pricing by request'
    ],
    schoolsCta: 'Request school information',
    schoolsNote: 'Use the form below for current school-ordering details.',
    authorLegacyLabel: 'Author legacy',
    authorTitle: 'About the Author — Leonor Lopetegui',
    authorLead: 'Educator, author, and creator of La Cartilla de Gretel.',
    authorText: [
      'Leonor Lopetegui dedicated more than 50 years to teaching and educational leadership.',
      'Her work focused on Spanish literacy and classroom instruction, helping generations of children read and write with confidence.',
      'La Cartilla de Gretel reflects that lifelong educational work, with additional books in preparation through LANY Books.'
    ],
    dedicationLabel: "In the author's words",
    dedicationParas: [
      'To my daughter Nora Bethsy, to my nieces Sofía M. Destefano and Alexa G. Flores, and to all the children who study Spanish.',
      'This book was born in the classroom, and to the classroom I want it to return.'
    ],
    dedicationAttribution: '— Leonor Lopetegui, the author',
    honorsTitle: 'Author background',
    honors: [
      'More than 50 years as an educator',
      'Focus on Spanish literacy and education',
      'Creator of the phonetic method used in La Cartilla de Gretel'
    ],
    creditsLabel: 'LANY Books',
    creditsTitle: 'Official credits',
    credits: [
      ['Author', 'Leonor Lopetegui'],
      ['Illustrator', 'Estela de Armas Plasencia'],
      ['Contributors', 'Silvia Díez and Aída Fernández'],
      ['Digital adaptation', 'Emilio José Novo'],
      ['Imprint', 'LANY Books']
    ] as Credit[],
    interestFormLabel: 'Interest form',
    contactTitle: 'Request information',
    contactLead: 'For parents, teachers, schools, distributors, and bookstores. Ask for current availability, pricing, or ordering details.',
    name: 'Name',
    email: 'Email',
    organization: 'School or organization',
    grade: 'Grade level',
    students: 'Approximate number of students',
    timeframe: 'Timeframe',
    role: 'Interested as',
    roles: ['Parent', 'Teacher', 'School', 'Distributor or bookstore'],
    message: 'Message',
    contactPending: 'The online inquiry form is currently unavailable.',
    formSending: 'Sending...',
    formSuccess: 'Thank you. Your message has been sent; we will be in touch.',
    formError: 'Something went wrong. Please try again, or use the published contact email when available.',
    footer: 'Spanish literacy materials and books presented by LANY Books Publishing.',
    faqLabel: 'Frequently asked questions',
    faqTitle: 'Common questions',
    faqItems: [
      { q: 'What grades is La Cartilla de Gretel designed for?', a: 'Kindergarten, First Grade, and Second Grade.' },
      {
        q: 'What is the difference between the Student Workbook, the 10-Copy Pack, and the Full Classroom Kit?',
        a: 'The Student Workbook is a single 92-page book for one child. The 10-Copy Pack includes 10 student workbooks plus reproducible syllable charts. The Full Classroom Kit includes 25 student workbooks, the classroom flipchart, and reproducible syllable charts.'
      },
      { q: 'Is the student book available separately?', a: 'The individual Student Workbook is shown in Editions. Current availability is unconfirmed.' },
      {
        q: 'How does the phonetic method work?',
        a: 'It uses sound associations and progresses systematically from pure Spanish vowels to controlled syllables, words, sentences, paragraphs, and poems.'
      },
      {
        q: 'How can a school request information?',
        a: 'See the Contact section for current inquiry options.'
      }
    ]
  },
  es: {
    pageTitle: 'La Cartilla de Gretel — Programa de lectura en español | LANY Books',
    skipToContent: 'Saltar al contenido',
    nav: ['Inicio', 'Folleto', 'Método', 'Ediciones', 'Kit Completo', 'Librerías', 'Escuelas', 'Autora', 'Contacto'],
    navAria: 'Navegación principal',
    brandAria: 'Inicio de LANY Books',
    menuToggleAria: 'Alternar menú de navegación',
    trustAria: 'Acerca de La Cartilla de Gretel',
    coverAlt: 'La Cartilla de Gretel — Portada del libro del alumno',
    coverLoading: 'Cargando foto de portada',
    kitAlt: 'La Cartilla de Gretel — Libro del Alumno de 92 páginas y programa fonético en español',
    kitLoading: 'Cargando vista previa del programa',
    flipchartLoading: 'Cargando página del rotafolio',
    toggle: 'English',
    eyebrow: 'LANY Books Publishing presenta',
    title: 'La Cartilla de Gretel',
    subtitle: 'Un programa fonético de lectura y escritura en español para Kindergarten, Primer Grado y Segundo Grado.',
    heroText:
      'Un programa estructurado de lectoescritura en español creado por la educadora Leonor Lopetegui que guía al niño paso a paso desde las cinco vocales hasta sílabas, palabras, oraciones, párrafos y poemas.',
    viewIncluded: 'Ver qué incluye',
    exploreMaterials: 'Ver Ediciones Impresas y de Aula',
    requestInfo: 'Solicitar información',
    trust: [
      'Creado por la educadora Leonor Lopetegui',
      'Método fonético 100% nativo del español',
      'Kindergarten, 1.º y 2.º Grado',
      'Libro del alumno y materiales para el aula'
    ],
    heroPills: [
      [
        'Libro del Alumno de 92 Páginas',
        '24 lecciones fonéticas secuenciales desde las cinco vocales hasta sílabas, palabras, oraciones y poemas'
      ],
      [
        'Materiales para el Aula',
        'Rotafolio, láminas reproducibles, tareas y evaluaciones'
      ],
      [
        'Casa Editorial LANY Books',
        'Sello editorial de La Cartilla de Gretel, de Leonor Lopetegui'
      ]
    ] as [string, string][],
    programLabel: 'Cómo Funciona el Programa',
    methodTitle: 'Un método fonético controlado en español que avanza paso a paso.',
    methodSteps: [
      [
        'Sonidos puros de vocales y letras',
        'Los niños dominan primero las 5 vocales invariables del español (A, E, I, O, U) y las consonantes mediante asociaciones visuales y auditivas claras.'
      ],
      [
        'Sílabas controladas',
        'Cada consonante se une de forma sistemática con las 5 vocales (ma, me, mi, mo, mu) para decodificar con seguridad y sin adivinar.'
      ],
      [
        'Palabras completas en español',
        'Los alumnos combinan únicamente las sílabas ya aprendidas para leer y escribir palabras reales con comprensión inmediata.'
      ],
      [
        'Oraciones con sentido',
        'Transición natural de palabras individuales a oraciones completas tanto en letra de molde como en cursiva.'
      ],
      [
        'Párrafos conectados',
        'Lecturas breves y estructuradas que fortalecen la fluidez, la comprensión lectora, el dictado y la redacción.'
      ],
      [
        'Poemas musicales y cuentos',
        'Cada etapa culmina con los poemas rítmicos del rotafolio que celebran la entonación, el vocabulario y el amor por la lectura.'
      ]
    ],
    methodText: [
      'La Cartilla de Gretel es un programa integral para estudiantes de Kindergarten, Primer Grado y Segundo Grado que enseña la verdadera mecánica de la lectura y la escritura en español.',
      'A diferencia de la memorización visual de palabras sueltas, el método utiliza asociaciones fonéticas claras y una secuencia controlada desde los sonidos de las letras hasta sílabas, palabras, oraciones, párrafos y poemas.',
      'Cada letra y sonido fonético se presenta y practica antes de aparecer en cualquier palabra u oración posterior, eliminando las adivinanzas y logrando una lectura segura.'
    ],
    diffLabel: 'Por Qué Es Diferente a Cualquier Otro Programa',
    diffTitle: 'Creado desde su raíz para el idioma español — nunca una traducción del inglés.',
    diffLead:
      'Muchos programas adaptan métodos anglosajones de memorización visual. La Cartilla de Gretel fue diseñada específicamente para la estructura fonética y silábica real del español.',
    diffPillars: [
      [
        'Fonética Silábica Nativa del Español',
        'Basado en los 5 sonidos puros e invariables de las vocales en español (A, E, I, O, U) y la unión directa consonante-vocal, sin depender de memorizar palabras enteras.'
      ],
      [
        'Secuencia 100% Controlada — Cero Adivinanzas',
        'El alumno nunca encuentra una palabra con letras o sílabas que no haya aprendido antes. Cada página construye sobre la anterior con éxito garantizado.'
      ],
      [
        'Materiales impresos coordinados',
        'El libro del alumno, las láminas silábicas reproducibles y el rotafolio siguen la misma secuencia fonética.'
      ],
      [
        'Más de 50 Años de Experiencia Real en el Aula',
        'Creado y perfeccionado durante cinco décadas de enseñanza directa por la educadora Leonor Lopetegui para niños de Kindergarten, 1.º y 2.º Grado.'
      ]
    ] as [string, string][],
    publishingLabel: 'Casa Editorial LANY Books',
    publishingTitle: 'Materiales de lectura en español de LANY Books',
    publishingLead:
      'LANY Books LLC es el sello editorial de La Cartilla de Gretel, de Leonor Lopetegui.',
    publishingCards: [
      [
        'Libros del Alumno y Paquetes para el Aula',
        'Formatos claros para estudiantes individuales, maestros y escuelas',
        'Los formatos presentados incluyen un ejemplar individual del Libro del Alumno (24 lecciones de fonética), Paquete de Aula de 10 ejemplares con láminas silábicas reproducibles, o Kit Completo de Aula de 25 ejemplares con rotafolio.'
      ],
      [
        'Próximos libros de Leonor Lopetegui',
        'Nuevas publicaciones del catálogo de LANY Books',
        'Además de La Cartilla de Gretel, LANY Books prepara nuevos títulos educativos, libros de lectura e historias infantiles en español escritos por la educadora Leonor Lopetegui.'
      ]
    ] as [string, string, string][],
    retailTitle: 'Publicaciones en librerías',
    retailLead: 'Consulte la publicación para conocer el formato, precio y disponibilidad actuales.',
    retailPending: 'Por el momento no hay publicaciones verificadas en librerías.',
    buyLabel: 'Ediciones Impresas y Paquetes de Aula',
    buyTitle: 'Formatos claros y transparentes para familias, maestros y escuelas.',
    buyLead:
      'La compra en línea no está habilitada. Cada edición detalla exactamente qué materiales incluye para que solicite el formato adecuado.',
    contactCta: 'Contacte para más información',
    packageLabel: 'Arquitectura de Materiales del Programa',
    includedTitle: 'Cómo se organizan los materiales completos de enseñanza en el aula',
    includedLead: 'Para las aulas e instituciones que utilizan el sistema completo de presentación, los materiales se dividen en tres categorías:',
    packageGroups: [
      ['Materiales de práctica del alumno', ['Libro del alumno de 92 páginas (24 lecciones fonéticas)', 'Páginas de tareas reproducibles', 'Carteles reproducibles de sílabas y vocales']],
      ['Materiales del maestro y evaluación', ['Guía del maestro', 'Evaluaciones reproducibles', 'Clave de respuestas de las evaluaciones', 'Clave de respuestas de los carteles silábicos']],
      ['Materiales de presentación en el aula', ['Rotafolio de 17" × 22" con caballete', 'Grabaciones en audio de los poemas del rotafolio', '5 muñecos de vocales de fieltro (a, e, i, o, u)']]
    ] as [string, string[]][],
    packageNote: 'Nota: El Libro del Alumno individual (1 ejemplar) y el Paquete de 10 ejemplares se solicitan por separado del sistema completo de aula. Consulte las tarjetas de arriba para ver el contenido exacto de cada opción.',
    schoolsLabel: 'Para escuelas y maestros',
    schoolsTitle: 'Consultas para escuelas y aulas.',
    schoolsLead: 'Contacte a LANY Books para conocer la disponibilidad, los precios y las opciones de pedido actuales para aulas o escuelas.',
    schoolsPoints: [
      'Disponibilidad actual de juegos para el aula',
      'Opciones actuales de pedido para escuelas',
      'Información de productos y paquetes',
      'Disponibilidad y precios por solicitud'
    ],
    schoolsCta: 'Solicitar información para escuelas',
    schoolsNote: 'Use el formulario de abajo para solicitar información actual de pedidos escolares.',
    authorLegacyLabel: 'Legado de la autora',
    authorTitle: 'Acerca de la autora — Leonor Lopetegui',
    authorLead: 'Educadora, autora y creadora de La Cartilla de Gretel.',
    authorText: [
      'Leonor Lopetegui dedicó más de 50 años a la enseñanza y al liderazgo educativo.',
      'Su trabajo se enfocó en la lectoescritura en español y la enseñanza en el aula, ayudando a generaciones de niños a leer y escribir con seguridad.',
      'La Cartilla de Gretel refleja esa labor educativa, junto con nuevas obras en preparación a través de LANY Books.'
    ],
    dedicationLabel: 'En palabras de la autora',
    dedicationParas: [
      'A mi hija Nora Bethsy, a mis sobrinas Sofía M. Destefano y Alexa G. Flores, y a todos los niños que estudian español.',
      'Este libro ha nacido en las aulas y a ellas quiero que vuelva.'
    ],
    dedicationAttribution: '— Leonor Lopetegui, la autora',
    honorsTitle: 'Trayectoria de la autora',
    honors: [
      'Más de 50 años como educadora',
      'Enfoque en la lectoescritura en español y la educación',
      'Creadora del método fonético utilizado en La Cartilla de Gretel'
    ],
    creditsLabel: 'LANY Books',
    creditsTitle: 'Créditos oficiales',
    credits: [
      ['Autora', 'Leonor Lopetegui'],
      ['Ilustradora', 'Estela de Armas Plasencia'],
      ['Colaboradoras', 'Silvia Díez y Aída Fernández'],
      ['Adaptación digital', 'Emilio José Novo'],
      ['Sello', 'LANY Books']
    ] as Credit[],
    interestFormLabel: 'Formulario de interés',
    contactTitle: 'Solicitar información',
    contactLead: 'Para padres, maestros, escuelas, distribuidores y librerías. Solicite disponibilidad, precios o detalles de pedido actuales.',
    name: 'Nombre',
    email: 'Correo electrónico',
    organization: 'Escuela u organización',
    grade: 'Grado escolar',
    students: 'Número aproximado de estudiantes',
    timeframe: 'Plazo previsto',
    role: 'Interés como',
    roles: ['Padre o madre', 'Maestro', 'Escuela', 'Distribuidor o librería'],
    message: 'Mensaje',
    contactPending: 'El formulario de consultas en línea no está disponible por el momento.',
    formSending: 'Enviando...',
    formSuccess: 'Gracias. Su mensaje fue enviado; nos pondremos en contacto.',
    formError: 'Algo salió mal. Intente de nuevo o use el correo de contacto publicado cuando esté disponible.',
    footer: 'Materiales de lectoescritura en español y libros presentados por LANY Books Publishing.',
    faqLabel: 'Preguntas frecuentes',
    faqTitle: 'Preguntas comunes',
    faqItems: [
      { q: '¿Para qué grados es La Cartilla de Gretel?', a: 'Está diseñada para Kindergarten, Primer Grado y Segundo Grado.' },
      {
        q: '¿Cuál es la diferencia entre el Libro del Alumno, el Paquete de 10 ejemplares y el Kit Completo de Aula?',
        a: 'El Libro del Alumno es un ejemplar individual de 92 páginas. El Paquete de 10 ejemplares incluye 10 libros del alumno y láminas silábicas reproducibles. El Kit Completo de Aula incluye 25 libros del alumno, el rotafolio para el aula y láminas silábicas reproducibles.'
      },
      { q: '¿Está disponible el libro del alumno por separado?', a: 'En Ediciones se muestra el Libro del Alumno individual. Su disponibilidad actual está por confirmar.' },
      {
        q: '¿Cómo funciona el método fonético?',
        a: 'Utiliza asociaciones de sonidos y avanza sistemáticamente desde las cinco vocales hasta sílabas controladas, palabras, oraciones, párrafos y poemas.'
      },
      {
        q: '¿Cómo puede una escuela solicitar información?',
        a: 'Consulte la sección de Contacto para conocer las opciones de consulta actuales.'
      }
    ]
  }
}
