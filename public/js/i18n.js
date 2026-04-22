/* ================================================================
   ARGOS MIND — Motor de Internacionalización
   6 idiomas: es · en · ja · fr · de · zh
   Detección: localStorage → navigator.language → geo-IP fallback
   ================================================================ */

const T = {

  /* ──────────────────────────────────────────────────────────────
     ESPAÑOL  (original)
  ────────────────────────────────────────────────────────────── */
  es: {
    nav: {
      slots:   'Los Slots',
      method:  'Método',
      contact: 'Contacto',
      cta:     'Solicitar Slot',
    },
    footer: {
      desc:    'Disponibilidad cognitiva para negocios premium.',
      copy:    '© 2024 Argos Mind. Todos los derechos reservados.',
      tagline: 'Hospitality · Real Estate · Servicios VIP',
    },
    home: {
      hero: {
        eyebrow:      'Infraestructura Cognitiva',
        line1:        'Disponibilidad',
        line2:        'sin fatiga.',
        body:         'El primer sistema de cobertura empresarial construido sobre el rendimiento humano real. Sin burnout. Sin errores de agotamiento. Solo precisión.',
        cta1:         'Ver los Slots',
        cta2:         'Conocer el Método',
        sectors:      ['Hospitality', 'Real Estate', 'Agencias VIP', 'Concierge'],
        notif1_title: 'Nueva solicitud',
        notif1_sub:   'Hotel Marqués · Delta Slot',
        notif1_time:  'ahora',
        notif2_title: 'Turno activo',
        notif2_sub:   '07:00 – 15:00 · 4 profesionales',
        dash_title:   'Estado de cobertura',
        dash_badge:   '28h activas',
        dm1_val: '0%',    dm1_key: 'Burnout',
        dm2_val: '100%',  dm2_key: 'Precisión IA',
        dm3_val: '<3min', dm3_key: 'Respuesta',
        ds_alpha_name: 'Alpha Slot', ds_alpha_hours: '10h · L–V',
        ds_delta_name: 'Delta Slot', ds_delta_hours: '16h · 7 días',
        ds_omega_name: 'Omega Slot', ds_omega_hours: '24/7',
      },
      model: {
        eyebrow: 'El Modelo',
        h2:      'Como un atleta\nde élite.',
        body1:   'Un atleta no entrena 40 horas semanales sin recuperación. Tu equipo tampoco debería trabajar así. El Modelo Atleta Mental divide la semana en bloques de disponibilidad máxima alternados con recuperación activa.',
        body2:   'El resultado: cada hora de cobertura supera en calidad a cualquier modelo tradicional de turno completo.',
        link:    'Ver la metodología completa',
        std_label:   'Modelo estándar',
        std_sub:     'agotamiento acumulado',
        argos_label: 'Modelo Atleta Mental',
        argos_sub:   'rendimiento cognitivo máximo',
        vs:          'vs',
      },
      sectors: {
        eyebrow: 'Para quién',
        h2:      'Diseñado para sectores de exigencia máxima.',
        items: [
          { name: 'Hospitality',        desc: 'Hoteles boutique y cadenas que no pueden permitirse tiempos de respuesta lentos. Cobertura continua 7 días.' },
          { name: 'Agencias de Viajes', desc: 'Operaciones internacionales que cruzan husos horarios. Disponibilidad para gestionar cambios y emergencias en tiempo real.' },
          { name: 'Real Estate',        desc: 'Cada transacción es crítica. Cobertura para gestión de clientes VIP y coordinación de visitas sin perder ninguna oportunidad.' },
          { name: 'Servicios VIP',      desc: 'Concierge premium, clubes privados y alto standing donde la disponibilidad no es diferencial, es un requisito mínimo.' },
        ],
      },
      stats: {
        items: [
          { number: '0%',   label: 'Burnout',             desc: 'Rotación estructurada que garantiza frescura mental constante' },
          { number: '100%', label: 'Precisión con IA',    desc: 'Cada profesional amplificado con IA entrenada sobre tus datos' },
          { number: '28h',  label: 'Modelo cognitivo',    desc: 'El pico de rendimiento humano documentado en neurociencia deportiva' },
          { number: '3',    label: 'Niveles de cobertura',desc: 'Alpha, Delta y Omega. Escala sin cambiar de proveedor' },
        ],
      },
      cta: {
        eyebrow: 'Siguiente paso',
        h2:      'Elige el nivel de cobertura que necesitas.',
        body:    'Tres slots. Tres niveles de intensidad. Uno diseñado exactamente para tu negocio.',
        btn1:    'Ver los Slots y precios',
        btn2:    'Hablar con el equipo',
      },
    },
    slots: {
      hero: {
        eyebrow: 'Disponibilidad',
        h1:      'Tres niveles.\nUn estándar de calidad.',
        body:    'Elige el nivel de cobertura que se adapta a tu operativa. Todos los slots comparten el mismo modelo cognitivo y la misma precisión con IA.',
      },
      items: [
        {
          name: 'Alpha Slot', tagline: 'Para empezar sin comprometer calidad.',
          schedule: 'Lunes a Viernes', price: '2.400', period: 'mes',
          features: ['Cobertura 10h diarias, L–V', '2 profesionales en rotación', 'IA entrenada con tus datos (RAG)', 'Reporting semanal de operaciones', 'Canal de comunicación dedicado', 'Onboarding en 72h'],
          ideal: 'Negocios con operativa concentrada entre semana y flujo moderado de clientes.',
          cta: 'Solicitar Alpha Slot',
        },
        {
          name: 'Delta Slot', tagline: 'Cobertura total los 7 días.',
          schedule: '7 días / semana', price: '4.200', period: 'mes',
          features: ['Cobertura 16h diarias, 7 días', '3 profesionales en rotación', 'IA entrenada con tus datos (RAG)', 'Reporting diario de operaciones', 'Canal de comunicación dedicado', 'Integración con tu CRM/PMS', 'Revisión mensual de rendimiento'],
          ideal: 'Hoteles, agencias y servicios que operan durante el fin de semana o con alta demanda vespertina.',
          cta: 'Solicitar Delta Slot',
        },
        {
          name: 'Omega Slot', tagline: 'Cobertura absoluta. Sin interrupciones.',
          schedule: 'Sin límites', price: '6.500', period: 'mes',
          features: ['Cobertura 24h los 365 días del año', '4+ profesionales en rotación', 'IA entrenada con tus datos (RAG)', 'Reporting en tiempo real', 'Canal prioritario con SLA garantizado', 'Integración completa con tus sistemas', 'Revisión quincenal de rendimiento', 'Account Manager dedicado'],
          ideal: 'Operaciones internacionales, lujo y cualquier servicio donde el tiempo de respuesta tiene coste directo.',
          cta: 'Solicitar Omega Slot',
        },
      ],
      tech: {
        eyebrow: 'Cómo funciona',
        h2:      'La rotación que garantiza\nla frescura mental.',
        body1:   'Cada slot se construye con turnos escalonados de profesionales para que en ningún momento la persona que atiende tu negocio esté en su hora de menor rendimiento cognitivo.',
        body2:   'Combinamos bloques de máxima concentración (4–6h) con períodos de transición y recuperación, garantizando que la cobertura nunca cae por debajo del umbral de precisión que tu negocio requiere.',
        diagram_label: 'Ejemplo: Delta Slot · 16h / día',
        turn_a: '07:00 – 15:00', turn_b: '11:00 – 19:00', turn_c: '15:00 – 23:00',
        note:   'Solapamiento de 1h entre turnos garantiza continuidad sin fricción.',
      },
      cta: {
        h2:   '¿No estás seguro de qué slot necesitas?',
        body: 'Hablamos 20 minutos, analizamos tu operativa y te decimos cuál es el nivel correcto para tu negocio.',
        btn:  'Hablar con el equipo',
      },
    },
    method: {
      hero: {
        eyebrow: 'La metodología',
        h1:      'Dos pilares.\nUn resultado sin compromisos.',
        body:    'Cada slot de Argos Mind opera sobre la combinación de dos elementos que ningún servicio tradicional puede replicar: IA entrenada sobre tus datos y talento humano en su pico cognitivo.',
      },
      p1: {
        num: '01', h2: 'Cerebro Digital', body: 'No utilizamos IA genérica. Construimos un modelo de lenguaje entrenado específicamente con los datos de tu negocio: historial de clientes, procedimientos internos, políticas, preferencias VIP y conocimiento operativo acumulado.',
        nodes: ['CRM', 'PMS', 'Historial', 'Clientes'],
        features: [
          { title: 'RAG sobre tus fuentes',     desc: 'El modelo responde basándose en tus documentos, no en datos genéricos de internet.' },
          { title: 'Datos exclusivamente tuyos', desc: 'Tu base de conocimiento nunca se comparte con otros clientes ni se usa para entrenar modelos externos.' },
          { title: 'Respuesta en tiempo real',   desc: 'El profesional tiene acceso instantáneo a todo el contexto necesario para tomar decisiones precisas.' },
        ],
      },
      p2: {
        num: '02', h2: 'Talento Humano', body: 'La IA amplifica, pero no reemplaza el criterio humano. Seleccionamos profesionales con experiencia probada en el sector y los colocamos en condiciones que garantizan su máximo rendimiento.',
        chart_label: 'Rendimiento cognitivo', status_label: 'Turno activo',
        std_label: 'Modelo tradicional', peak_label: 'Modelo Argos Mind',
        metrics: [
          { val: '94.7%',  key: 'Precisión promedio' },
          { val: '<3min',  key: 'Tiempo de respuesta' },
          { val: '0',      key: 'Errores por fatiga' },
        ],
        features: [
          { title: 'Selección de élite',    desc: 'Proceso de selección en 3 fases. Solo el 8% de los candidatos pasa al equipo activo.' },
          { title: 'Condiciones premium',   desc: 'Salarios un 40% por encima de la media del sector. Turnos cortos, descanso garantizado.' },
          { title: 'Rendimiento medible',   desc: 'Cada profesional tiene métricas de calidad individual. Sin excepciones.' },
        ],
      },
      process: {
        eyebrow: 'El proceso', h2: 'De la firma al primer turno activo.',
        steps: [
          { title: 'Análisis de operativa',         desc: 'Auditamos tu flujo de trabajo, herramientas y puntos críticos de cobertura para diseñar el slot exacto que necesitas.' },
          { title: 'Entrenamiento del Cerebro Digital', desc: 'Ingestamos tus datos, documentos y procedimientos para construir la base de conocimiento del modelo IA. Sin configuración manual por tu parte.' },
          { title: 'Selección del equipo',          desc: 'Asignamos los profesionales con perfil más afín a tu sector y los formamos específicamente en tu marca y procesos.' },
          { title: 'Activación en 72h',             desc: 'El slot entra en operativo. Accedes al panel de reporting en tiempo real desde el primer día.' },
        ],
      },
      cta: {
        h2: 'Listo para activar tu slot.', body: 'Elige el nivel que se adapta a tu operativa y ten cobertura activa en menos de 72 horas.',
        btn1: 'Ver los Slots', btn2: 'Contactar ahora',
      },
    },
    contact: {
      hero: { eyebrow: 'Siguiente paso', h1: 'Cuéntanos sobre\ntu negocio.', body: 'Responderemos en menos de 24 horas con una propuesta adaptada a tu operativa. Sin compromiso.' },
      form: {
        negocio: { label: 'Nombre del negocio', placeholder: 'Hotel Marqués, Agencia Nomad, ...' },
        sector:  { label: 'Sector', default: 'Selecciona tu sector', opts: ['Hospitality / Hotel', 'Agencia de Viajes', 'Real Estate', 'Servicios VIP / Concierge', 'Otro'] },
        volumen: { label: 'Volumen aproximado', helper: '(habitaciones, clientes activos, operaciones/mes)', placeholder: 'Ej: 47 habitaciones · 200 clientes activos' },
        slot:    { label: 'Slot de interés', default: 'No estoy seguro, necesito orientación', opts: ['Alpha Slot · 10h L–V · €2.400/mes', 'Delta Slot · 16h 7/7 · €4.200/mes', 'Omega Slot · 24/7 · €6.500/mes'] },
        mensaje: { label: 'Cuéntanos más', helper: '(opcional)', placeholder: '¿Qué necesitas cubrir? ¿Cuáles son tus principales cuellos de botella operativos?' },
        submit:  'Enviar solicitud',
        note:    'Sin spam. Sin compromiso comercial.\nSolo una respuesta honesta sobre si podemos ayudarte.',
        sending: 'Enviando...',
        success: { title: 'Solicitud recibida', desc: 'Te responderemos antes de 24 horas en días laborables.' },
        error:   'Algo ha fallado al enviar. Inténtalo de nuevo o escríbenos por WhatsApp.',
        required_msg: 'Este campo es obligatorio.',
      },
      sidebar: {
        wa_title: 'Prefieres hablar primero',
        wa_desc:  'Escríbenos directamente por WhatsApp. Normalmente respondemos en minutos.',
        wa_btn:   'Abrir WhatsApp',
        slots_title: 'Resumen de slots',
        timing: ['Respuesta en menos de 24h', 'Activación posible en 72h', 'Sin compromiso de permanencia'],
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────
     ENGLISH
  ────────────────────────────────────────────────────────────── */
  en: {
    nav: { slots: 'Coverage Slots', method: 'Method', contact: 'Contact', cta: 'Request a Slot' },
    footer: {
      desc:    'Cognitive availability for premium businesses.',
      copy:    '© 2024 Argos Mind. All rights reserved.',
      tagline: 'Hospitality · Real Estate · VIP Services',
    },
    home: {
      hero: {
        eyebrow: 'Cognitive Infrastructure',
        line1:   'Availability',
        line2:   'without fatigue.',
        body:    'The first business coverage system built on real human performance. No burnout. No errors from exhaustion. Just precision.',
        cta1:    'See the Slots',
        cta2:    'Learn the Method',
        sectors: ['Hospitality', 'Real Estate', 'Travel Agencies', 'Concierge'],
        notif1_title: 'New request',
        notif1_sub:   'Hotel Marqués · Delta Slot',
        notif1_time:  'just now',
        notif2_title: 'Active shift',
        notif2_sub:   '07:00 – 15:00 · 4 professionals',
        dash_title:   'Coverage status',
        dash_badge:   '28h active',
        dm1_val: '0%',    dm1_key: 'Burnout',
        dm2_val: '100%',  dm2_key: 'AI Precision',
        dm3_val: '<3min', dm3_key: 'Response',
        ds_alpha_name: 'Alpha Slot', ds_alpha_hours: '10h · Mon–Fri',
        ds_delta_name: 'Delta Slot', ds_delta_hours: '16h · 7 days',
        ds_omega_name: 'Omega Slot', ds_omega_hours: '24/7',
      },
      model: {
        eyebrow: 'The Model',
        h2:      'Like an elite\nathlete.',
        body1:   'An athlete does not train 40 hours a week without recovery. Your team should not work that way either. The Mental Athlete Model divides the week into blocks of maximum availability alternated with active recovery.',
        body2:   'The result: every hour of coverage surpasses in quality any traditional full-shift model.',
        link:    'See the full methodology',
        std_label: 'Standard model', std_sub: 'accumulated fatigue',
        argos_label: 'Mental Athlete Model', argos_sub: 'peak cognitive performance',
        vs: 'vs',
      },
      sectors: {
        eyebrow: 'Who it is for',
        h2:      'Built for industries that demand maximum precision.',
        items: [
          { name: 'Hospitality',     desc: 'Boutique hotels and chains that cannot afford slow response times. Continuous coverage 7 days a week.' },
          { name: 'Travel Agencies', desc: 'International operations spanning time zones. Coverage to handle changes and emergencies in real time.' },
          { name: 'Real Estate',     desc: 'Every transaction is critical. Coverage for VIP client management and visit coordination without missing a single opportunity.' },
          { name: 'VIP Services',    desc: 'Premium concierge, private clubs, and high-end services where availability is not a differentiator — it is the baseline requirement.' },
        ],
      },
      stats: {
        items: [
          { number: '0%',   label: 'Burnout',          desc: 'Structured rotation that ensures constant mental freshness' },
          { number: '100%', label: 'AI Precision',      desc: 'Every professional amplified by AI trained on your own data' },
          { number: '28h',  label: 'Cognitive model',   desc: 'The peak of human performance documented in sports neuroscience' },
          { number: '3',    label: 'Coverage levels',   desc: 'Alpha, Delta and Omega. Scale without changing provider' },
        ],
      },
      cta: {
        eyebrow: 'Next step',
        h2:      'Choose the coverage level that fits your needs.',
        body:    'Three slots. Three intensity levels. One designed exactly for your business.',
        btn1:    'See Slots and pricing',
        btn2:    'Talk to the team',
      },
    },
    slots: {
      hero: { eyebrow: 'Availability', h1: 'Three levels.\nOne quality standard.', body: 'Choose the coverage level that fits your operations. All slots share the same cognitive model and AI precision.' },
      items: [
        {
          name: 'Alpha Slot', tagline: 'Start without compromising quality.',
          schedule: 'Monday to Friday', price: '2,400', period: 'month',
          features: ['10h daily coverage, Mon–Fri', '2 professionals on rotation', 'AI trained on your data (RAG)', 'Weekly operations reporting', 'Dedicated communication channel', 'Onboarding within 72h'],
          ideal: 'Businesses with operations concentrated on weekdays and moderate client volume.',
          cta: 'Request Alpha Slot',
        },
        {
          name: 'Delta Slot', tagline: 'Full coverage, 7 days a week.',
          schedule: '7 days / week', price: '4,200', period: 'month',
          features: ['16h daily coverage, 7 days', '3 professionals on rotation', 'AI trained on your data (RAG)', 'Daily operations reporting', 'Dedicated communication channel', 'CRM/PMS integration', 'Monthly performance review'],
          ideal: 'Hotels, agencies and services operating on weekends or with high evening demand.',
          cta: 'Request Delta Slot',
        },
        {
          name: 'Omega Slot', tagline: 'Absolute coverage. No interruptions.',
          schedule: 'No limits', price: '6,500', period: 'month',
          features: ['24h coverage, 365 days a year', '4+ professionals on rotation', 'AI trained on your data (RAG)', 'Real-time reporting', 'Priority channel with guaranteed SLA', 'Full integration with your systems', 'Fortnightly performance review', 'Dedicated account manager'],
          ideal: 'International operations, luxury, and any service where response time has a direct cost.',
          cta: 'Request Omega Slot',
        },
      ],
      tech: {
        eyebrow: 'How it works',
        h2:      'The rotation that guarantees\nconstant mental freshness.',
        body1:   'Each slot is built with staggered shifts so that at no point is the person handling your business at their lowest cognitive performance hour.',
        body2:   'We combine peak concentration blocks (4–6h) with transition and recovery periods, ensuring coverage never drops below the precision threshold your business requires.',
        diagram_label: 'Example: Delta Slot · 16h / day',
        turn_a: '07:00 – 15:00', turn_b: '11:00 – 19:00', turn_c: '15:00 – 23:00',
        note: '1h overlap between shifts ensures seamless continuity.',
      },
      cta: { h2: 'Not sure which slot you need?', body: 'We have a 20-minute call, analyse your operations and tell you which level is right for your business.', btn: 'Talk to the team' },
    },
    method: {
      hero: { eyebrow: 'The methodology', h1: 'Two pillars.\nZero compromises.', body: 'Every Argos Mind slot runs on the combination of two elements no traditional service can replicate: AI trained on your own data and human talent at its cognitive peak.' },
      p1: {
        num: '01', h2: 'Digital Brain', body: 'We do not use generic AI. We build a language model trained specifically on your business data: client history, internal procedures, policies, VIP preferences and accumulated operational knowledge.',
        nodes: ['CRM', 'PMS', 'History', 'Clients'],
        features: [
          { title: 'RAG on your sources',  desc: 'The model responds based on your documents, not generic internet data.' },
          { title: 'Exclusively your data',desc: 'Your knowledge base is never shared with other clients or used to train external models.' },
          { title: 'Real-time response',   desc: 'The professional has instant access to all the context needed to make precise decisions.' },
        ],
      },
      p2: {
        num: '02', h2: 'Human Talent', body: 'AI amplifies, but does not replace human judgement. We select professionals with proven sector experience and place them in conditions that guarantee their peak performance.',
        chart_label: 'Cognitive performance', status_label: 'Active shift',
        std_label: 'Traditional model', peak_label: 'Argos Mind Model',
        metrics: [
          { val: '94.7%', key: 'Average precision' },
          { val: '<3min', key: 'Response time' },
          { val: '0',     key: 'Fatigue errors' },
        ],
        features: [
          { title: 'Elite selection',      desc: 'A 3-phase selection process. Only 8% of candidates join the active team.' },
          { title: 'Premium conditions',   desc: 'Salaries 40% above the sector average. Short shifts, guaranteed rest.' },
          { title: 'Measurable output',    desc: 'Every professional has individual quality metrics. No exceptions.' },
        ],
      },
      process: {
        eyebrow: 'The process', h2: 'From signature to first active shift.',
        steps: [
          { title: 'Operations audit',        desc: 'We audit your workflow, tools and critical coverage points to design the exact slot you need.' },
          { title: 'Digital Brain training',  desc: 'We ingest your data, documents and procedures to build the AI model knowledge base. No manual configuration on your end.' },
          { title: 'Team selection',          desc: 'We assign professionals whose profile best matches your sector and train them specifically on your brand and processes.' },
          { title: 'Activation in 72h',       desc: 'The slot goes live. You access the real-time reporting dashboard from day one.' },
        ],
      },
      cta: { h2: 'Ready to activate your slot.', body: 'Choose the level that fits your operations and have active coverage in under 72 hours.', btn1: 'See the Slots', btn2: 'Contact us now' },
    },
    contact: {
      hero: { eyebrow: 'Next step', h1: 'Tell us about\nyour business.', body: 'We will respond in under 24 hours with a proposal tailored to your operations. No commitment.' },
      form: {
        negocio: { label: 'Business name', placeholder: 'The Grand Hotel, Nomad Agency, ...' },
        sector:  { label: 'Sector', default: 'Select your sector', opts: ['Hospitality / Hotel', 'Travel Agency', 'Real Estate', 'VIP Services / Concierge', 'Other'] },
        volumen: { label: 'Approximate volume', helper: '(rooms, active clients, transactions/month)', placeholder: 'E.g. 47 rooms · 200 active clients' },
        slot:    { label: 'Slot of interest', default: 'Not sure yet — I need guidance', opts: ['Alpha Slot · 10h Mon–Fri · €2,400/mo', 'Delta Slot · 16h 7/7 · €4,200/mo', 'Omega Slot · 24/7 · €6,500/mo'] },
        mensaje: { label: 'Tell us more', helper: '(optional)', placeholder: 'What do you need to cover? What are your main operational bottlenecks?' },
        submit: 'Send request',
        note:   'No spam. No sales pressure.\nJust an honest answer about whether we can help you.',
        sending: 'Sending...',
        success: { title: 'Request received', desc: 'We will reply within 24 hours on business days.' },
        error: 'Something went wrong. Please try again or reach us on WhatsApp.',
        required_msg: 'This field is required.',
      },
      sidebar: {
        wa_title: 'Prefer to talk first?',
        wa_desc:  'Message us directly on WhatsApp. We usually respond within minutes.',
        wa_btn:   'Open WhatsApp',
        slots_title: 'Slot summary',
        timing: ['Response within 24h', 'Activation possible in 72h', 'No long-term commitment'],
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────
     日本語
  ────────────────────────────────────────────────────────────── */
  ja: {
    nav: { slots: 'スロット', method: '方法論', contact: 'お問い合わせ', cta: 'スロットを申請する' },
    footer: {
      desc:    'プレミアムビジネスのための認知的可用性インフラ。',
      copy:    '© 2024 Argos Mind. All rights reserved.',
      tagline: 'ホスピタリティ · 不動産 · VIPサービス',
    },
    home: {
      hero: {
        eyebrow: '認知インフラストラクチャ',
        line1:   '疲れ知らずの',
        line2:   '対応力。',
        body:    '人間の真のパフォーマンスを基盤とした、初の企業向けカバレッジシステム。燃え尽き症候群ゼロ。疲労による判断ミスもゼロ。あるのは精度のみ。',
        cta1:    'スロットを見る',
        cta2:    '方法論を知る',
        sectors: ['ホスピタリティ', '不動産', '旅行代理店', 'コンシェルジュ'],
        notif1_title: '新規リクエスト',
        notif1_sub:   'Hotel Marqués · Deltaスロット',
        notif1_time:  'たった今',
        notif2_title: '勤務中',
        notif2_sub:   '07:00 – 15:00 · 4名のプロ',
        dash_title:   'カバレッジ状況',
        dash_badge:   '28時間稼働中',
        dm1_val: '0%',    dm1_key: '燃え尽き',
        dm2_val: '100%',  dm2_key: 'AI精度',
        dm3_val: '3分以内', dm3_key: '応答',
        ds_alpha_name: 'Alphaスロット', ds_alpha_hours: '10h · 平日',
        ds_delta_name: 'Deltaスロット', ds_delta_hours: '16h · 7日間',
        ds_omega_name: 'Omegaスロット', ds_omega_hours: '24時間365日',
      },
      model: {
        eyebrow: 'モデル',
        h2:      'エリートアスリートの\nように。',
        body1:   'アスリートは休息なしに週40時間のトレーニングを続けません。御社チームも同様であるべきです。「メンタルアスリートモデル」は、週を最大稼働ブロックとアクティブリカバリーに分割します。',
        body2:   '結果として、各カバレッジ時間の質は、従来のフルシフトモデルを凌駕します。',
        link:    '方法論の詳細を見る',
        std_label: '従来モデル', std_sub: '疲労の蓄積',
        argos_label: 'メンタルアスリートモデル', argos_sub: '認知パフォーマンスのピーク',
        vs: 'vs',
      },
      sectors: {
        eyebrow: '対象業種',
        h2:      '最高水準を求める業界のために設計。',
        items: [
          { name: 'ホスピタリティ',    desc: '遅いレスポンスが許されないブティックホテルやホテルチェーン。週7日間の継続的なカバレッジ。' },
          { name: '旅行代理店',         desc: 'タイムゾーンをまたぐ国際業務。変更や緊急事態をリアルタイムで対応するための可用性。' },
          { name: '不動産',             desc: 'すべての取引が重要。VIPクライアントの管理と内覧コーディネーションを一件も逃さないカバレッジ。' },
          { name: 'VIPサービス',        desc: 'プレミアムコンシェルジュ、プライベートクラブ、ハイエンドサービスにおいて、可用性は差別化要素ではなく、最低条件。' },
        ],
      },
      stats: {
        items: [
          { number: '0%',   label: '燃え尽き症候群',      desc: '常に精神的な鮮度を保つ構造的ローテーション' },
          { number: '100%', label: 'AI精度',              desc: '御社データで学習したAIが各プロフェッショナルを強化' },
          { number: '28時間', label: '認知モデル',          desc: 'スポーツ神経科学で実証された人間のパフォーマンスのピーク' },
          { number: '3',    label: 'カバレッジレベル',     desc: 'Alpha、Delta、Omega。プロバイダーを変えずにスケール可能' },
        ],
      },
      cta: {
        eyebrow: '次のステップ',
        h2:      '必要なカバレッジレベルをお選びください。',
        body:    '3つのスロット。3つの強度レベル。御社に最適な1つ。',
        btn1:    'スロットと料金を見る',
        btn2:    'チームに相談する',
      },
    },
    slots: {
      hero: { eyebrow: '可用性', h1: '3つのレベル。\n1つの品質基準。', body: '御社の業務に合ったカバレッジレベルをお選びください。すべてのスロットは同一の認知モデルとAI精度を共有します。' },
      items: [
        {
          name: 'Alphaスロット', tagline: '品質を妥協せずにスタート。',
          schedule: '月曜〜金曜', price: '2,400', period: '月',
          features: ['平日10時間のカバレッジ', 'ローテーション2名のプロ', '御社データ学習済みAI（RAG）', '週次業務レポート', '専用コミュニケーションチャネル', '72時間以内にオンボーディング'],
          ideal: '平日中心の業務で、中程度のクライアント数のビジネスに最適。',
          cta: 'Alphaスロットを申請',
        },
        {
          name: 'Deltaスロット', tagline: '週7日間、完全なカバレッジ。',
          schedule: '週7日間', price: '4,200', period: '月',
          features: ['週7日間・16時間のカバレッジ', 'ローテーション3名のプロ', '御社データ学習済みAI（RAG）', '日次業務レポート', '専用コミュニケーションチャネル', 'CRM/PMS連携', '月次パフォーマンスレビュー'],
          ideal: '週末も稼働するホテル、旅行代理店、夕方の需要が高いサービスに最適。',
          cta: 'Deltaスロットを申請',
        },
        {
          name: 'Omegaスロット', tagline: '完全なカバレッジ。中断なし。',
          schedule: '制限なし', price: '6,500', period: '月',
          features: ['年365日・24時間カバレッジ', 'ローテーション4名以上のプロ', '御社データ学習済みAI（RAG）', 'リアルタイムレポート', 'SLA保証付き優先チャネル', '全システムとの完全統合', '隔週パフォーマンスレビュー', '専任アカウントマネージャー'],
          ideal: '国際業務、ラグジュアリーサービス、対応時間がコストに直結するあらゆるサービスに。',
          cta: 'Omegaスロットを申請',
        },
      ],
      tech: {
        eyebrow: '仕組み',
        h2:      '常に精神的な鮮度を\n保証するローテーション。',
        body1:   '各スロットは段階的なシフトで構成されており、御社の業務を担当する担当者が認知パフォーマンスの最低時間帯に対応することは一切ありません。',
        body2:   '最大集中ブロック（4〜6時間）と移行・回復期間を組み合わせることで、カバレッジが御社に必要な精度閾値を下回ることがないよう保証します。',
        diagram_label: '例：Deltaスロット · 1日16時間',
        turn_a: '07:00 – 15:00', turn_b: '11:00 – 19:00', turn_c: '15:00 – 23:00',
        note: 'シフト間の1時間のオーバーラップが、シームレスな継続性を保証します。',
      },
      cta: { h2: 'どのスロットが最適かお悩みですか？', body: '20分のお打ち合わせで御社の業務を分析し、最適なレベルをご提案します。', btn: 'チームに相談する' },
    },
    method: {
      hero: { eyebrow: '方法論', h1: '2つの柱。\n妥協なき結果。', body: 'Argos Mindの各スロットは、従来のサービスでは再現不可能な2つの要素の組み合わせで稼働します：御社データで学習したAIと、認知のピーク時の人間の才能。' },
      p1: {
        num: '01', h2: 'デジタルブレイン', body: '汎用AIは使用しません。クライアント履歴、内部手順、ポリシー、VIPの好み、蓄積された業務知識など、御社固有のデータで特別に学習した言語モデルを構築します。',
        nodes: ['CRM', 'PMS', '履歴', 'クライアント'],
        features: [
          { title: '御社ソースのRAG',      desc: 'モデルは汎用インターネットデータではなく、御社のドキュメントに基づいて応答します。' },
          { title: '完全に御社のデータ',    desc: '御社のナレッジベースは他のクライアントと共有されることも、外部モデルのトレーニングに使用されることもありません。' },
          { title: 'リアルタイム応答',      desc: 'プロフェッショナルは、正確な判断を下すために必要なすべてのコンテキストに即座にアクセスできます。' },
        ],
      },
      p2: {
        num: '02', h2: '人間の才能', body: 'AIは増幅しますが、人間の判断を置き換えるものではありません。実証された業界経験を持つプロフェッショナルを選び、最高のパフォーマンスを保証する環境に配置します。',
        chart_label: '認知パフォーマンス', status_label: 'アクティブシフト',
        std_label: '従来モデル', peak_label: 'Argos Mindモデル',
        metrics: [
          { val: '94.7%', key: '平均精度' },
          { val: '3分以内', key: '応答時間' },
          { val: '0',      key: '疲労によるエラー' },
        ],
        features: [
          { title: 'エリート選考',         desc: '3段階の選考プロセス。合格してアクティブチームに参加できるのは応募者の8%のみ。' },
          { title: 'プレミアムな職場環境', desc: '業界平均を40%上回る給与。短いシフト、保証された休息。' },
          { title: '測定可能なパフォーマンス', desc: 'すべてのプロフェッショナルに個別の品質指標があります。例外なし。' },
        ],
      },
      process: {
        eyebrow: 'プロセス', h2: '契約締結から最初のアクティブシフトまで。',
        steps: [
          { title: '業務分析',             desc: 'ワークフロー、ツール、重要なカバレッジポイントを監査し、御社に必要な正確なスロットを設計します。' },
          { title: 'デジタルブレイントレーニング', desc: 'データ、ドキュメント、手順を取り込み、AIモデルのナレッジベースを構築します。御社側での手動設定は不要です。' },
          { title: 'チーム選定',           desc: '御社セクターに最も適したプロフィールのプロフェッショナルを割り当て、ブランドとプロセスについて特別にトレーニングします。' },
          { title: '72時間以内に稼働',     desc: 'スロットが稼働開始。初日からリアルタイムレポートダッシュボードにアクセスできます。' },
        ],
      },
      cta: { h2: 'スロットの有効化準備ができました。', body: '御社の業務に合ったレベルを選択し、72時間以内にカバレッジを開始してください。', btn1: 'スロットを見る', btn2: '今すぐお問い合わせ' },
    },
    contact: {
      hero: { eyebrow: '次のステップ', h1: '御社のビジネスについて\nお聞かせください。', body: '24時間以内に御社の業務に合わせたご提案をお送りします。コミットメントなし。' },
      form: {
        negocio: { label: '会社名・施設名', placeholder: 'ホテルマルケス、Nomad旅行代理店、...' },
        sector:  { label: '業種', default: '業種を選択してください', opts: ['ホスピタリティ / ホテル', '旅行代理店', '不動産', 'VIPサービス / コンシェルジュ', 'その他'] },
        volumen: { label: 'おおよその規模', helper: '（客室数、アクティブクライアント数、月間取引数）', placeholder: '例：47室 · アクティブクライアント200名' },
        slot:    { label: 'ご関心のスロット', default: 'まだ決まっていない — アドバイスが必要', opts: ['Alphaスロット · 平日10h · €2,400/月', 'Deltaスロット · 週7日16h · €4,200/月', 'Omegaスロット · 24時間365日 · €6,500/月'] },
        mensaje: { label: '詳細をお聞かせください', helper: '（任意）', placeholder: '何をカバーする必要がありますか？主な業務上のボトルネックは何ですか？' },
        submit: '申請を送信する',
        note:   'スパムなし。営業的なプレッシャーなし。\nご支援できるかどうかについての誠実な回答のみ。',
        sending: '送信中...',
        success: { title: '申請を受け付けました', desc: '営業日24時間以内にご返信いたします。' },
        error: '送信に失敗しました。再度お試しいただくか、WhatsAppでご連絡ください。',
        required_msg: 'この項目は必須です。',
      },
      sidebar: {
        wa_title: 'まずお話ししたい場合',
        wa_desc:  'WhatsAppで直接メッセージをお送りください。通常数分以内に返信します。',
        wa_btn:   'WhatsAppを開く',
        slots_title: 'スロットの概要',
        timing: ['24時間以内に返信', '72時間以内に稼働可能', '長期契約の縛りなし'],
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────
     FRANÇAIS
  ────────────────────────────────────────────────────────────── */
  fr: {
    nav: { slots: 'Les Créneaux', method: 'Méthode', contact: 'Contact', cta: 'Demander un créneau' },
    footer: {
      desc:    'Disponibilité cognitive pour les entreprises premium.',
      copy:    '© 2024 Argos Mind. Tous droits réservés.',
      tagline: 'Hôtellerie · Immobilier · Services VIP',
    },
    home: {
      hero: {
        eyebrow: 'Infrastructure Cognitive',
        line1:   'Disponibilité',
        line2:   'sans fatigue.',
        body:    'Le premier système de couverture d'entreprise construit sur la vraie performance humaine. Zéro burn-out. Zéro erreur d'épuisement. Uniquement de la précision.',
        cta1:    'Voir les créneaux',
        cta2:    'Découvrir la méthode',
        sectors: ['Hôtellerie', 'Immobilier', 'Agences de voyage', 'Conciergerie'],
        notif1_title: 'Nouvelle demande',
        notif1_sub:   'Hôtel Marqués · Créneau Delta',
        notif1_time:  'à l'instant',
        notif2_title: 'Équipe active',
        notif2_sub:   '07:00 – 15:00 · 4 professionnels',
        dash_title:   'État de la couverture',
        dash_badge:   '28h actives',
        dm1_val: '0%',    dm1_key: 'Burn-out',
        dm2_val: '100%',  dm2_key: 'Précision IA',
        dm3_val: '<3min', dm3_key: 'Réponse',
        ds_alpha_name: 'Créneau Alpha', ds_alpha_hours: '10h · L–V',
        ds_delta_name: 'Créneau Delta', ds_delta_hours: '16h · 7 jours',
        ds_omega_name: 'Créneau Omega', ds_omega_hours: '24/7',
      },
      model: {
        eyebrow: 'Le Modèle',
        h2:      'Comme un athlète\nde haut niveau.',
        body1:   'Un athlète ne s'entraîne pas 40 heures par semaine sans récupération. Votre équipe ne devrait pas travailler ainsi non plus. Le Modèle Athlète Mental divise la semaine en blocs de disponibilité maximale alternés avec une récupération active.',
        body2:   'Le résultat : chaque heure de couverture dépasse en qualité n'importe quel modèle traditionnel de travail en continu.',
        link:    'Voir la méthodologie complète',
        std_label: 'Modèle standard', std_sub: 'fatigue accumulée',
        argos_label: 'Modèle Athlète Mental', argos_sub: 'performance cognitive maximale',
        vs: 'vs',
      },
      sectors: {
        eyebrow: 'Pour qui',
        h2:      'Conçu pour les secteurs à exigence maximale.',
        items: [
          { name: 'Hôtellerie',          desc: 'Hôtels boutique et chaînes qui ne peuvent se permettre des temps de réponse lents. Couverture continue 7 jours sur 7.' },
          { name: 'Agences de voyage',   desc: 'Opérations internationales couvrant plusieurs fuseaux horaires. Disponibilité pour gérer les changements et urgences en temps réel.' },
          { name: 'Immobilier',          desc: 'Chaque transaction est critique. Couverture pour la gestion des clients VIP et la coordination des visites sans manquer aucune opportunité.' },
          { name: 'Services VIP',        desc: 'Conciergerie premium, clubs privés et services haut de gamme où la disponibilité n'est pas un atout, c'est le minimum requis.' },
        ],
      },
      stats: {
        items: [
          { number: '0%',   label: 'Burn-out',         desc: 'Rotation structurée garantissant une fraîcheur mentale constante' },
          { number: '100%', label: 'Précision IA',      desc: 'Chaque professionnel amplifié par une IA entraînée sur vos données' },
          { number: '28h',  label: 'Modèle cognitif',   desc: 'Le pic de performance humaine documenté en neurosciences du sport' },
          { number: '3',    label: 'Niveaux de couverture', desc: 'Alpha, Delta et Omega. Évoluez sans changer de prestataire' },
        ],
      },
      cta: {
        eyebrow: 'Prochaine étape',
        h2:      'Choisissez le niveau de couverture dont vous avez besoin.',
        body:    'Trois créneaux. Trois niveaux d'intensité. Un conçu exactement pour votre entreprise.',
        btn1:    'Voir les créneaux et tarifs',
        btn2:    'Parler à l'équipe',
      },
    },
    slots: {
      hero: { eyebrow: 'Disponibilité', h1: 'Trois niveaux.\nUn standard de qualité.', body: 'Choisissez le niveau de couverture adapté à votre activité. Tous les créneaux partagent le même modèle cognitif et la même précision IA.' },
      items: [
        {
          name: 'Créneau Alpha', tagline: 'Démarrez sans compromis sur la qualité.',
          schedule: 'Lundi au vendredi', price: '2 400', period: 'mois',
          features: ['Couverture 10h/jour, L–V', '2 professionnels en rotation', 'IA entraînée sur vos données (RAG)', 'Rapport hebdomadaire', 'Canal de communication dédié', 'Onboarding en 72h'],
          ideal: 'Entreprises à activité concentrée en semaine avec un volume de clients modéré.',
          cta: 'Demander le créneau Alpha',
        },
        {
          name: 'Créneau Delta', tagline: 'Couverture complète, 7 jours sur 7.',
          schedule: '7 jours / semaine', price: '4 200', period: 'mois',
          features: ['Couverture 16h/jour, 7 jours', '3 professionnels en rotation', 'IA entraînée sur vos données (RAG)', 'Rapport quotidien', 'Canal de communication dédié', 'Intégration CRM/PMS', 'Révision mensuelle des performances'],
          ideal: 'Hôtels, agences et services actifs le week-end ou à forte demande en soirée.',
          cta: 'Demander le créneau Delta',
        },
        {
          name: 'Créneau Omega', tagline: 'Couverture absolue. Sans interruption.',
          schedule: 'Sans limites', price: '6 500', period: 'mois',
          features: ['Couverture 24h, 365 jours par an', '4+ professionnels en rotation', 'IA entraînée sur vos données (RAG)', 'Rapport en temps réel', 'Canal prioritaire avec SLA garanti', 'Intégration complète à vos systèmes', 'Révision des performances bimensuelle', 'Account manager dédié'],
          ideal: 'Opérations internationales, luxe et tout service où le temps de réponse a un coût direct.',
          cta: 'Demander le créneau Omega',
        },
      ],
      tech: {
        eyebrow: 'Comment ça fonctionne',
        h2:      'La rotation qui garantit\nla fraîcheur mentale.',
        body1:   'Chaque créneau est composé de shifts échelonnés afin qu'à aucun moment le professionnel qui gère votre activité ne soit dans sa période de moindre performance cognitive.',
        body2:   'Nous combinons des blocs de concentration maximale (4–6h) avec des périodes de transition et de récupération, garantissant que la couverture ne descend jamais sous le seuil de précision requis.',
        diagram_label: 'Exemple : Créneau Delta · 16h / jour',
        turn_a: '07:00 – 15:00', turn_b: '11:00 – 19:00', turn_c: '15:00 – 23:00',
        note: 'Un chevauchement d'1h entre les shifts garantit une continuité sans friction.',
      },
      cta: { h2: 'Pas sûr du créneau dont vous avez besoin ?', body: 'Nous échangeons 20 minutes, analysons votre activité et vous indiquons le bon niveau.', btn: 'Parler à l'équipe' },
    },
    method: {
      hero: { eyebrow: 'La méthodologie', h1: 'Deux piliers.\nZéro compromis.', body: 'Chaque créneau Argos Mind repose sur la combinaison de deux éléments qu'aucun service traditionnel ne peut reproduire : une IA entraînée sur vos données et des talents humains à leur pic cognitif.' },
      p1: {
        num: '01', h2: 'Cerveau Numérique', body: 'Nous n'utilisons pas d'IA générique. Nous construisons un modèle de langage entraîné spécifiquement sur vos données : historique clients, procédures internes, politiques, préférences VIP et savoir opérationnel accumulé.',
        nodes: ['CRM', 'PMS', 'Historique', 'Clients'],
        features: [
          { title: 'RAG sur vos sources',      desc: 'Le modèle répond en s'appuyant sur vos documents, pas sur des données génériques d'internet.' },
          { title: 'Vos données exclusivement', desc: 'Votre base de connaissances n'est jamais partagée avec d'autres clients ni utilisée pour entraîner des modèles externes.' },
          { title: 'Réponse en temps réel',     desc: 'Le professionnel accède instantanément à tout le contexte nécessaire pour prendre des décisions précises.' },
        ],
      },
      p2: {
        num: '02', h2: 'Talent Humain', body: 'L'IA amplifie, mais ne remplace pas le jugement humain. Nous sélectionnons des professionnels à l'expérience sectorielle prouvée et les plaçons dans des conditions garantissant leur performance maximale.',
        chart_label: 'Performance cognitive', status_label: 'Shift actif',
        std_label: 'Modèle traditionnel', peak_label: 'Modèle Argos Mind',
        metrics: [
          { val: '94,7%', key: 'Précision moyenne' },
          { val: '<3min', key: 'Temps de réponse' },
          { val: '0',     key: 'Erreurs de fatigue' },
        ],
        features: [
          { title: 'Sélection d'élite',         desc: 'Processus de sélection en 3 phases. Seulement 8 % des candidats rejoignent l'équipe active.' },
          { title: 'Conditions premium',         desc: 'Salaires 40 % au-dessus de la moyenne du secteur. Shifts courts, repos garanti.' },
          { title: 'Performance mesurable',      desc: 'Chaque professionnel dispose de métriques de qualité individuelles. Sans exception.' },
        ],
      },
      process: {
        eyebrow: 'Le processus', h2: 'De la signature au premier shift actif.',
        steps: [
          { title: 'Audit de l'activité',          desc: 'Nous auditez votre flux de travail, vos outils et vos points de couverture critiques pour concevoir le créneau exact dont vous avez besoin.' },
          { title: 'Entraînement du Cerveau Numérique', desc: 'Nous ingérons vos données, documents et procédures pour construire la base de connaissances du modèle IA. Aucune configuration manuelle de votre côté.' },
          { title: 'Sélection de l'équipe',        desc: 'Nous assignons les professionnels dont le profil correspond le mieux à votre secteur et les formons spécifiquement à votre marque et vos processus.' },
          { title: 'Activation en 72h',             desc: 'Le créneau entre en fonctionnement. Vous accédez au tableau de bord de reporting en temps réel dès le premier jour.' },
        ],
      },
      cta: { h2: 'Prêt à activer votre créneau.', body: 'Choisissez le niveau adapté à votre activité et bénéficiez d'une couverture active en moins de 72 heures.', btn1: 'Voir les créneaux', btn2: 'Nous contacter' },
    },
    contact: {
      hero: { eyebrow: 'Prochaine étape', h1: 'Parlez-nous de\nvotre activité.', body: 'Nous vous répondrons en moins de 24 heures avec une proposition adaptée à votre activité. Sans engagement.' },
      form: {
        negocio: { label: 'Nom de l'entreprise', placeholder: 'Hôtel Marqués, Agence Nomad, ...' },
        sector:  { label: 'Secteur', default: 'Sélectionnez votre secteur', opts: ['Hôtellerie / Hôtel', 'Agence de voyage', 'Immobilier', 'Services VIP / Conciergerie', 'Autre'] },
        volumen: { label: 'Volume approximatif', helper: '(chambres, clients actifs, opérations/mois)', placeholder: 'Ex : 47 chambres · 200 clients actifs' },
        slot:    { label: 'Créneau d'intérêt', default: 'Je ne suis pas sûr — j'ai besoin de conseils', opts: ['Créneau Alpha · 10h L–V · 2 400 €/mois', 'Créneau Delta · 16h 7/7 · 4 200 €/mois', 'Créneau Omega · 24/7 · 6 500 €/mois'] },
        mensaje: { label: 'Dites-nous en plus', helper: '(optionnel)', placeholder: 'Qu'avez-vous besoin de couvrir ? Quels sont vos principaux goulots d'étranglement opérationnels ?' },
        submit: 'Envoyer la demande',
        note:   'Pas de spam. Pas de pression commerciale.\nJuste une réponse honnête sur la façon dont nous pouvons vous aider.',
        sending: 'Envoi en cours...',
        success: { title: 'Demande reçue', desc: 'Nous vous répondrons dans les 24 heures ouvrables.' },
        error: 'Une erreur s'est produite lors de l'envoi. Réessayez ou contactez-nous par WhatsApp.',
        required_msg: 'Ce champ est obligatoire.',
      },
      sidebar: {
        wa_title: 'Vous préférez discuter d'abord ?',
        wa_desc:  'Écrivez-nous directement sur WhatsApp. Nous répondons généralement en quelques minutes.',
        wa_btn:   'Ouvrir WhatsApp',
        slots_title: 'Résumé des créneaux',
        timing: ['Réponse en moins de 24h', 'Activation possible en 72h', 'Sans engagement de durée'],
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────
     DEUTSCH
  ────────────────────────────────────────────────────────────── */
  de: {
    nav: { slots: 'Verfügbarkeits-Slots', method: 'Methode', contact: 'Kontakt', cta: 'Slot anfragen' },
    footer: {
      desc:    'Kognitive Verfügbarkeit für Premium-Unternehmen.',
      copy:    '© 2024 Argos Mind. Alle Rechte vorbehalten.',
      tagline: 'Hospitality · Immobilien · VIP-Services',
    },
    home: {
      hero: {
        eyebrow: 'Kognitive Infrastruktur',
        line1:   'Verfügbarkeit',
        line2:   'ohne Erschöpfung.',
        body:    'Das erste Unternehmens-Abdeckungssystem, das auf echter menschlicher Leistungsfähigkeit aufbaut. Kein Burnout. Keine Fehler durch Erschöpfung. Nur Präzision.',
        cta1:    'Slots ansehen',
        cta2:    'Methode kennenlernen',
        sectors: ['Hospitality', 'Immobilien', 'Reisebüros', 'Concierge'],
        notif1_title: 'Neue Anfrage',
        notif1_sub:   'Hotel Marqués · Delta-Slot',
        notif1_time:  'gerade eben',
        notif2_title: 'Aktive Schicht',
        notif2_sub:   '07:00 – 15:00 · 4 Fachleute',
        dash_title:   'Abdeckungsstatus',
        dash_badge:   '28h aktiv',
        dm1_val: '0%',    dm1_key: 'Burnout',
        dm2_val: '100%',  dm2_key: 'KI-Präzision',
        dm3_val: '<3min', dm3_key: 'Reaktionszeit',
        ds_alpha_name: 'Alpha-Slot', ds_alpha_hours: '10h · Mo–Fr',
        ds_delta_name: 'Delta-Slot', ds_delta_hours: '16h · 7 Tage',
        ds_omega_name: 'Omega-Slot', ds_omega_hours: '24/7',
      },
      model: {
        eyebrow: 'Das Modell',
        h2:      'Wie ein Spitzensportler.',
        body1:   'Ein Sportler trainiert nicht 40 Stunden pro Woche ohne Erholung. Ihr Team sollte nicht so arbeiten. Das Mental-Athleten-Modell unterteilt die Woche in maximale Verfügbarkeitsblöcke, abwechselnd mit aktiver Erholung.',
        body2:   'Das Ergebnis: Jede Abdeckungsstunde übertrifft qualitativ jedes traditionelle Vollschichtmodell.',
        link:    'Vollständige Methodik ansehen',
        std_label: 'Standardmodell', std_sub: 'angesammelte Erschöpfung',
        argos_label: 'Mental-Athleten-Modell', argos_sub: 'maximale kognitive Leistung',
        vs: 'vs',
      },
      sectors: {
        eyebrow: 'Für wen',
        h2:      'Entwickelt für Branchen mit höchsten Anforderungen.',
        items: [
          { name: 'Hospitality',   desc: 'Boutique-Hotels und Ketten, die sich langsame Reaktionszeiten nicht leisten können. Durchgehende Abdeckung 7 Tage die Woche.' },
          { name: 'Reisebüros',    desc: 'Internationale Operationen über mehrere Zeitzonen. Verfügbarkeit zur Bearbeitung von Änderungen und Notfällen in Echtzeit.' },
          { name: 'Immobilien',    desc: 'Jede Transaktion ist entscheidend. Abdeckung für VIP-Kundenbetreuung und Besichtigungskoordination ohne verpasste Chancen.' },
          { name: 'VIP-Services',  desc: 'Premium-Concierge, private Clubs und Hochpreissegment, wo Verfügbarkeit keine Differenzierung ist – sie ist die Grundvoraussetzung.' },
        ],
      },
      stats: {
        items: [
          { number: '0%',   label: 'Burnout',            desc: 'Strukturierte Rotation, die konstante mentale Frische gewährleistet' },
          { number: '100%', label: 'KI-Präzision',        desc: 'Jeder Fachmann verstärkt durch KI, trainiert auf Ihren Daten' },
          { number: '28h',  label: 'Kognitives Modell',   desc: 'Das Leistungsmaximum des Menschen, belegt durch Sport-Neurowissenschaften' },
          { number: '3',    label: 'Abdeckungsstufen',    desc: 'Alpha, Delta und Omega. Skalierung ohne Anbieterwechsel' },
        ],
      },
      cta: {
        eyebrow: 'Nächster Schritt',
        h2:      'Wählen Sie die Abdeckungsstufe, die Sie benötigen.',
        body:    'Drei Slots. Drei Intensitätsstufen. Einer genau für Ihr Unternehmen.',
        btn1:    'Slots und Preise ansehen',
        btn2:    'Mit dem Team sprechen',
      },
    },
    slots: {
      hero: { eyebrow: 'Verfügbarkeit', h1: 'Drei Stufen.\nEin Qualitätsstandard.', body: 'Wählen Sie die Abdeckungsstufe, die zu Ihrem Betrieb passt. Alle Slots teilen dasselbe kognitive Modell und dieselbe KI-Präzision.' },
      items: [
        {
          name: 'Alpha-Slot', tagline: 'Starten Sie ohne Qualitätskompromisse.',
          schedule: 'Montag bis Freitag', price: '2.400', period: 'Monat',
          features: ['10h tägliche Abdeckung, Mo–Fr', '2 rotierende Fachleute', 'KI auf Ihren Daten trainiert (RAG)', 'Wöchentlicher Betriebsbericht', 'Dedizierter Kommunikationskanal', 'Onboarding innerhalb 72h'],
          ideal: 'Unternehmen mit werktags konzentriertem Betrieb und moderatem Kundenvolumen.',
          cta: 'Alpha-Slot anfragen',
        },
        {
          name: 'Delta-Slot', tagline: 'Vollständige Abdeckung, 7 Tage die Woche.',
          schedule: '7 Tage / Woche', price: '4.200', period: 'Monat',
          features: ['16h tägliche Abdeckung, 7 Tage', '3 rotierende Fachleute', 'KI auf Ihren Daten trainiert (RAG)', 'Täglicher Betriebsbericht', 'Dedizierter Kommunikationskanal', 'CRM/PMS-Integration', 'Monatliches Performance-Review'],
          ideal: 'Hotels, Agenturen und Dienstleister mit Wochenendbetrieb oder hoher Abendnachfrage.',
          cta: 'Delta-Slot anfragen',
        },
        {
          name: 'Omega-Slot', tagline: 'Absolute Abdeckung. Ohne Unterbrechungen.',
          schedule: 'Keine Limits', price: '6.500', period: 'Monat',
          features: ['24h Abdeckung, 365 Tage im Jahr', '4+ rotierende Fachleute', 'KI auf Ihren Daten trainiert (RAG)', 'Echtzeit-Reporting', 'Prioritätskanal mit garantiertem SLA', 'Vollständige Systemintegration', 'Zweiwöchentliches Performance-Review', 'Dedizierter Account-Manager'],
          ideal: 'Internationale Operationen, Luxus und jeder Dienst, bei dem Reaktionszeit direkte Kosten hat.',
          cta: 'Omega-Slot anfragen',
        },
      ],
      tech: {
        eyebrow: 'Wie es funktioniert',
        h2:      'Die Rotation, die konstante\nmentale Frische garantiert.',
        body1:   'Jeder Slot wird mit versetzten Schichten aufgebaut, sodass die Person, die Ihr Unternehmen betreut, zu keinem Zeitpunkt in ihrer kognitiven Niedrigleistungsphase ist.',
        body2:   'Wir kombinieren Höchstkonzentrationsblöcke (4–6h) mit Übergangs- und Erholungsphasen und stellen sicher, dass die Abdeckung nie unter die erforderliche Präzisionsschwelle fällt.',
        diagram_label: 'Beispiel: Delta-Slot · 16h / Tag',
        turn_a: '07:00 – 15:00', turn_b: '11:00 – 19:00', turn_c: '15:00 – 23:00',
        note: '1h Überlappung zwischen Schichten garantiert nahtlose Kontinuität.',
      },
      cta: { h2: 'Nicht sicher, welchen Slot Sie brauchen?', body: 'Wir führen ein 20-minütiges Gespräch, analysieren Ihren Betrieb und empfehlen das richtige Niveau.', btn: 'Mit dem Team sprechen' },
    },
    method: {
      hero: { eyebrow: 'Die Methodik', h1: 'Zwei Säulen.\nKeine Kompromisse.', body: 'Jeder Argos-Mind-Slot basiert auf der Kombination zweier Elemente, die kein traditioneller Dienst replizieren kann: KI, trainiert auf Ihren Daten, und menschliches Talent auf seinem kognitiven Höchststand.' },
      p1: {
        num: '01', h2: 'Digitales Gehirn', body: 'Wir verwenden keine generische KI. Wir bauen ein Sprachmodell, das speziell auf Ihren Unternehmensdaten trainiert wird: Kundenhistorie, interne Abläufe, Richtlinien, VIP-Präferenzen und akkumuliertes Betriebswissen.',
        nodes: ['CRM', 'PMS', 'Verlauf', 'Kunden'],
        features: [
          { title: 'RAG auf Ihren Quellen',     desc: 'Das Modell antwortet basierend auf Ihren Dokumenten, nicht auf generischen Internetdaten.' },
          { title: 'Ausschließlich Ihre Daten',  desc: 'Ihre Wissensbasis wird nie mit anderen Kunden geteilt oder zur Schulung externer Modelle verwendet.' },
          { title: 'Echtzeit-Antwort',           desc: 'Der Fachmann hat sofortigen Zugriff auf den gesamten Kontext, der für präzise Entscheidungen benötigt wird.' },
        ],
      },
      p2: {
        num: '02', h2: 'Menschliches Talent', body: 'KI verstärkt, ersetzt aber nicht menschliches Urteilsvermögen. Wir wählen Fachleute mit nachgewiesener Branchenerfahrung und platzieren sie unter Bedingungen, die ihre Höchstleistung garantieren.',
        chart_label: 'Kognitive Leistung', status_label: 'Aktive Schicht',
        std_label: 'Traditionelles Modell', peak_label: 'Argos-Mind-Modell',
        metrics: [
          { val: '94,7%', key: 'Durchschnittliche Präzision' },
          { val: '<3min', key: 'Reaktionszeit' },
          { val: '0',     key: 'Erschöpfungsfehler' },
        ],
        features: [
          { title: 'Elite-Auswahl',              desc: 'Ein 3-phasiger Auswahlprozess. Nur 8% der Kandidaten werden ins aktive Team aufgenommen.' },
          { title: 'Premium-Bedingungen',         desc: 'Gehälter 40% über dem Branchendurchschnitt. Kurze Schichten, garantierte Erholung.' },
          { title: 'Messbare Leistung',           desc: 'Jeder Fachmann hat individuelle Qualitätsmetriken. Keine Ausnahmen.' },
        ],
      },
      process: {
        eyebrow: 'Der Prozess', h2: 'Von der Unterschrift zur ersten aktiven Schicht.',
        steps: [
          { title: 'Betriebsanalyse',             desc: 'Wir prüfen Ihren Workflow, Ihre Tools und kritischen Abdeckungspunkte, um den genauen Slot zu gestalten, den Sie benötigen.' },
          { title: 'Digitales-Gehirn-Training',   desc: 'Wir nehmen Ihre Daten, Dokumente und Abläufe auf, um die Wissensbasis des KI-Modells aufzubauen. Kein manueller Konfigurationsaufwand Ihrerseits.' },
          { title: 'Team-Auswahl',                desc: 'Wir weisen Fachleute zu, deren Profil am besten zu Ihrem Sektor passt, und schulen sie speziell für Ihre Marke und Prozesse.' },
          { title: 'Aktivierung in 72h',          desc: 'Der Slot geht in Betrieb. Sie haben ab dem ersten Tag Zugang zum Echtzeit-Reporting-Dashboard.' },
        ],
      },
      cta: { h2: 'Bereit, Ihren Slot zu aktivieren.', body: 'Wählen Sie das Level, das zu Ihrem Betrieb passt, und haben Sie in weniger als 72 Stunden aktive Abdeckung.', btn1: 'Slots ansehen', btn2: 'Jetzt kontaktieren' },
    },
    contact: {
      hero: { eyebrow: 'Nächster Schritt', h1: 'Erzählen Sie uns von\nIhrem Unternehmen.', body: 'Wir antworten in weniger als 24 Stunden mit einem auf Ihren Betrieb zugeschnittenen Vorschlag. Ohne Verpflichtung.' },
      form: {
        negocio: { label: 'Unternehmensname', placeholder: 'Hotel Marqués, Reisebüro Nomad, ...' },
        sector:  { label: 'Branche', default: 'Branche auswählen', opts: ['Hospitality / Hotel', 'Reisebüro', 'Immobilien', 'VIP-Services / Concierge', 'Sonstiges'] },
        volumen: { label: 'Ungefähres Volumen', helper: '(Zimmer, aktive Kunden, Transaktionen/Monat)', placeholder: 'Z. B. 47 Zimmer · 200 aktive Kunden' },
        slot:    { label: 'Gewünschter Slot', default: 'Noch unsicher — ich brauche Beratung', opts: ['Alpha-Slot · 10h Mo–Fr · 2.400 €/Monat', 'Delta-Slot · 16h 7/7 · 4.200 €/Monat', 'Omega-Slot · 24/7 · 6.500 €/Monat'] },
        mensaje: { label: 'Erzählen Sie uns mehr', helper: '(optional)', placeholder: 'Was müssen Sie abdecken? Was sind Ihre wichtigsten betrieblichen Engpässe?' },
        submit: 'Anfrage senden',
        note:   'Kein Spam. Kein Verkaufsdruck.\nNur eine ehrliche Antwort, ob wir Ihnen helfen können.',
        sending: 'Wird gesendet...',
        success: { title: 'Anfrage erhalten', desc: 'Wir antworten innerhalb von 24 Stunden an Werktagen.' },
        error: 'Beim Senden ist ein Fehler aufgetreten. Versuchen Sie es erneut oder schreiben Sie uns auf WhatsApp.',
        required_msg: 'Dieses Feld ist erforderlich.',
      },
      sidebar: {
        wa_title: 'Lieber erst sprechen?',
        wa_desc:  'Schreiben Sie uns direkt auf WhatsApp. Wir antworten meist innerhalb von Minuten.',
        wa_btn:   'WhatsApp öffnen',
        slots_title: 'Slot-Übersicht',
        timing: ['Antwort innerhalb von 24h', 'Aktivierung möglich in 72h', 'Keine Mindestvertragslaufzeit'],
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────
     中文（简体）
  ────────────────────────────────────────────────────────────── */
  zh: {
    nav: { slots: '服务套餐', method: '方法论', contact: '联系我们', cta: '申请套餐' },
    footer: {
      desc:    '为高端企业提供认知可用性基础设施。',
      copy:    '© 2024 Argos Mind. 版权所有。',
      tagline: '酒店业 · 房地产 · VIP服务',
    },
    home: {
      hero: {
        eyebrow: '认知基础设施',
        line1:   '永不疲惫的',
        line2:   '高效服务。',
        body:    '首个基于真实人类表现能力构建的企业覆盖服务体系。零倦怠。零疲劳错误。唯有精准。',
        cta1:    '查看服务套餐',
        cta2:    '了解方法论',
        sectors: ['酒店业', '房地产', '旅行社', '礼宾服务'],
        notif1_title: '新申请',
        notif1_sub:   'Hotel Marqués · Delta套餐',
        notif1_time:  '刚刚',
        notif2_title: '当前班次',
        notif2_sub:   '07:00 – 15:00 · 4名专业人员',
        dash_title:   '覆盖状态',
        dash_badge:   '28小时运行中',
        dm1_val: '0%',     dm1_key: '职业倦怠',
        dm2_val: '100%',   dm2_key: 'AI精准度',
        dm3_val: '<3分钟', dm3_key: '响应速度',
        ds_alpha_name: 'Alpha套餐', ds_alpha_hours: '10h · 周一至周五',
        ds_delta_name: 'Delta套餐', ds_delta_hours: '16h · 每周7天',
        ds_omega_name: 'Omega套餐', ds_omega_hours: '全天候',
      },
      model: {
        eyebrow: '运营模式',
        h2:      '像精英运动员\n一样运转。',
        body1:   '运动员不会在没有恢复的情况下每周训练40小时。您的团队也不应该如此工作。"心理运动员模型"将工作周划分为最大效能时段与主动恢复时段交替进行。',
        body2:   '结果：每个服务覆盖小时的质量超越任何传统全班次模型。',
        link:    '查看完整方法论',
        std_label: '传统模式', std_sub: '累积性疲劳',
        argos_label: '心理运动员模型', argos_sub: '认知性能峰值',
        vs: '对比',
      },
      sectors: {
        eyebrow: '适用对象',
        h2:      '专为高要求行业设计。',
        items: [
          { name: '酒店业',   desc: '精品酒店和连锁酒店无法承受缓慢的响应时间。每周7天持续覆盖。' },
          { name: '旅行社',   desc: '跨越多个时区的国际业务。实时处理变更和紧急情况的可用性保障。' },
          { name: '房地产',   desc: '每笔交易都至关重要。VIP客户管理和看房协调的全程覆盖，不错过任何机会。' },
          { name: 'VIP服务', desc: '高端礼宾、私人会所及高档服务中，可用性不是差异化优势，而是最基本要求。' },
        ],
      },
      stats: {
        items: [
          { number: '0%',   label: '职业倦怠',   desc: '结构性轮换保证持续的精神状态清新' },
          { number: '100%', label: 'AI精准度',   desc: '每位专业人员由基于您数据训练的AI加持' },
          { number: '28小时', label: '认知模型',  desc: '运动神经科学记录的人类表现峰值' },
          { number: '3',    label: '覆盖级别',   desc: 'Alpha、Delta和Omega。无需更换服务商即可扩展' },
        ],
      },
      cta: {
        eyebrow: '下一步',
        h2:      '选择您所需的覆盖级别。',
        body:    '三种套餐。三种服务强度。一种专为您的业务设计。',
        btn1:    '查看套餐与定价',
        btn2:    '与团队沟通',
      },
    },
    slots: {
      hero: { eyebrow: '可用性', h1: '三个级别。\n一个质量标准。', body: '选择适合您运营的覆盖级别。所有套餐共享相同的认知模型和AI精准度。' },
      items: [
        {
          name: 'Alpha套餐', tagline: '在不妥协质量的前提下起步。',
          schedule: '周一至周五', price: '2,400', period: '月',
          features: ['每日10小时覆盖，周一至周五', '2名轮换专业人员', '基于您数据训练的AI（RAG）', '每周运营报告', '专属沟通渠道', '72小时内完成对接'],
          ideal: '业务集中在工作日、客户流量适中的企业。',
          cta: '申请Alpha套餐',
        },
        {
          name: 'Delta套餐', tagline: '全周7天，完整覆盖。',
          schedule: '每周7天', price: '4,200', period: '月',
          features: ['每日16小时覆盖，每周7天', '3名轮换专业人员', '基于您数据训练的AI（RAG）', '每日运营报告', '专属沟通渠道', 'CRM/PMS系统集成', '每月绩效评审'],
          ideal: '周末运营或夜间需求旺盛的酒店、旅行社及服务业企业。',
          cta: '申请Delta套餐',
        },
        {
          name: 'Omega套餐', tagline: '全面覆盖。零中断。',
          schedule: '无限制', price: '6,500', period: '月',
          features: ['全年365天24小时覆盖', '4名以上轮换专业人员', '基于您数据训练的AI（RAG）', '实时报告', '带SLA保障的优先渠道', '与您系统的完整集成', '每两周绩效评审', '专属客户经理'],
          ideal: '国际业务、奢华服务及任何响应时间直接影响成本的服务。',
          cta: '申请Omega套餐',
        },
      ],
      tech: {
        eyebrow: '运作原理',
        h2:      '保证持续精神清新的\n轮换机制。',
        body1:   '每个套餐均采用交错班次，确保负责您业务的专业人员在任何时刻都不处于认知表现最低谷的时段。',
        body2:   '我们将最大专注力时段（4-6小时）与过渡和恢复时段相结合，确保覆盖质量始终不低于您业务所需的精准度阈值。',
        diagram_label: '示例：Delta套餐 · 每日16小时',
        turn_a: '07:00 – 15:00', turn_b: '11:00 – 19:00', turn_c: '15:00 – 23:00',
        note: '班次间1小时重叠确保无缝连续性。',
      },
      cta: { h2: '不确定需要哪个套餐？', body: '我们进行20分钟沟通，分析您的运营情况，告诉您最适合的级别。', btn: '与团队沟通' },
    },
    method: {
      hero: { eyebrow: '方法论', h1: '两大支柱。\n零妥协成果。', body: '每个Argos Mind套餐都基于两个传统服务无法复制的要素：基于您数据训练的AI与处于认知峰值的人类才能。' },
      p1: {
        num: '01', h2: '数字大脑', body: '我们不使用通用AI。我们构建专门基于您的业务数据训练的语言模型：客户历史、内部流程、政策、VIP偏好和积累的运营知识。',
        nodes: ['CRM', 'PMS', '历史记录', '客户'],
        features: [
          { title: '基于您来源的RAG',    desc: '模型基于您的文档作答，而非通用互联网数据。' },
          { title: '完全属于您的数据',   desc: '您的知识库不会与其他客户共享，也不会用于训练外部模型。' },
          { title: '实时响应',           desc: '专业人员可即时获取作出精准决策所需的全部背景信息。' },
        ],
      },
      p2: {
        num: '02', h2: '人才', body: 'AI能放大能力，但不能取代人类判断力。我们精选具有行业经验的专业人员，并将他们置于保证最佳表现的工作环境中。',
        chart_label: '认知表现', status_label: '当前班次',
        std_label: '传统模型', peak_label: 'Argos Mind模型',
        metrics: [
          { val: '94.7%', key: '平均精准度' },
          { val: '<3分钟', key: '响应时间' },
          { val: '0',      key: '疲劳错误' },
        ],
        features: [
          { title: '精英筛选',   desc: '三阶段筛选流程。只有8%的候选人加入活跃团队。' },
          { title: '优质待遇',   desc: '薪资高于行业平均水平40%。短班次，保证休息。' },
          { title: '可量化表现', desc: '每位专业人员均有个人质量指标。无例外。' },
        ],
      },
      process: {
        eyebrow: '流程', h2: '从签约到第一个活跃班次。',
        steps: [
          { title: '运营分析',     desc: '我们审核您的工作流程、工具和关键覆盖点，以设计您所需的精确套餐。' },
          { title: '数字大脑训练', desc: '我们摄入您的数据、文档和流程，构建AI模型知识库。无需您手动配置。' },
          { title: '团队组建',     desc: '我们分配最符合您行业背景的专业人员，并专门针对您的品牌和流程进行培训。' },
          { title: '72小时内激活', desc: '套餐开始运作。第一天起即可访问实时报告仪表板。' },
        ],
      },
      cta: { h2: '随时可以激活您的套餐。', body: '选择适合您运营的级别，72小时内即可实现主动覆盖。', btn1: '查看套餐', btn2: '立即联系' },
    },
    contact: {
      hero: { eyebrow: '下一步', h1: '告诉我们您的\n业务情况。', body: '我们将在24小时内回复您，提供针对您运营的定制化方案。无需承诺。' },
      form: {
        negocio: { label: '企业名称', placeholder: '侯爵酒店、Nomad旅行社、...' },
        sector:  { label: '行业', default: '选择您的行业', opts: ['酒店业 / 酒店', '旅行社', '房地产', 'VIP服务 / 礼宾', '其他'] },
        volumen: { label: '大致规模', helper: '（房间数、活跃客户数、月均交易数）', placeholder: '例：47间客房 · 200名活跃客户' },
        slot:    { label: '感兴趣的套餐', default: '尚未确定 — 需要建议', opts: ['Alpha套餐 · 10h 周一至五 · €2,400/月', 'Delta套餐 · 16h 每周7天 · €4,200/月', 'Omega套餐 · 全天候 · €6,500/月'] },
        mensaje: { label: '告诉我们更多', helper: '（可选）', placeholder: '您需要覆盖什么业务？您的主要运营瓶颈是什么？' },
        submit: '提交申请',
        note:   '无垃圾邮件。无销售压力。\n只有关于我们是否能帮助您的诚实回答。',
        sending: '发送中...',
        success: { title: '申请已收到', desc: '我们将在工作日24小时内回复您。' },
        error: '发送失败，请重试或通过WhatsApp联系我们。',
        required_msg: '此字段为必填项。',
      },
      sidebar: {
        wa_title: '更倾向于先沟通？',
        wa_desc:  '直接在WhatsApp上给我们发消息。我们通常在几分钟内回复。',
        wa_btn:   '打开WhatsApp',
        slots_title: '套餐概览',
        timing: ['24小时内回复', '72小时内可激活', '无最低服务期限'],
      },
    },
  },

};

/* ================================================================
   UTILIDADES
   ================================================================ */

/** Accede a una clave anidada con notación dot: "home.hero.line1" */
function get(lang, key) {
  const parts = key.split('.');
  let obj = T[lang];
  for (const p of parts) {
    if (obj == null) return key;
    obj = obj[p];
  }
  return obj ?? key;
}

/* ================================================================
   DETECCIÓN DE IDIOMA
   ================================================================ */

const LANG_MAP = {
  es: /^es/, en: /^en/, ja: /^ja/, fr: /^fr/, de: /^de/,
  zh: /^zh/,
};

const GEO_MAP = {
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', PE: 'es', CL: 'es',
  EC: 'es', VE: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es',
  HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  JP: 'ja',
  FR: 'fr', BE: 'fr', MC: 'fr', SN: 'fr', CI: 'fr', MA: 'fr', TN: 'fr', DZ: 'fr',
  DE: 'de', AT: 'de',
  CN: 'zh', TW: 'zh', HK: 'zh', SG: 'zh',
};

function detectBrowserLang() {
  const nav = navigator.language || navigator.languages?.[0] || 'en';
  for (const [code, rx] of Object.entries(LANG_MAP)) {
    if (rx.test(nav)) return code;
  }
  return 'en';
}

async function detectGeoLang() {
  try {
    const r = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(3000) });
    const j = await r.json();
    return GEO_MAP[j.country_code] ?? null;
  } catch {
    return null;
  }
}

async function resolveInitialLang() {
  const stored = localStorage.getItem('argos-lang');
  if (stored && T[stored]) return stored;
  const geo = await detectGeoLang();
  if (geo) { localStorage.setItem('argos-lang', geo); return geo; }
  const browser = detectBrowserLang();
  localStorage.setItem('argos-lang', browser);
  return browser;
}

/* ================================================================
   APLICAR TRADUCCIONES AL DOM
   ================================================================ */

const currentPage = () => {
  const p = location.pathname.replace(/\/$/, '');
  if (p === '' || p === '/index') return 'home';
  if (p.includes('slots')) return 'slots';
  if (p.includes('metodo')) return 'method';
  if (p.includes('contacto')) return 'contact';
  return 'home';
};

function applyLang(lang) {
  const l = T[lang] ? lang : 'es';
  const page = currentPage();

  // ── helper para texto simple ──────────────────────────────────
  const set = (sel, val) => {
    const el = document.querySelector(sel);
    if (el && val !== undefined) el.textContent = val;
  };
  const setAll = (sel, vals) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (vals[i] !== undefined) el.textContent = vals[i];
    });
  };

  // ── NAV ──────────────────────────────────────────────────────
  set('[data-i18n="nav.slots"]',   get(l, 'nav.slots'));
  set('[data-i18n="nav.method"]',  get(l, 'nav.method'));
  set('[data-i18n="nav.contact"]', get(l, 'nav.contact'));
  setAll('[data-i18n="nav.cta"]',  [get(l, 'nav.cta'), get(l, 'nav.cta')]);

  // ── FOOTER ───────────────────────────────────────────────────
  set('[data-i18n="footer.desc"]',    get(l, 'footer.desc'));
  set('[data-i18n="footer.copy"]',    get(l, 'footer.copy'));
  set('[data-i18n="footer.tagline"]', get(l, 'footer.tagline'));

  // ── HOME ─────────────────────────────────────────────────────
  if (page === 'home') {
    const h = get(l, 'home.hero');
    set('[data-i18n="home.hero.eyebrow"]',      h.eyebrow);
    set('[data-i18n="home.hero.line1"]',         h.line1);
    set('[data-i18n="home.hero.line2"]',         h.line2);
    set('[data-i18n="home.hero.body"]',          h.body);
    set('[data-i18n="home.hero.cta1"]',          h.cta1);
    set('[data-i18n="home.hero.cta2"]',          h.cta2);
    set('[data-i18n="home.hero.notif1_title"]',  h.notif1_title);
    set('[data-i18n="home.hero.notif1_sub"]',    h.notif1_sub);
    set('[data-i18n="home.hero.notif1_time"]',   h.notif1_time);
    set('[data-i18n="home.hero.notif2_title"]',  h.notif2_title);
    set('[data-i18n="home.hero.notif2_sub"]',    h.notif2_sub);
    set('[data-i18n="home.hero.dash_title"]',    h.dash_title);
    set('[data-i18n="home.hero.dash_badge"]',    h.dash_badge);
    set('[data-i18n="home.hero.dm1_val"]',       h.dm1_val);
    set('[data-i18n="home.hero.dm1_key"]',       h.dm1_key);
    set('[data-i18n="home.hero.dm2_val"]',       h.dm2_val);
    set('[data-i18n="home.hero.dm2_key"]',       h.dm2_key);
    set('[data-i18n="home.hero.dm3_val"]',       h.dm3_val);
    set('[data-i18n="home.hero.dm3_key"]',       h.dm3_key);
    set('[data-i18n="home.hero.ds_alpha_name"]', h.ds_alpha_name);
    set('[data-i18n="home.hero.ds_alpha_hours"]',h.ds_alpha_hours);
    set('[data-i18n="home.hero.ds_delta_name"]', h.ds_delta_name);
    set('[data-i18n="home.hero.ds_delta_hours"]',h.ds_delta_hours);
    set('[data-i18n="home.hero.ds_omega_name"]', h.ds_omega_name);
    set('[data-i18n="home.hero.ds_omega_hours"]',h.ds_omega_hours);

    const sec = get(l, 'home.hero.sectors');
    setAll('[data-i18n="home.hero.sector"]', sec);

    const m = get(l, 'home.model');
    set('[data-i18n="home.model.eyebrow"]',      m.eyebrow);
    set('[data-i18n="home.model.h2"]',           m.h2.replace('\n', '\n'));
    set('[data-i18n="home.model.body1"]',        m.body1);
    set('[data-i18n="home.model.body2"]',        m.body2);
    set('[data-i18n="home.model.link"]',         m.link);
    set('[data-i18n="home.model.std_label"]',    m.std_label);
    set('[data-i18n="home.model.std_sub"]',      m.std_sub);
    set('[data-i18n="home.model.argos_label"]',  m.argos_label);
    set('[data-i18n="home.model.argos_sub"]',    m.argos_sub);
    set('[data-i18n="home.model.vs"]',           m.vs);

    const sx = get(l, 'home.sectors');
    set('[data-i18n="home.sectors.eyebrow"]', sx.eyebrow);
    set('[data-i18n="home.sectors.h2"]',      sx.h2);
    sx.items.forEach((it, i) => {
      set(`[data-i18n="home.sector.${i}.name"]`, it.name);
      set(`[data-i18n="home.sector.${i}.desc"]`, it.desc);
    });

    const st = get(l, 'home.stats');
    st.items.forEach((it, i) => {
      set(`[data-i18n="home.stat.${i}.number"]`, it.number);
      set(`[data-i18n="home.stat.${i}.label"]`,  it.label);
      set(`[data-i18n="home.stat.${i}.desc"]`,   it.desc);
    });

    const c = get(l, 'home.cta');
    set('[data-i18n="home.cta.eyebrow"]', c.eyebrow);
    set('[data-i18n="home.cta.h2"]',      c.h2);
    set('[data-i18n="home.cta.body"]',    c.body);
    set('[data-i18n="home.cta.btn1"]',    c.btn1);
    set('[data-i18n="home.cta.btn2"]',    c.btn2);
  }

  // ── SLOTS ────────────────────────────────────────────────────
  if (page === 'slots') {
    const sh = get(l, 'slots.hero');
    set('[data-i18n="slots.hero.eyebrow"]', sh.eyebrow);
    set('[data-i18n="slots.hero.h1"]',      sh.h1);
    set('[data-i18n="slots.hero.body"]',    sh.body);

    get(l, 'slots.items').forEach((it, i) => {
      set(`[data-i18n="slot.${i}.name"]`,     it.name);
      set(`[data-i18n="slot.${i}.tagline"]`,  it.tagline);
      set(`[data-i18n="slot.${i}.schedule"]`, it.schedule);
      set(`[data-i18n="slot.${i}.period"]`,   it.period);
      set(`[data-i18n="slot.${i}.ideal"]`,    it.ideal.replace('<strong>Ideal para:</strong> ', '').replace('<strong>Ideal for:</strong> ', ''));
      set(`[data-i18n="slot.${i}.cta"]`,      it.cta);
      it.features.forEach((f, j) => set(`[data-i18n="slot.${i}.feature.${j}"]`, f));
    });

    const tech = get(l, 'slots.tech');
    set('[data-i18n="slots.tech.eyebrow"]',         tech.eyebrow);
    set('[data-i18n="slots.tech.h2"]',              tech.h2);
    set('[data-i18n="slots.tech.body1"]',           tech.body1);
    set('[data-i18n="slots.tech.body2"]',           tech.body2);
    set('[data-i18n="slots.tech.diagram_label"]',   tech.diagram_label);
    set('[data-i18n="slots.tech.note"]',            tech.note);

    const sc = get(l, 'slots.cta');
    set('[data-i18n="slots.cta.h2"]',   sc.h2);
    set('[data-i18n="slots.cta.body"]', sc.body);
    set('[data-i18n="slots.cta.btn"]',  sc.btn);
  }

  // ── MÉTODO ───────────────────────────────────────────────────
  if (page === 'method') {
    const mh = get(l, 'method.hero');
    set('[data-i18n="method.hero.eyebrow"]', mh.eyebrow);
    set('[data-i18n="method.hero.h1"]',      mh.h1);
    set('[data-i18n="method.hero.body"]',    mh.body);

    ['p1','p2'].forEach(p => {
      const pi = get(l, `method.${p}`);
      set(`[data-i18n="method.${p}.num"]`, pi.num);
      set(`[data-i18n="method.${p}.h2"]`,  pi.h2);
      set(`[data-i18n="method.${p}.body"]`,pi.body);
      if (p === 'p1') pi.nodes.forEach((n, i) => set(`[data-i18n="method.p1.node.${i}"]`, n));
      pi.features.forEach((f, i) => {
        set(`[data-i18n="method.${p}.feat.${i}.title"]`, f.title);
        set(`[data-i18n="method.${p}.feat.${i}.desc"]`,  f.desc);
      });
      if (p === 'p2') {
        set('[data-i18n="method.p2.chart_label"]',  pi.chart_label);
        set('[data-i18n="method.p2.status_label"]', pi.status_label);
        set('[data-i18n="method.p2.std_label"]',    pi.std_label);
        set('[data-i18n="method.p2.peak_label"]',   pi.peak_label);
        pi.metrics.forEach((m, i) => {
          set(`[data-i18n="method.p2.metric.${i}.val"]`, m.val);
          set(`[data-i18n="method.p2.metric.${i}.key"]`, m.key);
        });
      }
    });

    const pr = get(l, 'method.process');
    set('[data-i18n="method.process.eyebrow"]', pr.eyebrow);
    set('[data-i18n="method.process.h2"]',      pr.h2);
    pr.steps.forEach((s, i) => {
      set(`[data-i18n="method.step.${i}.title"]`, s.title);
      set(`[data-i18n="method.step.${i}.desc"]`,  s.desc);
    });

    const mc = get(l, 'method.cta');
    set('[data-i18n="method.cta.h2"]',   mc.h2);
    set('[data-i18n="method.cta.body"]', mc.body);
    set('[data-i18n="method.cta.btn1"]', mc.btn1);
    set('[data-i18n="method.cta.btn2"]', mc.btn2);
  }

  // ── CONTACTO ─────────────────────────────────────────────────
  if (page === 'contact') {
    const ch = get(l, 'contact.hero');
    set('[data-i18n="contact.hero.eyebrow"]', ch.eyebrow);
    set('[data-i18n="contact.hero.h1"]',      ch.h1);
    set('[data-i18n="contact.hero.body"]',    ch.body);

    const f = get(l, 'contact.form');
    set('[data-i18n="contact.form.negocio.label"]',       f.negocio.label);
    set('[data-i18n="contact.form.sector.label"]',        f.sector.label);
    set('[data-i18n="contact.form.volumen.label"]',       f.volumen.label);
    set('[data-i18n="contact.form.slot.label"]',          f.slot.label);
    set('[data-i18n="contact.form.mensaje.label"]',       f.mensaje.label);
    set('[data-i18n="contact.form.submit"]',              f.submit);
    set('[data-i18n="contact.form.note"]',                f.note);
    set('[data-i18n="contact.form.success.title"]',       f.success.title);
    set('[data-i18n="contact.form.success.desc"]',        f.success.desc);

    // Placeholders
    const pSet = (sel, val) => { const el = document.querySelector(sel); if (el) el.placeholder = val; };
    pSet('#negocio', f.negocio.placeholder);
    pSet('#volumen', f.volumen.placeholder);
    pSet('#mensaje', f.mensaje.placeholder);

    // Helper texts
    const volHelperEl = document.querySelector('[data-i18n="contact.form.volumen.helper"]');
    if (volHelperEl) volHelperEl.textContent = f.volumen.helper;
    const msgHelperEl = document.querySelector('[data-i18n="contact.form.mensaje.helper"]');
    if (msgHelperEl) msgHelperEl.textContent = f.mensaje.helper;

    // Select options
    const sectorSel = document.getElementById('sector');
    if (sectorSel) {
      sectorSel.options[0].text = f.sector.default;
      f.sector.opts.forEach((opt, i) => { if (sectorSel.options[i + 1]) sectorSel.options[i + 1].text = opt; });
    }
    const slotSel = document.getElementById('slot');
    if (slotSel) {
      slotSel.options[0].text = f.slot.default;
      f.slot.opts.forEach((opt, i) => { if (slotSel.options[i + 1]) slotSel.options[i + 1].text = opt; });
    }

    const sb = get(l, 'contact.sidebar');
    set('[data-i18n="contact.sidebar.wa_title"]',    sb.wa_title);
    set('[data-i18n="contact.sidebar.wa_desc"]',     sb.wa_desc);
    set('[data-i18n="contact.sidebar.wa_btn"]',      sb.wa_btn);
    set('[data-i18n="contact.sidebar.slots_title"]', sb.slots_title);
    sb.timing.forEach((t, i) => set(`[data-i18n="contact.sidebar.timing.${i}"]`, t));
  }

  // ── Actualizar selector visual ────────────────────────────────
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.classList.toggle('lang-option-active', btn.dataset.lang === l);
  });
  const cur = document.getElementById('lang-current');
  if (cur) cur.textContent = l.toUpperCase();

  // ── Guardar preferencia ───────────────────────────────────────
  localStorage.setItem('argos-lang', l);
  document.documentElement.lang = l;
}

/* ================================================================
   INICIALIZACIÓN
   ================================================================ */

// ── Selección de idioma (el botón/dropdown lo gestiona Layout.astro) ──
document.querySelectorAll('.lang-option').forEach(btn => {
  btn.addEventListener('click', () => {
    applyLang(btn.dataset.lang);
    // Cerrar el dropdown de escritorio si está abierto
    const dd = document.getElementById('lang-dropdown');
    const lb = document.getElementById('lang-btn');
    dd?.classList.remove('open');
    lb?.setAttribute('aria-expanded', 'false');
  });
});

// ── Detección de idioma inicial ──
(async () => {
  const lang = await resolveInitialLang();
  applyLang(lang);
})();
