// Selector de idioma. Traduce los textos del sitio; los títulos de webinars, grabaciones y cursos quedan en su idioma original.
// Para agregar un texto: una línea «español = inglés» en TEXTOS, tal como aparece en la página.
(function(){
const TEXTOS = `
Webinars = Webinars
Videoteca = Video library
Cursos gratuitos = Free courses
Congresos = Conferences
Ventilación mecánica: de cero a SDRA = Mechanical ventilation: from zero to ARDS
10 videos en orden, con una pregunta para cada paso. = 10 videos in order, with a question for each step. In Spanish.
Empezar la ruta = Start the path
Boletín = Newsletter
Boletín gratuito de CCW = Free CCW newsletter
Evidencia en cuidados intensivos y los webinars de la semana, en tu correo. = Critical care evidence and the week’s webinars, in your inbox. In Spanish.
Recibir el boletín = Get the newsletter
Guías 2026 de cuidados críticos — CCW Academy = 2026 critical care guidelines — CCW Academy
Guías 2026 de cuidados críticos = 2026 critical care guidelines
Guías y consensos publicados en 2026, elegidos por CCW Academy y ordenados por tema. Te decimos de qué trata cada uno, si se lee gratis y dónde está el original. = Guidelines and consensus statements published in 2026, selected by CCW Academy and sorted by topic. We tell you what each one covers, whether it is free to read and where to find the original.
30 guías, ordenadas por tema = 30 guidelines, sorted by topic
De qué trata cada una, si se lee gratis, dónde está el original y videos relacionados. = What each one covers, whether it is free to read, the original source and related videos.
Ver las guías → = See the guidelines →
Tema, sociedad o palabra = Topic, society or word
Texto completo gratis = Free full text
En la revista = At the journal
Contexto = Setting
Latinoamérica = Latin America
Recursos limitados = Low-resource settings
Congresos y cursos recomendados 2027 — CCW Academy = Recommended conferences and courses 2027 — CCW Academy
Congresos y cursos recomendados 2027 = Recommended conferences and courses 2027
Selección de CCW Academy: los congresos que más vale la pena seguir y cursos prácticos para el paciente crítico. = Selected by CCW Academy: the conferences most worth following and hands-on courses in critical care.
La mayoría son de pago y te inscribes en el sitio de cada organizador. = Most charge a fee, and you register on each organizer's site.
Nombre, ciudad u organizador = Name, city or organizer
Tipo = Type
Mes = Month
Recursos = Resources
Recursos para cuidados críticos — CCW Academy = Critical care resources — CCW Academy
Apps, simulación, podcasts y canales de YouTube seleccionados. = Selected apps, simulation tools, podcasts and YouTube channels.
Cada recurso se abre en su propio sitio. = Each resource opens on its own site.
Secciones de esta página = Sections on this page
Acerca de CCW Academy = About CCW Academy
Una iniciativa independiente que reúne webinars, cursos y grabaciones de cuidados críticos. = An independent initiative that brings together critical care webinars, courses and recordings.
Tu aporte ayuda a mantener la agenda al día. = Your contribution helps keep the agenda up to date.
Es voluntario. = It is voluntary.
Proponer un evento = Submit an event
Acerca de = About
Apoyar = Support
en el curso de simulación clínica con = on the clinical simulation course with
20% de descuento = 20% off
Ver beneficio = See offer
Cargando la semana... = Week loading...
Horarios de Lima, Perú (GMT-5) = Times shown in Lima, Perú (GMT-5)
sesiones hoy · = sessions today ·
de referencia · = reference ·
esta semana = this week
Descubre webinars y eventos de cuidados críticos de todo el mundo, seleccionados y en tu hora local. = Discover curated critical care webinars and educational events from around the world, shown in your local time.
Más sobre CCW → = Learn more about CCW →
Cargando eventos… = Loading events…
Solo hoy = Today only
Ver toda la semana = See the full week
Educación en cuidados críticos de todo el mundo, en un solo lugar = Critical care education from around the world, in one place
Webinars, grabaciones, cursos y congresos seleccionados para quienes atienden al paciente crítico. = Curated webinars, recordings, courses and conferences for those who care for critically ill patients.
Ver la agenda = See the schedule
Explorar la videoteca = Explore the video library
webinars en los próximos 7 días = webinars in the next 7 days
Agenda = Schedule
Qué mostrar = What to show
En vivo = Live now
Próximos = Upcoming
Próximos 7 días = Next 7 days
Semana completa = Full week
No hay sesiones en vivo en este momento = No live sessions right now
Únete a la comunidad CCW = Join the CCW community
Grupo de WhatsApp = WhatsApp group
Avisos de webinars y conversación con colegas. = Webinar alerts and conversation with colleagues.
Novedades y material para compartir. = News and material to share.
Terminó = Ended
Enlace del evento = Event link
No quedan webinars esta semana = No more webinars this week
La nueva agenda sale el domingo a las 20:00, hora de Lima. = The new schedule opens on Sunday at 20:00, Lima time.
Ver en mi hora local = See in my local time
Ver en hora de Lima = Show Lima time
Filtrar: = Filter:
Todos los idiomas = All languages
Todos los días = All days
Solo con certificado = Certified only
Actualizar = Refresh
Semanas anteriores = Weeks archive
CCW en cifras = CCW at a glance
Eventos en total (semana actual) = Total events (current week)
Eventos visibles = Visible events
Próximos eventos (semana actual) = Upcoming events (current week)
Eventos de la semana pasada = Events last week
Exportar la semana actual (.ics) = Export current week (.ics)
Importar en Google/Outlook = Import into Google/Outlook
Exportar semana (.ics) = Export week (.ics)
Exportar día (.ics) = Export day (.ics)
Hoy = Today
Mañana = Tomorrow
Ayer = Yesterday
En curso = Ongoing
Empieza pronto = Live soon
Con certificado = Certified
Unirme → = Join →
Compartir = Share
No se encontraron eventos = No events found
⚠️ No se pudieron cargar los eventos = ⚠️ Error loading events
Comprueba lo siguiente: = Please verify that:
Reintentar = Retry
Sobre CCW Academy — Critical Care Webinars = About CCW Academy — Critical Care Webinars
Gracias a todas las personas que colaboran con = Thank you to everyone who has been collaborating with
: comparten eventos, avisan de enlaces rotos y ayudan a mantener la agenda al día. = — sharing events, reporting broken links, and helping us keep the agenda accurate.
En la última semana, = In the past week,
cargando... = loading...
profesionales de la salud visitaron CCW para ver la agenda ( = healthcare professionals visited CCW to browse the agenda (
interacciones registradas) y = page interactions recorded), and
de ellos volvieron una segunda vez. = of them came back for a second visit.
La mayoría de las visitas de esta semana vino de: = Most of our visitors this week came from:
datos no disponibles = data unavailable
Este proyecto mantiene su compromiso con una = This project remains committed to
educación médica descentralizada, abierta y sin barreras = decentralized, open, and barrier-free medical education
, y ayuda a encontrar oportunidades de aprendizaje valiosas que podrían pasar inadvertidas. = , helping clinicians discover valuable learning opportunities that might otherwise go unnoticed.
Quiénes somos y qué es Critical Care Webinars = Who we are & What is Critical Care Webinars
es una iniciativa educativa independiente y abierta que organiza, reúne y comparte webinars y eventos académicos de calidad en = is an independent, open educational initiative designed to organize, centralize, and share high-quality webinars and academic events in
cuidados críticos, ECMO, simulación clínica, seguridad del paciente e inteligencia artificial en salud = critical care, ECMO, clinical simulation, patient safety, and artificial intelligence in healthcare
, además de áreas afines como = , as well as related fields such as
cardiología, nefrología, medicina de emergencias = cardiology, nephrology, emergency medicine
y otras áreas de la medicina clínica actual. = , and other areas of modern clinical medicine.
Detrás de CCW estoy yo, Jhan Saldaña = Behind CCW is me, Jhan Saldaña
, médico intensivista y educador, con gran interés en la educación médica abierta y en compartir conocimiento a nivel global. Este proyecto nació de una necesidad simple pero frecuente: = , a critical care physician and medical educator with a strong interest in open medical education and global knowledge sharing. This project was born from a simple but recurring need:
el contenido educativo valioso estaba disperso en muchas plataformas y se perdía con facilidad = valuable educational content was scattered across multiple platforms and often missed
CCW funciona como una = CCW functions as an
agenda académica viva y seleccionada = academic, living, and curated agenda
que reúne en un solo lugar las oportunidades de aprendizaje de instituciones y sociedades científicas de todo el mundo, con = that consolidates learning opportunities from institutions and scientific societies worldwide into a single platform, with
conversión automática a la hora de Lima, Perú (GMT-5) = automatic time-zone conversion to Lima, Peru (GMT-5)
Si esta página te ha sido útil, recuerda que puedes = If this page has been useful to you, remember that you can
apoyar el proyecto = support the project
y ayudar a que Critical Care Webinars siga creciendo. = and help Critical Care Webinars continue growing.
Recursos para intensivistas y simulacionistas = Resources for Intensivists & Simulationists
Apps esenciales para intensivistas = Essential Apps for Intensivists
Referencia de medicamentos, interacciones y guías. iOS/Android. = Drug reference, interactions, and guidelines. iOS/Android.
Descargar → = Download →
Calculadoras validadas: APACHE II, SOFA, GCS, dosis de vasopresores y más. = Validated calculators: APACHE II, SOFA, GCS, vasopressor dosing, etc.
Ir al sitio → = Visit site →
Referencia completa, noticias y apoyo a decisiones. = Comprehensive reference, news, and decision support.
Más información → = Learn more →
🩺 App de guías del ERC — Reto 2025 = 🩺 ERC Guidelines App — 2025 Challenge
Las guías del European Resuscitation Council convertidas en una herramienta práctica a pie de cama. El reto: llegar a miles de profesionales y ciudadanos antes de que termine 2025. = European Resuscitation Council guidelines turned into a practical bedside tool. The challenge: reach thousands of professionals and citizens before the end of 2025.
iOS (buscar) → = iOS (search) →
Android (buscar) → = Android (search) →
App de apoyo a pie de cama (acceso rápido para monitoreo y flujos de trabajo en cuidados críticos). = Bedside support app (quick access for monitoring/critical care workflows).
🧠 iTEM – App educativa de ROTEM = 🧠 iTEM – ROTEM Education App
App de aprendizaje y consulta para entender e interpretar ROTEM en la práctica clínica. Incluye módulos (EXTEM, INTEM, FIBTEM, HEPTEM), parámetros clave (CT, A5, MCF), reconocimiento rápido de patrones y herramientas de consulta para el celular. = Structured learning and reference app for understanding and interpreting ROTEM in routine clinical practice. Includes training modules (EXTEM, INTEM, FIBTEM, HEPTEM), key parameters (CT, A5, MCF), fast clinical pattern recognition, and mobile-optimised quick reference tools.
Descargar app → = Download app →
App de monitoreo clínico que ayuda a interpretar datos hemodinámicos avanzados. Útil para intensivistas y residentes que trabajan con monitoreo cardiovascular complejo. = Clinical monitoring app designed to support interpretation of advanced hemodynamic data. Useful for critical care clinicians and trainees working with complex cardiovascular monitoring.
App de apoyo clínico sobre coagulación y manejo del sangrado. Guía práctica para el sangrado perioperatorio y crítico. = Clinical support app focused on coagulation and bleeding management. Designed as a practical guide for clinicians dealing with perioperative and critical bleeding scenarios.
Guías rápidas y apoyo a decisiones a pie de cama en cuidados críticos. = Quick guides and bedside decision support for critical care.
Recursos, eventos y comunidad de simulación médica en Latinoamérica. = Resources, events, and community for medical simulation in LATAM.
Guía de ECMO a pie de cama, de ELSO. = ECMO bedside guidance by ELSO.
Calcula el acoplamiento ventrículo-arterial y parámetros hemodinámicos para cuidados críticos. = Calculate ventricular-arterial coupling and hemodynamic parameters for critical care applications.
Simulación: curso, libro y apps = Simulation: Course, Book & Apps
DESTACADO = FEATURED
Enfocado en: = Focus:
docencia y aprendizaje basado en simulación = teaching and simulation-based learning
Dirigido a: = For:
profesionales de salud y educadores = healthcare professionals and educators
Modalidad: = Format:
en línea = online
Diseñado por: = Designed by:
Ver curso → = View course →
📘 Ferrero, F. – El Universo Educativo es una Simulación (libro) = 📘 Ferrero, F. – El Universo Educativo es una Simulación (Book)
Obra de referencia del Dr. Federico Ferrero: lectura esencial sobre pedagogía de la simulación, debriefing y seguridad del paciente. = A reference work by Dr. Federico Ferrero — essential reading on simulation pedagogy, debriefing, and patient safety frameworks.
Abrir libro (Google Drive) → = Open book (Google Drive) →
Control inalámbrico de simuladores Laerdal para escenarios de alta fidelidad. = Wireless control for Laerdal simulators to run high-fidelity scenarios.
🎭 VICSIM (Australia) – Repositorio de escenarios de simulación = 🎭 VICSIM (Australia) – Simulation Scenarios Repository
Repositorio educativo de escenarios de simulación y materiales docentes (no es un curso, pero es muy útil). = Educational repository of simulation scenarios and teaching materials (not a structured course, but very useful).
Ver escenarios → = Browse scenarios →
Simulador interactivo de reanimación para practicar emergencias. = Interactive resuscitation simulator for emergency practice.
Probar → = Try it →
Simulador de guardia nocturna para internos y residentes: prioriza llamadas de sala y decide cuándo pedir ayuda. En inglés. Un caso gratis sin registro; el resto, con suscripción. Revisión clínica independiente pendiente. = Night on-call simulator for interns and residents: prioritize ward calls and decide when to ask for help. In English. One free case without signing up; the rest requires a subscription. Independent clinical review pending.
Visitar → = Visit →
App de Hamilton Medical para aprender ventilación mecánica, manejo del ventilador y modos. = Hamilton Medical's mechanical ventilation training app for learning ventilator management and modes.
Entrenamiento en desfibrilación y uso del DEA con escenarios guiados. = Training in defibrillation and AED use with guided scenarios.
Control remoto de escenarios y monitor para entrenar equipos. = Remote control of scenarios and monitor for team training.
Simulación del manejo de la vía aérea con casos progresivos y retroalimentación. = Airway management simulation with progressive cases and feedback.
Podcasts recomendados = Recommended Podcasts
Voces de todo el mundo sobre cuidados críticos, ECMO, cardiología, simulación y seguridad del paciente. Cada podcast aporta una mirada propia sobre innovación, liderazgo y experiencia clínica. = Explore global voices in critical care, ECMO, cardiology, simulation, and patient safety. Each podcast offers a unique perspective on innovation, leadership, and frontline experience.
Podcast oficial de la Society of Critical Care Medicine. Entrevistas con líderes en cuidados críticos y lo más destacado de la investigación. = Official Society of Critical Care Medicine podcast. Interviews with leaders in critical care and research highlights.
Escuchar → = Listen →
Inteligencia artificial en medicina y sus aplicaciones clínicas, del New England Journal of Medicine. = Insights into artificial intelligence in medicine and clinical applications by the New England Journal of Medicine.
Medicina de emergencias y reanimación, con médicos del Reino Unido. Basado en evidencia, ameno y práctico. = Emergency medicine and resuscitation discussions by UK clinicians. Evidence-based, engaging, and practical.
Episodios en español con novedades de cuidados críticos, perspectivas regionales y expertos latinoamericanos. = Episodes in Spanish featuring critical care updates, regional perspectives, and Latin American experts.
Podcast en español sobre simulación, seguridad del paciente y debriefing, con líderes en educación por simulación. = Podcast on simulation, patient safety, and debriefing in Spanish. Hosted by leaders in simulation education.
Podcast de la Heart Failure Society of America, con cardiólogos destacados y lo último en tratamientos e investigación. = Heart Failure Society of America's podcast with leading cardiologists on latest therapies and research.
Resúmenes semanales en audio de los últimos artículos del NEJM, ideales para escuchar en camino. = Weekly evidence-based audio summaries of the latest NEJM articles, ideal for clinicians on the move.
Revisión diaria de literatura de cuidados críticos y emergencias: breve, basada en evidencia y actual. = Daily critical care and emergency medicine literature review — concise, evidence-driven, and current.
Entrevistas clínicas y temas prácticos para enfermería, médicos y otros profesionales de cuidados críticos. = Clinical interviews and practical discussions for nurses, physicians, and allied professionals in critical care.
Podcast australiano que combina humor y discusiones de alto nivel sobre UCI y transporte de pacientes críticos. = Australian critical care podcast mixing humor and high-level discussions of ICU and retrieval medicine.
Innovación educativa, simulación y seguridad del paciente, desde Northwestern University. = Exploring educational innovation, simulation, and patient safety from Northwestern University.
Conversaciones sobre liderazgo, trabajo en equipo y simulación con docentes de Harvard Medical School. = Conversations on leadership, teamwork, and simulation with faculty from Harvard Medical School.
El podcast pionero sobre ECMO, reanimación y ECPR, entre la medicina de emergencias y el cuidado cardíaco. = The original podcast on ECMO, resuscitation, and ECPR — bridging emergency medicine and cardiac care.
Canales de YouTube recomendados = Recommended YouTube Channels
Educación completa en cuidados críticos: ventilación mecánica, hemodinamia y protocolos de UCI. Excelente para intensivistas y residentes. = Comprehensive critical care education covering mechanical ventilation, hemodynamics, and ICU protocols. Excellent resource for intensivists and residents.
Ver canal → = Visit Channel →
Simulación médica y recursos de educación en salud para profesionales y docentes. = Medical simulation and healthcare education resources for professionals and educators.
Iniciativa mundial sobre concientización, prevención y manejo de la sepsis. = Global initiative focused on sepsis awareness, prevention, and management education.
Principal sociedad argentina de medicina crítica, con contenido educativo en español. = Leading Argentine society for critical care medicine with educational content in Spanish.
Cuidado cardiovascular y cardiología crítica, del Instituto Cardiovascular de Buenos Aires. = Cardiovascular care and cardiac critical care from Instituto Cardiovascular de Buenos Aires.
Instituto nacional de enfermedades respiratorias de México: cuidados críticos pulmonares y medicina respiratoria. = Mexico's national respiratory diseases institute - pulmonary critical care and respiratory medicine.
Red de cuidados críticos que comparte conocimiento y buenas prácticas entre instituciones. = Critical care network sharing knowledge and best practices across institutions.
Red latinoamericana de educación en cuidados intensivos pediátricos y neonatales. = Latin American network for pediatric and neonatal intensive care education.
Capítulo europeo de ELSO: educación, investigación y guías clínicas de ECMO. = European chapter of ELSO - ECMO education, research, and clinical guidelines.
Grupo hospitalario de varias especialidades que comparte educación médica y experiencia clínica. = Multi-specialty hospital group sharing medical education and patient care insights.
International Critical Care Nursing Network: educación y colaboración mundial en enfermería. = International Critical Care Nursing Network - global nursing education and collaboration.
Sociedad brasileña de circulación extracorpórea: educación en perfusión y ECMO. = Brazilian society for extracorporeal circulation - perfusion and ECMO education.
Educación en perfusión cardiovascular y soporte vital extracorpóreo. = Cardiovascular perfusion education and extracorporeal life support resources.
Sociedad peruana de cardiología, con charlas, conferencias y novedades en medicina cardiovascular. = Peruvian cardiology society with lectures, conferences, and cardiovascular medicine updates.
Cuidados críticos desde la India, con manejo práctico en UCI y educación para jóvenes intensivistas. = Indian critical care perspective with practical ICU management and education for young intensivists.
Centro cardiovascular de renombre mundial que comparte investigación de vanguardia y educación cardíaca. = World-renowned cardiovascular center sharing cutting-edge research and cardiac care education.
Videos quirúrgicos, técnicas y educación para profesionales de cirugía cardiotorácica. = Surgical videos, techniques, and education for cardiothoracic surgery professionals.
Educación en cuidados críticos y emergencias, con perlas clínicas y discusión de casos. = Critical care and emergency medicine education with clinical pearls and case discussions.
Plataforma mundial de educación en cuidados críticos, con conferencias, webinars y clases de expertos. = Global critical care education platform with conferences, webinars, and expert lectures.
Apoya a CCW Academy = Support CCW Academy
Las suscripciones todavía no están abiertas. Avisaremos en la comunidad de WhatsApp. = Subscriptions are not open yet. We will announce them in the WhatsApp community.
Unirme a la comunidad = Join the community
es una iniciativa educativa colaborativa que selecciona webinars, cursos y podcasts de todo el mundo sobre cuidados intensivos, simulación e innovación médica. Nos comprometemos a mantener este recurso abierto, gratuito y siempre actualizado para toda la comunidad de salud. = is a collaborative educational initiative that curates global webinars, courses, and podcasts in intensive care, simulation, and medical innovation. We are committed to keeping this resource open, free, and continuously updated for the entire healthcare community.
No hay cursos de la muestra con esos filtros. = No sample courses match those filters.
Formas de apoyar = Support options
📋 Copiar = 📋 Copy
Internacional = International
Datos para transferencia bancaria (USD) a pedido. = Bank transfer (USD) details available on request.
Tu apoyo ayuda a sostener y ampliar la educación médica abierta para profesionales de todo el mundo = Your support helps sustain and expand open-access medical education for clinicians worldwide
Educación en cuidados críticos, seleccionada de todo el mundo. = Curated global critical care education.
CCW Academy es una iniciativa educativa independiente creada para organizar y compartir oportunidades académicas de calidad en cuidados críticos y áreas afines. = CCW Academy is an independent educational initiative created to organize and share high-quality academic opportunities in critical care and related fields.
Nueva alianza académica = New academic partnership
Un beneficio exclusivo para nuestra comunidad = An exclusive benefit for our community
CCW y Simulamos se unen para ofrecerte = CCW and Simulamos have joined to offer you
en el curso = on the course
, del = , by
. Formación virtual y autoadministrada. = . Online and self-paced.
Descuento exclusivo = Exclusive discount
Código promocional = Promo code
Copiar código = Copy code
Código: CCW20 = Code: CCW20
✅ Copiado = ✅ Copied
⚠️ No se pudo copiar = ⚠️ Copy failed
¡Copiado! = Copied!
Conocer el curso en Simulamos ↗ = See the course at Simulamos ↗
Beneficio aplicable exclusivamente al curso indicado. Sujeto a las condiciones de Simulamos. Confirma en la compra si el código es acumulable con otras ofertas. = This benefit applies only to the course shown and is subject to Simulamos' terms. At checkout, confirm whether the code can be combined with other offers.
Alianza CCW y Simulamos = CCW and Simulamos partnership
Cerrar promoción = Close promotion
Ocultar anuncio = Hide announcement
Idioma = Language
Principal = Main
Buscar por tema, organizador o especialidad… = Search by topic, organizer, or specialty…
Videoteca de cuidados críticos = Critical care video library
Videoteca de cuidados críticos — CCW Academy = Critical care video library — CCW Academy
Cursos gratuitos de cuidados críticos — CCW Academy = Free critical care courses — CCW Academy
Webinars, congresos y podcasts que ya pasaron y todavía puedes ver. Cada grabación se abre en el sitio donde la publicó su organizador. = Past webinars, conferences and podcasts you can still watch. Each recording opens on the site where its organizer published it.
Buscar = Search
Tema, ponente o sociedad = Topic, speaker or society
Tema = Topic
Organizador = Organizer
Formato = Format
Acceso = Access
Certificado = Certificate
Todos los temas = All topics
Todos = All
Quitar filtros = Clear filters
Ver más grabaciones = Show more recordings
Charlas y webinars = Talks and webinars
Acceso libre = Open access
Requiere registro = Registration required
Ver grabación = Watch recording
Ir al organizador = Go to organizer
No hay grabaciones con esos filtros. Prueba con otra palabra o quita algún filtro. = No recordings match those filters. Try another word or remove a filter.
No se pudo cargar la lista. Recarga la página. = The list could not be loaded. Reload the page.
CCW Academy no aloja estos videos: los derechos son de cada sociedad y ponente. En las grabaciones antiguas, confirma las recomendaciones con las guías vigentes. = CCW Academy does not host these videos: rights belong to each society and speaker. For older recordings, check recommendations against current guidelines.
“Requiere registro” significa que el organizador pide crear una cuenta o iniciar sesión, y puede limitar el acceso a sus miembros. = “Registration required” means the organizer asks you to create an account or sign in, and may limit access to its members.
Enlaces revisados el = Links checked on
Ver los próximos webinars = See upcoming webinars
Solo para suscriptores = Subscribers only
Cursos en línea de cuidados intensivos, cardiología, educación médica y otras áreas. Te inscribes en el sitio de cada organizador. = Online courses in intensive care, cardiology, medical education and other areas. You enrol on each organizer's site.
Título u organizador = Title or organizer
Ir al curso = Go to course
Certificado incluido = Certificate included
Certificado de pago = Paid certificate
No da certificado = No certificate
No indica certificado = Certificate not stated
Duración no indicada = Duration not stated
No hay cursos con esos filtros. = No courses match those filters.
CCW Academy no dicta estos cursos ni emite sus certificados. Confirma las condiciones al inscribirte: pueden cambiar. = CCW Academy does not teach these courses or issue their certificates. Check the terms when you enrol: they may change.
Inglés = English
Español = Spanish
Portugués = Portuguese = Português
Francés = French = Français
Alemán = German = Deutsch
Italiano = Italian
Polaco = Polish = Polski
Indonesio = Indonesian = Bahasa Indonesia
Catalán = Catalan = Català
Turco = Turkish = Türkçe
Árabe = Arabic
Altitud = High altitude
Anestesia y dolor = Anesthesia and pain
Cardiología = Cardiology
Cardiología crítica y ECMO = Critical cardiology and ECMO
Donación y trasplante = Donation and transplantation
Enfermería = Nursing
Hematología y transfusión = Hematology and transfusion
Infectología y sepsis = Infectious diseases and sepsis
Inteligencia artificial = Artificial intelligence
Investigación científica = Scientific research
Medicina general y salud pública = General medicine and public health
Medicina intensiva general = General intensive care
Medicina intensiva pediátrica = Pediatric intensive care
Metabólica y nutricional = Metabolism and nutrition
Nefrología crítica = Critical care nephrology
Neumología = Pulmonology
Neurocrítica = Neurocritical care
Obstetricia crítica = Critical care obstetrics
Oncología crítica = Critical care oncology
Reanimación y emergencias = Resuscitation and emergencies
Shock y hemodinamia = Shock and hemodynamics
Simulación y educación = Simulation and education
Soporte respiratorio y ventilación = Respiratory support and ventilation
Trastornos tóxicos y metabólicos = Toxic and metabolic disorders
Ultrasonido = Ultrasound
Ética, humanización y calidad = Ethics, humanization and quality
Cuidados críticos = Critical care
Educación médica y simulación = Medical education and simulation
Investigación, ética y otras áreas = Research, ethics and other areas
Neurocríticos = Neurocritical
Riñón = Kidney
Sepsis e infecciones = Sepsis and infections
Trauma, quemados y anestesia = Trauma, burns and anesthesia
Ventilación y vía aérea = Ventilation and airway
0,5 créditos CME = 0.5 CME credits
1 crédito CME = 1 CME credit
25 créditos = 25 credits
3 semanas, 4 h por semana = 3 weeks, 4 h per week
45 a 60 min = 45 to 60 min
Sesiones de 1 h = 1 h sessions
Autoaprendizaje, sin plazos. = Self-paced, no deadlines.
La ficha no menciona certificado. = The course page does not mention a certificate.
Incluye el manejo de casos graves. = Includes management of severe cases.
Orientado a atención primaria. = Aimed at primary care.
Varios módulos; abierta a todos con registro. = Several modules; open to everyone with registration.
Es de un fabricante. = Provided by a manufacturer.
El certificado pide crear cuenta. = The certificate requires an account.
Disponible hasta el 15 de junio de 2027. = Available until June 15, 2027.
Disponible hasta diciembre de 2027. = Available until December 2027.
Vigente hasta 2028. = Valid until 2028.
Buscar el título en el catálogo. = Search for the title in the catalogue.
Elegir la versión «Live», que figura gratis; la «OnDemand» puede costar hasta 65 USD. = Choose the “Live” version, listed as free; “OnDemand” can cost up to US$ 65.
Este curso vence el 7 de enero de 2027. = This course expires on January 7, 2027.
En la misma página hay otros dos gratuitos, hasta abril de 2027 y septiembre de 2028. = The same page has two more free ones, until April 2027 and September 2028.
Figura gratis en el catálogo de SCCM. = Listed as free in the SCCM catalogue.
Pensado para enfermería; créditos CE de enfermería. = Designed for nurses; nursing CE credits.
Catálogo que va cambiando. = The catalogue changes over time.
Constancia con nota mínima de 9. = Certificate with a minimum grade of 9.
La página indica precio £0.00. = The page shows a price of £0.00.
Hay que crear una cuenta gratuita. = You need to create a free account.
Gratis con registro; solo para profesionales de la salud. = Free with registration; healthcare professionals only.
A tu ritmo, con registro. = Self-paced, with registration.
La OMS indica que también existe en español. = WHO states it is also available in Spanish.
Permite acceder después al taller práctico presencial de 2 días. = Gives access to the 2-day in-person workshop afterwards.
Certificado con registro; también se puede hacer sin registro y sin certificado. = Certificate with registration; you can also take it without registration or certificate.
Recomendado en CCW Academy. = Recommended at CCW Academy.
Créditos de Stanford CME. = Stanford CME credits.
La plataforma se está integrando en SURGhub. = The platform is being merged into SURGhub.
Plataforma con registro; los cursos se ven al entrar. = Registration required; courses are visible after signing in.
Autogestivo. = Self-paced.
La plataforma está abierta con registro y no muestra precio. = The platform is open with registration and shows no price.
Webinars con expertos de BMJ. = Webinars with BMJ experts.
Para docentes, tutores y técnicos de simulación. = For simulation teachers, tutors and technicians.
Con enfoque en salud materna y perinatal. = Focused on maternal and perinatal health.
Siete materiales de autoformación sobre tutoría, evaluación y diseño de cursos virtuales. = Seven self-study materials on tutoring, assessment and online course design.
Da una constancia de participación, sin créditos académicos. = Gives a certificate of participation, without academic credits.
Para mejorar la publicación de artículos. = To improve article publishing.
Todo el contenido es gratis; Coursera indica que no da certificado. = All content is free; Coursera states there is no certificate.
El acceso gratis depende de la opción que muestre Coursera al inscribirse. = Free access depends on the option Coursera shows when you enrol.
Requiere cuenta gratuita. = Requires a free account.
Certificado al aprobar con 75 % o más. = Certificate with a score of 75% or higher.
El enlace lleva a la portada. = The link goes to the home page.
La propia ELSO indica que no da certificado. = ELSO states that it gives no certificate.
Grabaciones de sesiones clínicas. = Recordings of clinical sessions.
Acceso gratis con registro, según el catálogo. = Free access with registration, according to the catalogue.
Versiones para equipo multidisciplinario, clínicos y pediatría. = Versions for multidisciplinary teams, clinicians and pediatrics.
Hasta el 22 de enero de 2027. = Until January 22, 2027.
Simposio. = Symposium.
Hasta el 17 de enero de 2027. = Until January 17, 2027.
Hasta el 27 de enero de 2027. = Until January 27, 2027.
Hasta el 3 de mayo de 2027. = Until May 3, 2027.
Certificado opcional: 80 000 COP. = Optional certificate: 80,000 COP.
La opción gratuita tiene límites y no incluye certificado; comprar el curso cuesta 54 USD. = The free option has limits and includes no certificate; buying the course costs US$ 54.
`;
const MES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
const MONTH = 'January February March April May June July August September October November December'.split(' ');
const DIA = {Sunday:'Domingo', Monday:'Lunes', Tuesday:'Martes', Wednesday:'Miércoles', Thursday:'Jueves', Friday:'Viernes', Saturday:'Sábado'};
const mes = m => MES[MONTH.findIndex(x => x.startsWith(m))];
// Textos con números o nombres: [patrón, español, inglés]
const R = [
  [/^Week (\w+) (\d+) – (\d+), (\d+)$/, (m,a,b,c,y) => `Semana del ${b} al ${c} de ${mes(a)} de ${y}`],
  [/^Week (\w+) (\d+) – (\w+) (\d+), (\d+)$/, (m,a,b,c,d,y) => `Semana del ${b} de ${mes(a)} al ${d} de ${mes(c)} de ${y}`],
  [/^(\w+day), (\w{3}) (\d+)$/, (m,a,b,c) => `${DIA[a]} ${c} de ${mes(b)}`],
  [/^total (\d+) events$/, (m,n) => `${n} eventos en total`],
  [/^In (\d+) days$/, (m,n) => `En ${n} días`],
  [/^Times shown in your local time \((.+)\)$/, (m,z) => `Horarios en tu hora local (${z})`],
  [/^([\d,]+) grabaciones$/, null, (m,n) => `${n} recordings`], [/^1 grabación$/, null, () => '1 recording'],
  [/^([\d,]+) cursos$/, null, (m,n) => `${n} courses`], [/^1 curso$/, null, () => '1 course'],
  [/^([\d,]+) grabaciones de (.+)$/, null, (m,n,t) => `${n} recordings on ${T(t)}`],
  [/^([\d,]+) grabaciones en la colección completa$/, null, (m,n) => `${n} recordings in the full collection`],
  [/^(\d+) cursos de (.+)$/, null, (m,n,t) => `${n} courses on ${T(t)}`],
  [/^Más de (\d+) cursos gratuitos, más de (\d+) con certificado incluido$/, null, (m,n,c) => `More than ${n} free courses, more than ${c} with a certificate included`],
  [/^Esta es una muestra abierta de (\d+); la colección completa tiene ([\d,]+) y es para suscriptores\.$/, null, (m,a,b) => `This is an open sample of ${a}; the full collection has ${b} and is for subscribers.`],
  [/^Esta es una muestra abierta de (\d+); la lista completa tiene más de (\d+) y es para suscriptores\.$/, null, (m,a,b) => `This is an open sample of ${a}; the full list has more than ${b} and is for subscribers.`],
  [/^Aquí ves una muestra abierta de (\d+)\. Los filtros y el buscador trabajan solo sobre esa muestra\.$/, null, (m,a) => `Here you see an open sample of ${a}. Filters and search only work on that sample.`],
  [/^Aquí ves una muestra abierta de (\d+)\. La suscripción es por la lista reunida y revisada: cada curso sigue siendo gratuito con su organizador\.$/, null, (m,a) => `Here you see an open sample of ${a}. The subscription is for the reviewed list: each course is still free with its organizer.`],
  [/^Publicado el (.+)$/, null, (m,d) => `Published ${d}`],
  [/^Página de (.+)$/, null, (m,o) => `${o} page`],
  [/^(\d+) módulos$/, null, (m,n) => `${n} modules`],
  [/^(Ver grabación|Ir al organizador|Ir al curso|Página de .+?): (.+) \(se abre en otra pestaña\)$/, null, (m,a,t) => `${T(a)}: ${t} (opens in a new tab)`],
  [/^(.+) (\(\d+\))$/, (m,a,n) => `${T(a)} ${n}`, (m,a,n) => `${T(a)} ${n}`]
];
const K = 'ccw_idioma', pide = new URLSearchParams(location.search).get('lang');
let I = null; try { I = localStorage.getItem(K); } catch(e) {}
if (/^(es|en)$/.test(pide)) { I = pide; try { localStorage.setItem(K, I); } catch(e) {} }
if (!/^(es|en)$/.test(I)) I = /^es/i.test(navigator.language || '') ? 'es' : 'en';
const es = I === 'es', dic = new Map();
TEXTOS.trim().split('\n').forEach(l => { const p = l.split(' = '), v = es ? p[0] : p[1]; p.forEach(x => { if (!dic.has(x)) dic.set(x, v); }); });
function T(s){
  if (dic.has(s)) return dic.get(s);
  if (s.includes(' · ') && !s.endsWith('pestaña)')) return s.split(' · ').map(x => T(x)).join(' · ');
  for (const [r, a, b] of R) { const f = es ? a : b; if (r.test(s)) return f ? s.replace(r, f) : s; }
  const f = s.split(/(?<=\.)\s+/);
  return f.length > 1 && f.every(x => dic.has(x)) ? f.map(x => dic.get(x)).join(' ') : s;
}
const SALTA = '.event-organizer,.category-tag,.video h2,.lock li:not(small),script,style,[data-original]';
function texto(n){
  const p = n.parentElement, v = n.nodeValue;
  if (!p || !/\p{L}/u.test(v) || p.classList.contains('event-title') || p.matches(SALTA)) return;
  const s = v.replace(/\s+/g, ' ').trim(), punto = s.startsWith('· ') ? '· ' : '', t = punto + T(s.slice(punto.length));
  // Espacio inicial: el que pide la traducción, no el del texto original
  const antes = /^[,.;:)]/.test(t) ? '' : /^\s/.test(v) || (n.previousSibling && /^[,.;:]/.test(s)) ? ' ' : '';
  if (t !== s) n.nodeValue = antes + t + (/\s$/.test(v) ? ' ' : '');
}
const ATR = ['placeholder', 'aria-label', 'title', 'alt'];
function atributos(e){ ATR.forEach(a => { const v = e.getAttribute(a); if (v) { const t = T(v); if (t !== v) e.setAttribute(a, t); } }); }
function todo(r){
  if (r.nodeType === 3) return texto(r);
  if (r.nodeType !== 1) return;
  atributos(r); r.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(atributos);
  const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), l = []; while (w.nextNode()) l.push(w.currentNode); l.forEach(texto);
}
document.documentElement.lang = I;
new MutationObserver(ms => ms.forEach(m => m.type === 'childList' ? m.addedNodes.forEach(todo) : m.type === 'attributes' ? atributos(m.target) : texto(m.target)))
  .observe(document.documentElement, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:ATR});

