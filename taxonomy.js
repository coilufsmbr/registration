/**
 * COIL/BRAVE/UFSM classification, adapted from "UFSM - Lista COIL.pdf".
 * Professor and department entries are intentionally excluded.
 * Some source subjects are specific research themes rather than disciplines.
 * IDs are stable; labels can be reviewed without changing stored IDs.
 */
export const ACADEMIC_TAXONOMY = [
  {
    id: 'agricultural_sciences',
    label: 'Agricultural sciences',
    subjects: [
      'Agronomy', 'Agribusiness', 'Food', 'Forestry engineering',
      'Environmental management', 'Microbiology, fungal diseases and biosafety',
      'Animal Science', 'Agricultural engineering'
    ]
  },
  {
    id: 'sciences_earth_sciences',
    label: 'Sciences and earth sciences',
    subjects: [
      'Computer Science', 'Production Engineering / Project Management',
      'Statistic', 'Physical', 'Geoprocessing', 'Mathematics',
      'Meteorology', 'Chemical processes', 'Computer networks',
      'Industrial chemistry', 'Information systems', 'Internet systems'
    ]
  },
  {
    id: 'biological_sciences',
    label: 'Biological sciences',
    subjects: ['Biological sciences']
  },
  {
    id: 'human_sciences',
    label: 'Human sciences',
    subjects: [
      'Special education, intellectual disability, and accessibility in vocational and technological education',
      'Early Childhood Education', 'Philosophy', 'Geography', 'History',
      'Psychology', 'Pedagogy', 'International relations', 'Sociology'
    ]
  },
  {
    id: 'linguistics_literature_arts',
    label: 'Linguistics, literature and arts',
    subjects: [
      'Digital Art, and Collaborative Art with Communities',
      'Climate Crisis',
      'Art and transdisciplinarity, de/decolonization, ethnic-racial issues, migration, climate change, anthropocene',
      'Human rights, art and citizenship',
      'Art and dissident epistemologies',
      'Acting, actor’s training and Clowning',
      'Conducting creative processes in theater',
      'Research methodology and the advanced seminar',
      'Creative process, production of subjectivity and work on oneself',
      'Dance Pedagogies I', 'Dance, Differences, and Human Rights',
      'Dance and Other Artistic Languages', 'Studies of Afro-Brazilian Dances',
      'Pedagogical Processes in Dance IV Communities', 'Popular cultures',
      'Dance, subjectivity and cultural studies', 'Applied Linguistics / Literature',
      'Language learning', 'Bilingual education with regard to native languages',
      'Anglophone Literatures and Translation Studies',
      'African Literatures in Portuguese',
      'Anglophone African novel, especially contemporary authors of the 20th and 21st centuries',
      'Contemporary music (composition and conducting) and music technology (sound art and electroacoustic music)',
      'Percussionist and composer within popular music',
      'Clarinetist, symphonic band and music education',
      'Music; musicology; history of music'
    ]
  },
  {
    id: 'health_sciences',
    label: 'Health sciences',
    subjects: [
      'Sports and Health Sciences / Sports Training, Handball, Performance Evaluation, Sports Physiology',
      'Nursing', 'Pharmacy', 'Physiotherapy', 'Speech therapy',
      'Medicine', 'Dentistry', 'Occupational Therapy', 'Nutrition'
    ]
  },
  {
    id: 'applied_social_sciences',
    label: 'Applied Social Sciences',
    subjects: [
      'Artificial intelligence in business', 'Administration / Entrepreneurship',
      'Architecture and urban planning', 'Archival Science', 'Economic Sciences',
      'Accounting sciences', 'Social sciences', 'Interface Design', 'Law',
      'Tourism', 'Journalism', 'Social service', 'Public relations',
      'Data Sciences and artificial intelligence', 'Religious Sciences',
      'Indigenous education', 'Rural education', 'Social communication',
      'Behavioral Economics and Business Economics'
    ]
  }
  ,{ id: 'multidisciplinary', label: 'Multidisciplinary', subjects: [] }
];

