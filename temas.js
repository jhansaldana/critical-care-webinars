// Etiquetas de tema de la agenda: español = inglés = otras formas que se unen a la misma etiqueta.
// Las que no estén aquí salen tal como vienen en la hoja. No importan mayúsculas ni tildes.
(function(){
const LISTA = `
Cuidados críticos = Critical care = Cuidados intensivos = Cuidado intensivo = Medicina crítica = Medicina intensiva = Intensive Care = UCI = ICU = Terapia intensiva
Cuidados críticos pediátricos = Pediatric critical care = Pediatría crítica = Paediatric Critical Care = Cuidados intensivos pediátricos
Cuidados intensivos neonatales = Neonatal intensive care
Cuidados críticos quirúrgicos = Surgical critical care
Cuidado neurocrítico = Neurocritical care = Neurocrítico = Cuidados Neurocríticos
Manejo en UCI = ICU management
Educación médica = Medical education = Éducation médicale = Formation médicale = Clinical education = Educación
Educación en ciencias de la salud = Healthcare education
Educación interprofesional = Interprofessional education = Interprofessional Learning
Educación en enfermería = Nursing education
Educación en cardiología = Cardiology education
Educación en neurocirugía = Neurosurgical education
Educación para la salud = Health education = Educación en salud
Educación del paciente = Patient education
Formación profesional = Professional training
Formación de intensivistas = Intensivist training = Formação de intensivistas
Formación docente = Faculty development
Pedagogía = Pedagogy = Pédagogie
Mitos educativos = Education myths = Mythes éducatifs
Profesión médica = Medical profession = Profession médicale
Residencia médica = Medical residency
Residencias quirúrgicas = Surgical residency
Bienestar del residente = Resident wellbeing
Desarrollo profesional = Professional development
Planificación de carrera = Career planning
Preparación de exámenes = Exam preparation = Preparación de examen
Examen EDIC = EDIC exam
ECOE = OSCE
Evaluación de competencias = Competency assessment
Evaluación de competencias en procedimientos = Procedural competency assessment
Fellowship en neumología y cuidados críticos = Pulmonary and critical care fellowship
Insuficiencia cardíaca = Heart failure
Tratamiento médico de la insuficiencia cardíaca = Guideline-directed medical therapy = GDMT
Falla ventricular derecha = Right ventricular failure
Soporte circulatorio mecánico = Mechanical circulatory support = MCS
Asistencia ventricular = Ventricular assist devices = LVAD
Trasplante = Transplantation = Transplant
Trasplante cardíaco = Heart transplantation
Trasplante pulmonar = Lung transplantation
Trasplante renal = Kidney transplantation
Trasplante hepático = Liver transplantation
Trasplante hematopoyético = Hematopoietic transplantation
Xenotrasplante = Xenotransplantation
Inmunología del trasplante = Transplant immunology
Donación de órganos = Organ donation
Donación y trasplantes = Organ donation and transplantation
Donación en asistolia = Donation after circulatory death
Selección de donantes = Donor selection
Coordinación de trasplantes = Transplant coordination
Cardiología = Cardiology = Cardiovascular medicine = Atención cardiovascular
Cardiología clínica = Clinical cardiology
Cardiología crítica = Critical care cardiology
Cardiología avanzada = Advanced cardiology
Cardiología pediátrica = Pediatric cardiology
Cardiología neonatal = Neonatal cardiology
Cardiología preventiva = Preventive cardiology
Cardiología intervencionista = Interventional cardiology
Cardiología intervencionista estructural = Structural interventional cardiology
Cardio-oncología = Cardio-oncology
Cardiotoxicidad = Cardiotoxicity
Prevención cardiovascular = Cardiovascular prevention = Prevenção cardiovascular
Riesgo cardiovascular = Cardiovascular risk
Riesgo cardiometabólico = Cardiometabolic risk
Enfermedad cardiovascular = Cardiovascular disease
Enfermedad cardiovascular adquirida = Acquired cardiovascular disease
Complicaciones cardiovasculares = Cardiovascular complications
Emergencias cardiovasculares = Cardiovascular emergencies
Rehabilitación cardíaca = Cardiac rehabilitation
Cardiopatías congénitas = Congenital heart disease
Cardiopatía isquémica = Ischemic heart disease
Infarto con elevación del ST = STEMI
Infarto = Myocardial infarction
Intervención coronaria percutánea = Percutaneous coronary intervention = PCI
Bifurcaciones coronarias = Coronary bifurcations = Bifurcaciones
Shock cardiogénico = Cardiogenic shock
Shock obstructivo = Obstructive shock
Síndrome cardiorrenal = Cardiorenal syndrome
Miocardiopatía hipertrófica = Hypertrophic cardiomyopathy
Miocarditis = Myocarditis
Valvulopatías = Valvular heart disease
Insuficiencia mitral = Mitral regurgitation
Válvula tricúspide = Tricuspid valve
Endocarditis infecciosa = Infective endocarditis
Fiebre reumática = Rheumatic fever
Enfermedad de Kawasaki = Kawasaki disease
Enfermedad de Fabry = Fabry disease
Fontan = Fontan
Arritmias = Arrhythmias
Electrofisiología = Electrophysiology
Electrocardiografía = Electrocardiography = ECG
Fibrilación auricular = Atrial fibrillation
Ablación = Ablation
Ablación por campo pulsado = Pulsed field ablation
Cierre de la orejuela izquierda = Left atrial appendage occlusion
Marcapasos = Pacemakers
Desfibrilador implantable = Implantable defibrillators = ICD
Dispositivos cardíacos = Cardiac devices
Extracción de electrodos = Lead extraction
Función diastólica = Diastolic function
Hemodinámica = Hemodynamics = Hemodinamia
Fluidoterapia = Fluid therapy = Manejo de líquidos = Fluid Management
Sobrecarga de líquidos = Fluid overload
Balance hídrico = Fluid balance
Diuréticos = Diuretics
Lactato = Lactate
Hipertensión arterial = Hypertension = Hipertensión
Hipertensión gestacional = Gestational hypertension
Hipertensión pulmonar = Pulmonary hypertension = Hipertensión arterial pulmonar
Hipertensión portal = Portal hypertension
Aterosclerosis = Atherosclerosis
Dislipidemia = Dyslipidemia = Dislipidemias = Lipid disorders
Aorta = Aorta
Aorta abdominal = Abdominal aorta
Disección aórtica = Aortic dissection
Infección de endoprótesis aórtica = Aortic stent graft infection
CERAB = CERAB
Sistema venoso = Venous system
Imagen cardíaca = Cardiac imaging
Ecocardiografía = Echocardiography = Ultrasonido cardíaco
TC cardiovascular = Cardiovascular CT
Angiotomografía coronaria = Coronary CT angiography
Cirugía cardíaca = Cardiac surgery
Cirugía cardiovascular = Cardiovascular surgery
Cirugía cardiopulmonar = Cardiopulmonary surgery
Cirugía cardiotorácica = Cardiothoracic surgery
Cirugía torácica = Thoracic surgery
Cirugía vascular = Vascular surgery
Cirugía endovascular = Endovascular surgery
Terapia endovascular = Endovascular therapy
Dispositivos híbridos = Hybrid devices
Perfusión cardiovascular = Cardiovascular perfusion
Perfusión guiada por objetivos = Goal-directed perfusion
ECMO = ECMO
ECPR = ECPR
Reanimación = Resuscitation
Reanimación cardiopulmonar = Cardiopulmonary resuscitation = RCP = CPR
Paro cardíaco = Cardiac arrest
Paro cardíaco traumático = Traumatic cardiac arrest
Desfibrilación = Defibrillation = Desfibrilación (DEA)
Espacios cardioprotegidos = Cardiac-safe spaces
Medicina de emergencias = Emergency medicine = Medicina de urgencias = Medicina de emergencia = Emergencias = Urgencias
Emergencias pediátricas = Pediatric emergencies = Pediatric Emergency = Pediatric emergency care
Preparación pediátrica = Pediatric readiness
Emergencias obstétricas = Obstetric emergencies
Emergencias oncológicas = Oncologic emergencies = Oncología de urgencia
Atención prehospitalaria = Prehospital care = EMS
Sistemas de emergencia = Emergency care systems
Emergencias sanitarias = Health emergencies = Emergencia sanitaria
Respuesta a emergencias = Emergency response
Preparación ante emergencias = Emergency preparedness
Medicina de desastres = Disaster medicine = Desastres
Preparación ante desastres = Disaster preparedness = Planificación ante desastres
Víctimas en masa = Mass casualty
Simulación de víctimas en masa = Mass casualty simulation
Triaje = Triage
Medicina táctica = Tactical medicine
Medicina de entornos remotos = Wilderness and remote medicine
Medicina ambiental = Environmental medicine
Lesiones por frío = Cold injuries
Accidentes ofídicos = Snakebite
Trauma = Trauma
Trauma pediátrico = Pediatric trauma
Trauma geriátrico = Geriatric trauma
Cirugía de trauma = Trauma surgery
Registros de trauma = Trauma registries
Quemaduras = Burns = Quemaduras graves = Atención al paciente quemado
Quemaduras pediátricas = Pediatric burn care
Lesión cerebral = Brain injury
Anafilaxia = Anaphylaxis
Toxicología = Toxicology
Medicina hiperbárica = Hyperbaric oxygen therapy = Oxigenoterapia hiperbárica
Anestesiología = Anesthesiology = Anaesthesia = Anestesia
Anestesiología pediátrica = Pediatric anesthesia = Paediatric Anaesthesia
Anestesia cardiovascular = Cardiovascular anesthesia = Anestesiología cardiovascular
Anestesia regional = Regional anesthesia
Anestesia obstétrica = Obstetric anesthesia
Bloqueos nerviosos = Nerve blocks
Medicina perioperatoria = Perioperative medicine = Perioperative Care
Recuperación acelerada tras cirugía = Enhanced recovery after surgery = ERAS
Medicina del dolor = Pain medicine = Pain Management
Dolor posoperatorio = Postoperative pain
Opioides = Opioids
Sedación = Sedation
Guías PADIS = PADIS guidelines = PADIS
Agitación = Agitation
Delirium = Delirium
Vía aérea = Airway management = Manejo de la vía aérea = Pulmonary and airway
Vía aérea pediátrica = Pediatric airway = Paediatric Airway
Vía aérea difícil = Difficult airway
Protección de la vía aérea = Airway protection
Ventilación mecánica = Mechanical ventilation
Ventilación protectora = Protective ventilation
APRV = APRV
SDRA = ARDS = Acute respiratory distress syndrome
Insuficiencia respiratoria = Respiratory failure
Hipercapnia = Hypercapnia
Mecánica respiratoria = Respiratory mechanics = Mecánica pulmonar
Fisiología respiratoria = Respiratory physiology
Intercambio gaseoso = Gas exchange
Presión esofágica = Esophageal pressure
Diafragma = Diaphragm
Monitoreo respiratorio = Respiratory monitoring
Tomografía de impedancia eléctrica = Electrical impedance tomography
Función pulmonar = Pulmonary function
Entrenamiento de músculos respiratorios = Respiratory muscle training
Drenaje pleural = Pleural drainage
Neumología = Pulmonology = Pulmonary medicine = Respiratory Medicine = Medicina respiratoria
Neumología pediátrica = Pediatric pulmonology
Enfermedades respiratorias = Respiratory diseases
Infecciones respiratorias = Respiratory infections
EPOC = COPD
Asma = Asthma
Bronquiectasias = Bronchiectasis
Exacerbaciones = Exacerbations
Inhaladores = Inhalers
Cesación tabáquica = Smoking cessation
Rehabilitación pulmonar = Pulmonary rehabilitation
Embolia pulmonar = Pulmonary embolism = Tromboembolismo pulmonar = Enfermedad tromboembólica pulmonar
Neumonía intrahospitalaria = Hospital-acquired pneumonia
Neumonía por aspiración = Aspiration pneumonia
Tuberculosis = Tuberculosis
Virus respiratorio sincitial = Respiratory syncytial virus
Virus respiratorio sincitial en pediatría = Pediatric RSV
Medicina del sueño = Sleep medicine
Apnea obstructiva del sueño = Obstructive sleep apnea = Obstructive Sleep Apnoea
Sepsis = Sepsis
Infectología = Infectious diseases = Enfermedades infecciosas
Infectología pediátrica = Pediatric infectious diseases
Resistencia antimicrobiana = Antimicrobial resistance
Optimización de antimicrobianos = Antimicrobial stewardship = PROA
Antimicrobianos = Antimicrobials = Antimicrobial Chemotherapy = Antimicrobial use
Investigación en antimicrobianos = Antimicrobial research
Optimización del diagnóstico = Diagnostic stewardship
Control de infecciones = Infection prevention
Infecciones asociadas a la atención de salud = Healthcare-associated infections
Higiene ambiental = Environmental hygiene
Bacteriemia = Bacteremia = Bacteraemia
Hemocultivos = Blood cultures
Infecciones fúngicas = Fungal infections
Resistencia antifúngica = Antifungal resistance
Terapia antifúngica = Antifungal therapy
Terapia antiviral = Antiviral therapy
Infecciones virales = Viral infections
Infecciones urinarias = Urinary tract infections
Infecciones anaerobias = Anaerobic infections
Alergia a la penicilina = Penicillin allergy
Acinetobacter baumannii = Acinetobacter baumannii
Sulbactam-durlobactam = Sulbactam-durlobactam
Dengue = Dengue
Ébola = Ebola
Peste = Plague
VIH = HIV
Sida = AIDS
Influenza = Influenza
Vacunación = Vaccination
Equidad en vacunas = Vaccine equity
Medicina tropical = Tropical medicine = Enfermedades tropicales
Microbiología = Microbiology
Microbiología clínica = Clinical microbiology
Epidemiología = Epidemiology
Epidemiología molecular = Molecular epidemiology
Epidemiología genómica = Genomic epidemiology
Vigilancia epidemiológica = Epidemiological surveillance
Respuesta a brotes = Outbreak response
Preparación ante pandemias = Pandemic preparedness
Alerta temprana = Early warning
Genómica = Genomics
Metagenómica = Metagenomics
Bioinformática = Bioinformatics
Genética = Genetics
Pruebas genéticas = Genetic testing
Epigenética = Epigenetics
Salud pública = Public health
Salud global = Global health
Salud humanitaria = Humanitarian health
Salud de pueblos indígenas = Tribal health
Atención primaria = Primary care = Primary Health Care
Equidad en salud = Health equity
Equidad de género = Gender equity
Diferencias por sexo = Sex differences
Política sanitaria = Health policy = Políticas de salud
Gestión sanitaria = Healthcare management = Gestión en salud
Gestión de programas = Program management
Gestión y calidad en UCI = ICU management and quality = Gestão e qualidade em UTI
Gestión oncológica = Oncology management
Economía de la salud = Health economics
Financiamiento de la salud = Health financing
Costos evitables = Avoidable costs
Adquisiciones = Procurement
Costo total de propiedad = Total cost of ownership
Evaluación de tecnologías sanitarias = Health technology assessment
Toma de decisiones en salud = Health decision-making
Acceso a medicamentos = Access to medicines
Redes de salud = Health networks
Innovación en salud = Health innovation
Cambio climático = Climate change
Participación comunitaria = Community engagement = Public engagement
Alianzas comunitarias = Community partnerships
Colaboración internacional = International collaboration
Prevención = Prevention
Prevención de violencia = Violence prevention
Prevención del daño = Harm prevention
Medicina preventiva = Preventive medicine
Medicina del estilo de vida = Lifestyle medicine
Ejercicio = Exercise
Longevidad = Longevity
Salud ocupacional = Occupational health
Educación financiera = Financial literacy
Medicina centrada en la persona = Person-centered medicine
Atención centrada en el paciente = Patient-centered care
Atención integrada = Integrated care
Coordinación asistencial = Care coordination
Continuidad del cuidado = Continuity of care
Transición de cuidados = Transitions of care
Atención multidisciplinaria = Multidisciplinary care = Equipos multidisciplinarios = Trabajo interdisciplinario
Trabajo en equipo = Teamwork
Participación del paciente = Patient engagement = Participación de pacientes
Prioridades de pacientes = Patient priorities
Quejas de pacientes = Patient complaints
Consentimiento informado = Informed consent
Seguridad del paciente = Patient safety = Seguridad asistencial
Cultura de seguridad = Safety culture
Seguridad psicológica = Psychological safety
Errores médicos = Medical errors
Gestión del riesgo = Risk management = Gestión de riesgo clínico
Factores humanos = Human factors
Habilidades no técnicas = Non-technical skills
Caídas = Falls
Calidad asistencial = Quality of care = Calidad en salud
Mejora de calidad = Quality improvement
Certificación CPHQ = CPHQ certification
Liderazgo = Leadership
Liderazgo clínico = Clinical leadership = Liderazgo médico
Manejo de conflictos = Conflict management
Desescalada = De-escalation
Comunicación clínica = Clinical communication = Healthcare communication = Comunicación
Comunicación en salud = Health communication
Comunicación científica = Scientific communication
Comunicación visual = Visual communication
Comunicación y redes sociales = Communication and social media
Comunicación de malas noticias = Breaking bad news
Empatía clínica = Clinical empathy
Atención sensible a lo sensorial = Sensory-informed care
Humanización sanitaria = Humanization of care = Cuidado humanizado
Bienestar profesional = Professional wellbeing = Bienestar del profesional = Staff Wellbeing
Bienestar = Wellbeing = Well-being
Agotamiento profesional = Burnout
Distrés moral = Moral distress
Regulación emocional = Emotional regulation
Bioética = Bioethics = Ética
Ética de la investigación = Research ethics
Integridad científica = Research integrity
Simulación clínica = Clinical simulation = Healthcare simulation = Medical simulation
Educación basada en simulación = Simulation-based education
Estándares de simulación = Simulation standards
Operaciones de simulación = Simulation operations
Tecnología de simulación = Simulation technology
Sistemas audiovisuales de simulación = Simulation AV systems
Gestión de programas de simulación = Simulation program management
Gestión de simuladores = Simulator management
Simulación traslacional = Translational simulation
Simulación de bajo costo = Low-cost simulation
Diseño de escenarios = Scenario design
Pacientes estandarizados = Standardized patients
Prebriefing = Prebriefing
Briefing = Briefing
Debriefing = Debriefing
Juegos serios = Serious games
Realidad virtual = Virtual reality
Robótica = Robotics
Acreditación y respaldo = Endorsement
Inteligencia artificial = Artificial intelligence = Healthcare AI
Programación con IA = AI-assisted coding
Salud digital = Digital health
Telesalud = Telehealth
Tecnología educativa = Educational technology
Tecnología sanitaria = Health technology = Tecnología médica
Ciencia de datos = Data science
Datos = Data
Análisis de datos = Data analysis
Gestión de datos = Data management
Gestión de datos de investigación = Research data management
Visualización de datos = Data visualization
Registro de datos = Data recording
Codificación = Coding
Investigación = Research
Investigación clínica = Clinical research
Investigación en salud = Health research
Investigación cualitativa = Qualitative research
Investigación traslacional = Translational research
Metodología de investigación = Research methodology
Bioestadística = Biostatistics
Métodos bayesianos = Bayesian methods
Metaanálisis = Meta-analysis
Revisiones sistemáticas = Systematic reviews
Medicina basada en evidencia = Evidence-based medicine
Redacción científica = Scientific writing = Redacción
Revisión de literatura = Literature review
Club de revista = Journal club = Club de revistas
Guías clínicas = Clinical guidelines
Escalas pronósticas = Prognostic scores
Casos clínicos = Clinical cases = Caso clínico = Discusión de casos = Discusión de caso = Case Discussion
Sesión general = Grand rounds
Morbimortalidad = Morbidity and mortality
Junta de tumores = Tumor board
Congreso = Congress
Coordinación de voluntarios = Volunteer coordination
Diagnóstico = Diagnosis
Diagnóstico precoz = Early diagnosis
Biomarcadores = Biomarkers
Pruebas en el punto de atención = Point-of-care testing
Manejo clínico = Clinical management
Medicina clínica = Clinical medicine
Medicina personalizada = Personalized medicine = Tratamiento personalizado
Medicina de precisión = Precision medicine
Subfenotipos = Subphenotypes
Comorbilidades = Comorbidities
Medicina interna = Internal medicine
Geriatría = Geriatrics
Adultos mayores = Older adults
Cuidados paliativos = Palliative care
Cuidados paliativos pediátricos = Pediatric palliative care
Fin de vida = End of life
Ecografía = Ultrasound = Ultrasonido = Ecografía clínica
POCUS = POCUS = Point-of-Care Ultrasound
Ecografía procedimental = Procedural ultrasound
Radiología = Radiology
Radiología intervencionista = Interventional radiology = Radiología intervencional
Diagnóstico por imágenes = Medical imaging
Imagen pediátrica = Pediatric imaging
Automatización de imágenes = Imaging workflow automation
Accesos vasculares = Vascular access = Acceso vascular
Terapia de infusión = Infusion therapy = Intravenous Therapy
Cuidado del sitio de salida = Exit-site care
Pediatría = Pediatrics = Paediatrics
Neonatología = Neonatology
Salud infantil = Child health
Salud mental infantil = Child mental health
Desarrollo infantil = Child development
Vínculo parento-infantil = Parent-infant bonding
Síndrome de Down = Down syndrome
Obstetricia = Obstetrics
Salud materna = Maternal health
Embarazo = Pregnancy
Asesoría preconcepcional = Preconception counseling
Salud renal materna = Maternal kidney health
Salud mental perinatal = Perinatal mental health
Preeclampsia = Preeclampsia
Hemorragia obstétrica = Obstetric hemorrhage
Neurología = Neurology
Neurología pediátrica = Pediatric neurology = Paediatric Neurology
Neurología funcional = Functional neurology
Neurología vascular = Vascular neurology
Neurocirugía = Neurosurgery
Neurociencia = Neuroscience
Neurofisiología = Neurophysiology
Neuropatología = Neuropathology
Neuroimagen = Neuroimaging
Neuromonitoreo = Neuromonitoring
Electroencefalografía = Electroencephalography
Epilepsia = Epilepsy
Accidente cerebrovascular = Stroke = ACV = AVC = Ictus = Cerebrovascular Disease = Manejo agudo del stroke
Accidente cerebrovascular isquémico = Ischemic stroke = ACV isquémico
Accidente cerebrovascular hemorrágico = Hemorrhagic stroke
Hemorragia intracraneal = Intracranial hemorrhage = Intracranial Haemorrhage
Sistemas de atención del ACV = Stroke systems of care
Terapia de reperfusión = Reperfusion therapy
Trombectomía mecánica = Mechanical thrombectomy = Trombectomía
Trombolisis = Thrombolysis
Edema cerebral = Cerebral edema
Hidrocefalia = Hydrocephalus
Trastornos del líquido cefalorraquídeo = CSF disorders
Demencias = Dementia
Enfermedad de Alzheimer = Alzheimer's disease
Deterioro cognitivo = Cognitive impairment
Deterioro cognitivo vascular = Vascular cognitive impairment
Trastornos del movimiento = Movement disorders
Trastornos del neurodesarrollo = Neurodevelopmental disorders
Esclerosis múltiple = Multiple sclerosis
Enfermedad neuromuscular = Neuromuscular disease
Enfermedad neuromuscular pediátrica = Pediatric neuromuscular disease
Neuropatías craneales = Cranial neuropathies
Nervio periférico = Peripheral nerve
Cefaleas = Headache
Vértigo = Vertigo
Otoneurología = Neurotology
Toxina botulínica = Botulinum toxin
Estimulación magnética transcraneal = Transcranial magnetic stimulation
Neurorrehabilitación = Neurorehabilitation
Neurooncología = Neuro-oncology
Neurooncología pediátrica = Pediatric neuro-oncology
Rehabilitación = Rehabilitation
Fisioterapia = Physical therapy
Kinesiología = Kinesiology
Biomecánica = Biomechanics
Disfagia = Dysphagia
Nefrología = Nephrology
Nefrología pediátrica = Pediatric nephrology
Enfermedad renal crónica = Chronic kidney disease
Terapia de reemplazo renal = Renal replacement therapy
Terapia de reemplazo renal continua = Continuous renal replacement therapy = CRRT
Diálisis = Dialysis = Cuidado en diálisis
Diálisis peritoneal = Peritoneal dialysis
Prueba de equilibrio peritoneal = Peritoneal equilibration test
Hemodiálisis = Hemodialysis
Hemodiálisis domiciliaria = Home hemodialysis
Trastornos electrolíticos = Electrolyte disorders
Hiperpotasemia = Hyperkalemia
Hematología = Hematology
Oncohematología = Hematologic oncology = Hemato-oncología = Hematooncología
Hemoterapia = Hemotherapy
Transfusión = Transfusion = Transfusion medicine
Manejo de sangre del paciente (PBM) = Patient blood management
Hemostasia = Hemostasis
Trombosis = Thrombosis
Anticoagulación = Anticoagulation
Terapia antitrombótica = Antithrombotic therapy = Antitrombóticos
Inhibidores del factor XI = Factor XI inhibitors
Hemorragia masiva = Massive hemorrhage
Anemia de células falciformes = Sickle cell disease
Mieloma múltiple = Multiple myeloma
Criopreservación = Cryopreservation
Oncología = Oncology = Cáncer = Cancer
Oncología médica = Medical oncology
Oncología torácica = Thoracic oncology
Oncología digestiva = Gastrointestinal oncology
Oncología pediátrica = Pediatric oncology = Paediatric oncology
Cirugía oncológica = Surgical oncology
Linfoma cutáneo de células T = Cutaneous T-cell lymphoma
Dermatología = Dermatology
Inmunología = Immunology
Inmunosupresión = Immunosuppression
Autoinmunidad = Autoimmunity
Hiperinflamación = Hyperinflammation
Reumatología = Rheumatology
Reumatología pediátrica = Pediatric rheumatology
Miopatías inflamatorias = Inflammatory myopathies
ACR Convergence 2026 = ACR Convergence 2026
Enfermedades raras = Rare diseases
Enfermedad mitocondrial = Mitochondrial disease
Medicina regenerativa = Regenerative medicine
Endocrinología = Endocrinology
Diabetes = Diabetes
Tecnología en diabetes = Diabetes technology
Monitoreo continuo de glucosa = Continuous glucose monitoring = Monitoreo continuo de glucosa (CGM) = CGM
Cetoacidosis diabética = Diabetic ketoacidosis
Estado hiperosmolar = Hyperosmolar state
Hipoglucemia = Hypoglycemia
Pie diabético = Diabetic foot
Heridas = Wound care
Metabolismo = Metabolism
Obesidad = Obesity
Obesidad pediátrica = Pediatric obesity
Control del peso = Weight management
Osteoporosis = Osteoporosis
Enfermedad ósea metabólica = Metabolic bone disease
Nutrición = Nutrition
Nutrición clínica = Clinical nutrition = Terapia nutricional
Síndrome de realimentación = Refeeding syndrome
Gastroenterología = Gastroenterology
Hepatología = Hepatology
Cirrosis = Cirrhosis
Recompensación hepática = Hepatic recompensation = Recompensación
Encefalopatía hepática = Hepatic encephalopathy
Enfermedad vascular porto-sinusoidal = Porto-sinusoidal vascular disease
Hemorragia digestiva = Gastrointestinal bleeding
Cirugía = Surgery
Cirugía mínimamente invasiva = Minimally invasive surgery
Cirugía robótica = Robotic surgery
Cirugía pediátrica = Pediatric surgery
Cirugía gastrointestinal alta = Upper gastrointestinal surgery
Cirugía esofagogástrica = Esophagogastric surgery
Hernia abdominal = Abdominal hernia
Síndrome del opérculo torácico = Thoracic outlet syndrome
Cabeza y cuello = Head and neck
Anatomía = Anatomy
Fisiología = Physiology
Urología = Urology
Oftalmología = Ophthalmology
Glaucoma = Glaucoma
Retina = Retina = Enfermedades retinianas
OCT = OCT
Uveítis = Uveitis
Segmento anterior = Anterior segment
Error refractivo = Refractive error
Tamizaje ocular = Eye screening
Farmacología = Pharmacology
Farmacología clínica = Clinical pharmacology
Farmacoterapia = Pharmacotherapy
Farmacia clínica = Clinical pharmacy
Farmacia hospitalaria = Hospital pharmacy
Complicaciones por fármacos = Drug-induced complications
Enfermería = Nursing
Enfermería de cuidados críticos = Critical care nursing = Enfermería crítica
Enfermería nefrológica = Nephrology nursing
Salud mental = Mental health
Psiquiatría = Psychiatry
Psicofarmacología = Psychopharmacology
Psicología médica = Medical psychology
Psicosomática = Psychosomatics
Psicoterapia = Psychotherapy
Depresión = Depression
Prevención del suicidio = Suicide prevention
Riesgo suicida = Suicide risk
Factores protectores = Protective factors
Medicina de adicciones = Addiction medicine
Trastornos por consumo de sustancias = Substance use disorders
General = General
`;
const N = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(), dic = new Map();
LISTA.trim().split('\n').forEach(l => { const p = l.split(' = '); p.forEach(x => { if (!dic.has(N(x))) dic.set(N(x), p); }); });
const partes = s => (s || '').split(/\s*[·,;/|•]\s*/).filter(Boolean);
// Texto para mostrar, en el idioma elegido y sin repetir
window.TEMAS = s => [...new Set(partes(s).map(x => { const p = dic.get(N(x)); return p ? p[window.IDIOMA === 'en' ? 1 : 0] : x; }))].join(' · ');
// Todas las formas, para que la búsqueda funcione en ambos idiomas
window.TEMAS_BUSCAR = s => partes(s).map(x => (dic.get(N(x)) || [x]).join(' ')).join(' ');
})();