const BANDERA = {
  es:'<path fill="#c60b1e" d="M0 0h24v16H0z"/><path fill="#ffc400" d="M0 4h24v8H0z"/>',
  en:'<path fill="#fff" d="M0 0h24v16H0z"/><path stroke="#b22234" stroke-width="1.6" d="M0 .8h24M0 4h24M0 7.2h24M0 10.4h24M0 13.6h24"/><path fill="#3c3b6e" d="M0 0h11v8.8H0z"/><path stroke="#fff" stroke-width="1" stroke-dasharray="1 1.6" d="M1.4 2h9M1.4 4.4h9M1.4 6.8h9"/>'
};
function elegir(l){
  try { localStorage.setItem(K, l); } catch(e) {}
  const u = new URL(location.href); u.searchParams.delete('lang');
  if (typeof gtag === 'function') gtag('event', 'idioma', {idioma:l});
  let ok = false; try { ok = localStorage.getItem(K) === l; } catch(e) {}
  if (!ok) u.searchParams.set('lang', l);
  if (u.href === location.href) location.reload(); else { history.replaceState(null, '', u); location.reload(); }
}
function selector(){
  const nav = document.querySelector('.nav-links'); if (!nav) return;
  const st = document.createElement('style');
  st.textContent = '.idiomas{display:flex;gap:6px}.idiomas button{display:flex;align-items:center;gap:6px;min-height:32px;padding:4px 9px;border:1px solid var(--line);border-radius:6px;background:none;color:var(--ink-dim);font:inherit;font-weight:700;cursor:pointer}.idiomas button[aria-pressed=true]{border-color:var(--accent);color:var(--ink)}.idiomas svg{width:21px;height:14px;border-radius:2px;flex:none}.nav-links{align-items:center}@media(max-width:640px){.idiomas button{min-height:40px;padding:4px 12px}}';
  document.head.append(st);
  const li = document.createElement('li'); li.className = 'idiomas'; li.setAttribute('role', 'group'); li.setAttribute('aria-label', es ? 'Idioma del sitio' : 'Site language');
  [['es','Español'],['en','English']].forEach(([l, n]) => {
    const b = document.createElement('button'); b.type = 'button'; b.lang = l; b.setAttribute('aria-pressed', l === I); b.setAttribute('data-original', '');
    b.innerHTML = `<svg viewBox="0 0 24 16" aria-hidden="true">${BANDERA[l]}</svg><span data-original>${l.toUpperCase()}</span><span data-original style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">${n}</span>`;
    b.addEventListener('click', () => { if (l !== I) elegir(l); }); li.append(b);
  });
  nav.append(li);
}
document.addEventListener('DOMContentLoaded', () => { todo(document.documentElement); selector(); });
window.IDIOMA = I; window.T = T;
})();