/** Display translations keyed by the original English subject label. */
export const SUBJECT_LABELS = {
  "Agronomy": {
    "pt": "Agronomia",
    "es": "Agronomía"
  },
  "Agribusiness": {
    "pt": "Agronegócio",
    "es": "Agronegocios"
  },
  "Food": {
    "pt": "Alimentos",
    "es": "Alimentos"
  },
  "Forestry engineering": {
    "pt": "Engenharia Florestal",
    "es": "Ingeniería Forestal"
  },
  "Environmental management": {
    "pt": "Gestão ambiental",
    "es": "Gestión ambiental"
  },
  "Microbiology, fungal diseases and biosafety": {
    "pt": "Microbiologia, doenças fúngicas e biossegurança",
    "es": "Microbiología, enfermedades fúngicas y bioseguridad"
  },
  "Animal Science": {
    "pt": "Zootecnia",
    "es": "Zootecnia"
  },
  "Agricultural engineering": {
    "pt": "Engenharia Agrícola",
    "es": "Ingeniería Agrícola"
  },
  "Computer Science": {
    "pt": "Ciência da Computação",
    "es": "Ciencias de la Computación"
  },
  "Production Engineering / Project Management": {
    "pt": "Engenharia de Produção / Gestão de Projetos",
    "es": "Ingeniería de Producción / Gestión de Proyectos"
  },
  "Statistic": {
    "pt": "Estatística",
    "es": "Estadística"
  },
  "Physical": {
    "pt": "Física",
    "es": "Física"
  },
  "Geoprocessing": {
    "pt": "Geoprocessamento",
    "es": "Geoprocesamiento"
  },
  "Mathematics": {
    "pt": "Matemática",
    "es": "Matemáticas"
  },
  "Meteorology": {
    "pt": "Meteorologia",
    "es": "Meteorología"
  },
  "Chemical processes": {
    "pt": "Processos químicos",
    "es": "Procesos químicos"
  },
  "Computer networks": {
    "pt": "Redes de computadores",
    "es": "Redes informáticas"
  },
  "Industrial chemistry": {
    "pt": "Química industrial",
    "es": "Química industrial"
  },
  "Information systems": {
    "pt": "Sistemas de informação",
    "es": "Sistemas de información"
  },
  "Internet systems": {
    "pt": "Sistemas para internet",
    "es": "Sistemas de internet"
  },
  "Biological sciences": {
    "pt": "Ciências biológicas",
    "es": "Ciencias biológicas"
  },
  "Special education, intellectual disability, and accessibility in vocational and technological education": {
    "pt": "Educação especial, deficiência intelectual e acessibilidade na educação profissional e tecnológica",
    "es": "Educación especial, discapacidad intelectual y accesibilidad en la educación técnico-profesional"
  },
  "Early Childhood Education": {
    "pt": "Educação infantil",
    "es": "Educación infantil"
  },
  "Philosophy": {
    "pt": "Filosofia",
    "es": "Filosofía"
  },
  "Geography": {
    "pt": "Geografia",
    "es": "Geografía"
  },
  "History": {
    "pt": "História",
    "es": "Historia"
  },
  "Psychology": {
    "pt": "Psicologia",
    "es": "Psicología"
  },
  "Pedagogy": {
    "pt": "Pedagogia",
    "es": "Pedagogía"
  },
  "International relations": {
    "pt": "Relações internacionais",
    "es": "Relaciones internacionales"
  },
  "Sociology": {
    "pt": "Sociologia",
    "es": "Sociología"
  },
  "Digital Art, and Collaborative Art with Communities": {
    "pt": "Arte digital e arte colaborativa com comunidades",
    "es": "Arte digital y arte colaborativo con comunidades"
  },
  "Climate Crisis": {
    "pt": "Crise climática",
    "es": "Crisis climática"
  },
  "Art and transdisciplinarity, de/decolonization, ethnic-racial issues, migration, climate change, anthropocene": {
    "pt": "Arte e transdisciplinaridade, des/decolonização, questões étnico-raciais, migração, mudanças climáticas, antropoceno",
    "es": "Arte y transdisciplinariedad, des/decolonización, cuestiones étnico-raciales, migración, cambio climático, antropoceno"
  },
  "Human rights, art and citizenship": {
    "pt": "Direitos humanos, arte e cidadania",
    "es": "Derechos humanos, arte y ciudadanía"
  },
  "Art and dissident epistemologies": {
    "pt": "Arte e epistemologias dissidentes",
    "es": "Arte y epistemologías disidentes"
  },
  "Acting, actor’s training and Clowning": {
    "pt": "Atuação, formação de atores e palhaçaria",
    "es": "Actuación, formación actoral y clown"
  },
  "Conducting creative processes in theater": {
    "pt": "Condução de processos criativos em teatro",
    "es": "Conducción de procesos creativos en teatro"
  },
  "Research methodology and the advanced seminar": {
    "pt": "Metodologia de pesquisa e seminário avançado",
    "es": "Metodología de investigación y seminario avanzado"
  },
  "Creative process, production of subjectivity and work on oneself": {
    "pt": "Processo criativo, produção de subjetividade e trabalho sobre si",
    "es": "Proceso creativo, producción de subjetividad y trabajo sobre sí"
  },
  "Dance Pedagogies I": {
    "pt": "Pedagogias da dança I",
    "es": "Pedagogías de la danza I"
  },
  "Dance, Differences, and Human Rights": {
    "pt": "Dança, diferenças e direitos humanos",
    "es": "Danza, diferencias y derechos humanos"
  },
  "Dance and Other Artistic Languages": {
    "pt": "Dança e outras linguagens artísticas",
    "es": "Danza y otros lenguajes artísticos"
  },
  "Studies of Afro-Brazilian Dances": {
    "pt": "Estudos de danças afro-brasileiras",
    "es": "Estudios de danzas afrobrasileñas"
  },
  "Pedagogical Processes in Dance IV Communities": {
    "pt": "Processos pedagógicos em dança IV: comunidades",
    "es": "Procesos pedagógicos en danza IV: comunidades"
  },
  "Popular cultures": {
    "pt": "Culturas populares",
    "es": "Culturas populares"
  },
  "Dance, subjectivity and cultural studies": {
    "pt": "Dança, subjetividade e estudos culturais",
    "es": "Danza, subjetividad y estudios culturales"
  },
  "Applied Linguistics / Literature": {
    "pt": "Linguística aplicada / Literatura",
    "es": "Lingüística aplicada / Literatura"
  },
  "Language learning": {
    "pt": "Aprendizagem de línguas",
    "es": "Aprendizaje de lenguas"
  },
  "Bilingual education with regard to native languages": {
    "pt": "Educação bilíngue em línguas indígenas",
    "es": "Educación bilingüe en lenguas indígenas"
  },
  "Anglophone Literatures and Translation Studies": {
    "pt": "Literaturas de língua inglesa e estudos da tradução",
    "es": "Literaturas anglófonas y estudios de traducción"
  },
  "African Literatures in Portuguese": {
    "pt": "Literaturas africanas em língua portuguesa",
    "es": "Literaturas africanas en portugués"
  },
  "Anglophone African novel, especially contemporary authors of the 20th and 21st centuries": {
    "pt": "Romance africano anglófono, especialmente autores contemporâneos dos séculos XX e XXI",
    "es": "Novela africana anglófona, especialmente autores contemporáneos de los siglos XX y XXI"
  },
  "Contemporary music (composition and conducting) and music technology (sound art and electroacoustic music)": {
    "pt": "Música contemporânea (composição e regência) e tecnologia musical (arte sonora e música eletroacústica)",
    "es": "Música contemporánea (composición y dirección) y tecnología musical (arte sonoro y música electroacústica)"
  },
  "Percussionist and composer within popular music": {
    "pt": "Percussão e composição em música popular",
    "es": "Percusión y composición en música popular"
  },
  "Clarinetist, symphonic band and music education": {
    "pt": "Clarinete, banda sinfônica e educação musical",
    "es": "Clarinete, banda sinfónica y educación musical"
  },
  "Music; musicology; history of music": {
    "pt": "Música; musicologia; história da música",
    "es": "Música; musicología; historia de la música"
  },
  "Sports and Health Sciences / Sports Training, Handball, Performance Evaluation, Sports Physiology": {
    "pt": "Esporte e ciências da saúde / treinamento esportivo, handebol, avaliação de desempenho, fisiologia do exercício",
    "es": "Deporte y ciencias de la salud / entrenamiento deportivo, balonmano, evaluación del rendimiento, fisiología del ejercicio"
  },
  "Nursing": {
    "pt": "Enfermagem",
    "es": "Enfermería"
  },
  "Pharmacy": {
    "pt": "Farmácia",
    "es": "Farmacia"
  },
  "Physiotherapy": {
    "pt": "Fisioterapia",
    "es": "Fisioterapia"
  },
  "Speech therapy": {
    "pt": "Fonoaudiologia",
    "es": "Fonoaudiología"
  },
  "Medicine": {
    "pt": "Medicina",
    "es": "Medicina"
  },
  "Dentistry": {
    "pt": "Odontologia",
    "es": "Odontología"
  },
  "Occupational Therapy": {
    "pt": "Terapia ocupacional",
    "es": "Terapia ocupacional"
  },
  "Nutrition": {
    "pt": "Nutrição",
    "es": "Nutrición"
  },
  "Artificial intelligence in business": {
    "pt": "Inteligência artificial nos negócios",
    "es": "Inteligencia artificial en los negocios"
  },
  "Administration / Entrepreneurship": {
    "pt": "Administração / Empreendedorismo",
    "es": "Administración / Emprendimiento"
  },
  "Architecture and urban planning": {
    "pt": "Arquitetura e urbanismo",
    "es": "Arquitectura y urbanismo"
  },
  "Archival Science": {
    "pt": "Arquivologia",
    "es": "Archivística"
  },
  "Economic Sciences": {
    "pt": "Ciências econômicas",
    "es": "Ciencias económicas"
  },
  "Accounting sciences": {
    "pt": "Ciências contábeis",
    "es": "Contabilidad"
  },
  "Social sciences": {
    "pt": "Ciências sociais",
    "es": "Ciencias sociales"
  },
  "Interface Design": {
    "pt": "Design de interfaces",
    "es": "Diseño de interfaces"
  },
  "Law": {
    "pt": "Direito",
    "es": "Derecho"
  },
  "Tourism": {
    "pt": "Turismo",
    "es": "Turismo"
  },
  "Journalism": {
    "pt": "Jornalismo",
    "es": "Periodismo"
  },
  "Social service": {
    "pt": "Serviço social",
    "es": "Trabajo social"
  },
  "Public relations": {
    "pt": "Relações públicas",
    "es": "Relaciones públicas"
  },
  "Data Sciences and artificial intelligence": {
    "pt": "Ciência de dados e inteligência artificial",
    "es": "Ciencia de datos e inteligencia artificial"
  },
  "Religious Sciences": {
    "pt": "Ciências da religião",
    "es": "Ciencias de la religión"
  },
  "Indigenous education": {
    "pt": "Educação indígena",
    "es": "Educación indígena"
  },
  "Rural education": {
    "pt": "Educação do campo",
    "es": "Educación rural"
  },
  "Social communication": {
    "pt": "Comunicação social",
    "es": "Comunicación social"
  },
  "Behavioral Economics and Business Economics": {
    "pt": "Economia comportamental e economia de empresas",
    "es": "Economía conductual y economía empresarial"
  }
};
