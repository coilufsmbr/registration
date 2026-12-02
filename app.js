import { ACADEMIC_TAXONOMY, SUBJECT_LABELS } from './taxonomy.js';
import { COUNTRY_CODES } from './countries.js';

/**
 * Configure the Apps Script deployment here.
 * Empty endpoint runs an offline demonstration and never transmits data.
 * Matching URL is optional and may be configured once dynamic matching works.
 */
const REVIEW_ONLY = true;

const CONFIG = {
  registrationEndpoint: '',
  matchingPageUrl: '',
  consentVersion: 'coil-registration-v1-2026-12'
};

const TRANSLATIONS = {
  en: {
    prototypeRibbon: 'PROTOTYPE',
    prototypeClick: 'This is a draft for review. Registration is not available yet, and no information has been saved or submitted.',
    prototypeTitle: 'Draft for review · not a live registration form',
    prototypeText: 'Explore the questions and language options and share your feedback. Registration is not available yet; nothing entered here is saved or sent.',
    submit: 'Register for COIL →',
    successTitle: 'Preview completed',
    successText: 'This was only a simulation. Your information was not saved or transmitted. Please share your feedback on the form.',
    demoNote: 'Prototype: no data was saved or sent.',
    eyebrow: 'COIL COLLABORATION NETWORK',
    title: 'Find your next international collaboration',
    intro: 'Share a few details about your teaching and academic interests. Your profile will help other registered educators discover collaboration opportunities.',
    identityTitle: 'About you', identityHelp: 'How collaborators can recognize and contact you.',
    fullName: 'Full name *', email: 'Institutional email *', institution: 'Institution *',
    department: 'Unit / department', country: 'Country *', choose: 'Select…', other: 'Other',
    otherCountry: 'Specify country *', technical: 'Technical / vocational', levelHelp: 'Choose all levels at which you teach. Technical education is distinct from tertiary technology degrees, which count as undergraduate.', whatsapp: 'WhatsApp (optional)',
    academicTitle: 'Academic areas', academicHelp: 'Choose broad fields and specific subjects from the UFSM COIL classification.',
    areasLegend: 'General academic areas *', multi: '(choose all that apply)',
    subjectsLegend: 'Subjects / academic interests', subjectsHelp: 'Optional: select suggested subjects or add your own keywords below.',
    subjectSearch: 'Search subjects…', ownSubjects: 'Additional subjects / keywords',
    ownSubjectsPlaceholder: 'e.g. Computational thinking; Sustainable agriculture',
    teachingTitle: 'Teaching and collaboration', teachingHelp: 'Help others understand the teaching contexts you work in.',
    levelTitle: 'Education levels *', undergraduate: 'Undergraduate', postgraduate: 'Postgraduate',
    topics: 'Courses or teaching topics (optional)', topicsPlaceholder: 'Topics you might connect through COIL',
    interests: 'Collaboration interests (optional)', interestsPlaceholder: 'Ideas, projects or kinds of collaboration',
    consentTitle: 'Sharing your profile', consentHelp: 'Please review how your registration information will be used.',
    consentDescription: 'Your name, institution, country, academic areas and teaching interests may be shown to other registered participants to support COIL collaboration. Your email will be available to them for professional contact. WhatsApp will be collected but not displayed in matching results. Public PDF publication is not authorized by this agreement.',
    consentCheck: 'I agree to share the specified information with other registered COIL participants. *',
    timestampNote: 'Registration date and consent time will be recorded automatically.',
    requiredNote: '* Required fields',

    matchingLink: 'Explore partners ↗',
    footer: 'COIL · Connecting educators across borders',
    noSubjects: 'Select an academic area or type a search term.',
    noMatches: 'No subjects found. You can enter your own keywords below.',
    errors: { required: 'Please complete the required identity fields.', area: 'Select at least one general academic area.', level: 'Select at least one education level.', consent: 'Please agree to the stated data sharing.', country: 'Please specify the country.', email: 'Enter a valid email address.', network: 'Could not submit your registration. Check the deployment URL and try again.' },
    submitting: 'Submitting…'
  },
  pt: {
    prototypeRibbon: 'PROTÓTIPO',
    prototypeClick: 'Este é um rascunho para avaliação. As inscrições ainda não estão disponíveis e nenhuma informação foi salva ou enviada.',
    prototypeTitle: 'Rascunho para avaliação · não é um formulário de inscrição ativo',
    prototypeText: 'Explore as perguntas e as opções de idioma e compartilhe suas opiniões. As inscrições ainda não estão disponíveis; nada do que você preencher será salvo ou enviado.',
    submit: 'Inscrever-se no COIL →',
    successTitle: 'Simulação concluída',
    successText: 'Esta foi apenas uma simulação. Seus dados não foram salvos nem enviados. Compartilhe suas opiniões sobre o formulário.',
    demoNote: 'Protótipo: nenhum dado foi salvo ou enviado.',
    eyebrow: 'REDE DE COLABORAÇÃO COIL', title: 'Encontre sua próxima colaboração internacional',
    intro: 'Compartilhe informações sobre sua atuação docente e seus interesses acadêmicos. Seu perfil ajudará outras pessoas cadastradas a encontrar possibilidades de colaboração.',
    identityTitle: 'Sobre você', identityHelp: 'Como outras pessoas poderão identificar e entrar em contato com você.',
    fullName: 'Nome completo *', email: 'E-mail institucional *', institution: 'Instituição *', department: 'Unidade / departamento',
    country: 'País *', choose: 'Selecione…', other: 'Outro', otherCountry: 'Informe o país *', technical: 'Técnico / profissional', levelHelp: 'Selecione os níveis em que atua. Cursos técnicos são diferentes de cursos superiores de tecnologia (tecnólogo), que pertencem à graduação.', whatsapp: 'WhatsApp (opcional)',
    academicTitle: 'Áreas acadêmicas', academicHelp: 'Selecione grandes áreas e assuntos específicos da classificação COIL da UFSM.',
    areasLegend: 'Grandes áreas acadêmicas *', multi: '(selecione quantas quiser)', subjectsLegend: 'Assuntos / interesses acadêmicos',
    subjectsHelp: 'Opcional: selecione assuntos sugeridos ou informe palavras-chave próprias abaixo.', subjectSearch: 'Buscar assuntos…',
    ownSubjects: 'Outros assuntos / palavras-chave', ownSubjectsPlaceholder: 'Ex.: Pensamento computacional; Agricultura sustentável',
    teachingTitle: 'Ensino e colaboração', teachingHelp: 'Ajude outras pessoas a entenderem seus contextos de ensino.',
    levelTitle: 'Níveis de ensino *', undergraduate: 'Graduação', postgraduate: 'Pós-graduação',
    topics: 'Disciplinas ou temas de ensino (opcional)', topicsPlaceholder: 'Temas que você poderia conectar por meio de COIL',
    interests: 'Interesses de colaboração (opcional)', interestsPlaceholder: 'Ideias, projetos ou tipos de colaboração',
    consentTitle: 'Compartilhamento do perfil', consentHelp: 'Confira como os dados de inscrição serão utilizados.',
    consentDescription: 'Seu nome, instituição, país, áreas acadêmicas e interesses de ensino poderão ser mostrados a outras pessoas cadastradas para promover colaborações COIL. Seu e-mail ficará disponível para contato profissional. O WhatsApp será coletado, mas não será exibido nos resultados de matching. Este consentimento não autoriza publicação em PDF público.',
    consentCheck: 'Concordo em compartilhar as informações indicadas com outras pessoas cadastradas no COIL. *',
    timestampNote: 'A data de inscrição e o momento do consentimento serão registrados automaticamente.',
    requiredNote: '* Campos obrigatórios',

    matchingLink: 'Explorar parceiros ↗',
    footer: 'COIL · Conectando docentes além das fronteiras',
    noSubjects: 'Selecione uma grande área ou digite um termo de busca.',
    noMatches: 'Nenhum assunto encontrado. Você pode informar suas próprias palavras-chave abaixo.',
    errors: { required: 'Preencha os campos obrigatórios de identificação.', area: 'Selecione pelo menos uma grande área acadêmica.', level: 'Selecione pelo menos um nível de ensino.', consent: 'Concorde com o compartilhamento de dados descrito.', country: 'Informe o país.', email: 'Informe um e-mail válido.', network: 'Não foi possível enviar sua inscrição. Confira o endereço do serviço e tente novamente.' },
    submitting: 'Enviando…'
  },
  es: {
    prototypeRibbon: 'PROTOTIPO',
    prototypeClick: 'Este es un borrador para revisión. Las inscripciones aún no están disponibles y no se ha guardado ni enviado ningún dato.',
    prototypeTitle: 'Borrador para revisión · no es un formulario de inscripción activo',
    prototypeText: 'Explora las preguntas y las opciones de idioma y comparte tus comentarios. Las inscripciones aún no están disponibles; no se guardará ni enviará ningún dato.',
    submit: 'Inscribirse en COIL →',
    successTitle: 'Simulación completada',
    successText: 'Esto fue solo una simulación. Tus datos no se guardaron ni enviaron. Comparte tus comentarios sobre el formulario.',
    demoNote: 'Prototipo: no se guardaron ni enviaron datos.',
    eyebrow: 'RED DE COLABORACIÓN COIL', title: 'Encuentra tu próxima colaboración internacional',
    intro: 'Comparte información sobre tu docencia y tus intereses académicos. Tu perfil ayudará a otras personas registradas a descubrir oportunidades de colaboración.',
    identityTitle: 'Sobre ti', identityHelp: 'Cómo otras personas podrán reconocerte y ponerse en contacto contigo.',
    fullName: 'Nombre completo *', email: 'Correo electrónico institucional *', institution: 'Institución *', department: 'Unidad / departamento',
    country: 'País *', choose: 'Selecciona…', other: 'Otro', otherCountry: 'Indica el país *', technical: 'Técnica / profesional', levelHelp: 'Selecciona los niveles en los que enseñas. La formación técnica se distingue de las carreras tecnológicas de educación superior, incluidas en pregrado.', whatsapp: 'WhatsApp (opcional)',
    academicTitle: 'Áreas académicas', academicHelp: 'Selecciona grandes áreas y temas específicos de la clasificación COIL de la UFSM.',
    areasLegend: 'Áreas académicas generales *', multi: '(selecciona todas las que correspondan)', subjectsLegend: 'Temas / intereses académicos',
    subjectsHelp: 'Opcional: selecciona temas sugeridos o escribe tus propias palabras clave.', subjectSearch: 'Buscar temas…',
    ownSubjects: 'Otros temas / palabras clave', ownSubjectsPlaceholder: 'Ej.: Pensamiento computacional; Agricultura sostenible',
    teachingTitle: 'Docencia y colaboración', teachingHelp: 'Ayuda a otras personas a comprender tus contextos de enseñanza.',
    levelTitle: 'Niveles de enseñanza *', undergraduate: 'Pregrado', postgraduate: 'Postgrado',
    topics: 'Asignaturas o temas docentes (opcional)', topicsPlaceholder: 'Temas que podrías conectar mediante COIL',
    interests: 'Intereses de colaboración (opcional)', interestsPlaceholder: 'Ideas, proyectos o tipos de colaboración',
    consentTitle: 'Compartir tu perfil', consentHelp: 'Revisa cómo se utilizarán los datos de inscripción.',
    consentDescription: 'Tu nombre, institución, país, áreas académicas e intereses docentes podrán mostrarse a otras personas registradas para promover colaboraciones COIL. Tu correo estará disponible para contacto profesional. Se recopilará WhatsApp, pero no aparecerá en los resultados de matching. Este consentimiento no autoriza la publicación en un PDF público.',
    consentCheck: 'Acepto compartir la información indicada con otras personas registradas en COIL. *',
    timestampNote: 'La fecha de inscripción y el momento del consentimiento se registrarán automáticamente.',
    requiredNote: '* Campos obligatorios',

    matchingLink: 'Explorar colaboradores ↗',
    footer: 'COIL · Conectando docentes a través de fronteras',
    noSubjects: 'Selecciona un área o escribe un término de búsqueda.',
    noMatches: 'No se encontraron temas. Puedes escribir tus propias palabras clave.',
    errors: { required: 'Completa los campos obligatorios de identificación.', area: 'Selecciona al menos un área académica general.', level: 'Selecciona al menos un nivel de enseñanza.', consent: 'Acepta el uso compartido de datos indicado.', country: 'Indica el país.', email: 'Introduce un correo válido.', network: 'No se pudo enviar la inscripción. Comprueba la URL del servicio e inténtalo de nuevo.' },
    submitting: 'Enviando…'
  }
};

const AREA_LABELS = {
  agricultural_sciences: ['Ciências Agrárias', 'Agricultural Sciences', 'Ciencias Agrarias'],
  sciences_earth_sciences: ['Ciências Exatas e da Terra', 'Sciences and Earth Sciences', 'Ciencias Exactas y de la Tierra'],
  biological_sciences: ['Ciências Biológicas', 'Biological Sciences', 'Ciencias Biológicas'],
  human_sciences: ['Ciências Humanas', 'Human Sciences', 'Ciencias Humanas'],
  linguistics_literature_arts: ['Linguística, Letras e Artes', 'Linguistics, Literature and Arts', 'Lingüística, Literatura y Artes'],
  health_sciences: ['Ciências da Saúde', 'Health Sciences', 'Ciencias de la Salud'],
  applied_social_sciences: ['Ciências Sociais Aplicadas', 'Applied Social Sciences', 'Ciencias Sociales Aplicadas'],
  multidisciplinary: ['Multidisciplinar', 'Multidisciplinary', 'Multidisciplinar']
};

const state = {
  language: 'en',
  selectedSubjects: new Set()
};

const form = document.querySelector('#registrationForm');
const areaOptions = document.querySelector('#areaOptions');
const subjectOptions = document.querySelector('#subjectOptions');
const selectedSubjectsElement = document.querySelector('#selectedSubjects');
const subjectSearch = document.querySelector('#subjectSearch');
const countrySelect = document.querySelector('#country');

function translate(key) {
  return TRANSLATIONS[state.language][key] || TRANSLATIONS.en[key] || key;
}

function getAreaLabel(id) {
  const labels = AREA_LABELS[id];
  const index = { pt: 0, en: 1, es: 2 }[state.language];
  return labels ? labels[index] : id;
}

function getSubjectLabel(subject) {
  return SUBJECT_LABELS[subject]?.[state.language] || subject;
}

function renderCountries() {
  const selected = countrySelect.value;
  const locale = { pt: 'pt-BR', en: 'en', es: 'es' }[state.language];
  const names = new Intl.DisplayNames([locale], { type: 'region' });
  const localizedName = (code) => names.of(code.toUpperCase());
  const createOption = (code) => new Option(localizedName(code), code);
  const prioritized = ['br', 'cl'];
  const remaining = COUNTRY_CODES
    .map((code) => code.toLowerCase())
    .filter((code) => !prioritized.includes(code))
    .sort((a, b) => localizedName(a).localeCompare(localizedName(b), locale));

  countrySelect.replaceChildren(new Option(translate('choose'), ''));
  prioritized.forEach((code) => countrySelect.add(createOption(code)));
  const divider = new Option('──────────', '');
  divider.disabled = true;
  countrySelect.add(divider);
  remaining.forEach((code) => countrySelect.add(createOption(code)));
  countrySelect.value = selected;
}

function selectedAreas() {
  return [...form.querySelectorAll('input[name="academicAreas"]:checked')]
    .map((input) => input.value);
}

function setLanguage(language) {
  state.language = language;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = translate(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  });
  renderAreas();
  renderCountries();
  renderSubjects();
  renderSelectedSubjects();
  document.title = `${translate('academicTitle')} · COIL`;
}

function renderAreas() {
  const selected = new Set(selectedAreas());
  areaOptions.replaceChildren();

  for (const area of ACADEMIC_TAXONOMY) {
    const label = document.createElement('label');
    label.className = 'choice area-option';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = 'academicAreas';
    input.value = area.id;
    input.checked = selected.has(area.id);
    input.addEventListener('change', renderSubjects);
    const caption = document.createElement('span');
    caption.textContent = getAreaLabel(area.id);
    label.append(input, caption);
    areaOptions.append(label);
  }
}

function renderSubjects() {
  const areaIds = selectedAreas();
  const text = subjectSearch.value.trim().toLocaleLowerCase();
  const areas = ACADEMIC_TAXONOMY.filter((area) =>
    areaIds.length ? areaIds.includes(area.id) : Boolean(text)
  );
  const candidates = areas.flatMap((area) => area.subjects);
  const matches = [...new Set(candidates)].filter((subject) =>
    subject.toLocaleLowerCase().includes(text) ||
    getSubjectLabel(subject).toLocaleLowerCase().includes(text)
  );

  subjectOptions.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement('div');
    empty.className = 'subject-empty';
    empty.textContent = translate(areaIds.length || text ? 'noMatches' : 'noSubjects');
    subjectOptions.append(empty);
    return;
  }

  for (const subject of matches) {
    const label = document.createElement('label');
    label.className = 'choice subject-choice';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = state.selectedSubjects.has(subject);
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) state.selectedSubjects.add(subject);
      else state.selectedSubjects.delete(subject);
      renderSelectedSubjects();
    });
    const caption = document.createElement('span');
    caption.textContent = getSubjectLabel(subject);
    label.append(checkbox, caption);
    subjectOptions.append(label);
  }
}

function renderSelectedSubjects() {
  selectedSubjectsElement.replaceChildren();
  for (const subject of state.selectedSubjects) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = `${getSubjectLabel(subject)} ×`;
    chip.setAttribute('aria-label', `Remove ${getSubjectLabel(subject)}`);
    chip.addEventListener('click', () => {
      state.selectedSubjects.delete(subject);
      renderSubjects();
      renderSelectedSubjects();
    });
    selectedSubjectsElement.append(chip);
  }
}

function checkedValues(name) {
  return [...form.querySelectorAll(`input[name="${name}"]:checked`)]
    .map((input) => input.value);
}

function getPayload() {
  const data = new FormData(form);
  return {
    fullName: String(data.get('fullName') || '').trim(),
    email: String(data.get('email') || '').trim().toLowerCase(),
    institution: String(data.get('institution') || '').trim(),
    department: String(data.get('department') || '').trim(),
    country: String(data.get('country') || ''),
    whatsapp: String(data.get('whatsapp') || '').trim(),
    academicAreas: selectedAreas(),
    academicSubjects: [...state.selectedSubjects],
    additionalSubjects: String(data.get('additionalSubjects') || '').trim(),
    educationLevels: checkedValues('educationLevels'),
    teachingTopics: String(data.get('teachingTopics') || '').trim(),
    collaborationInterests: String(data.get('collaborationInterests') || '').trim(),
    consent: data.get('consent') === 'on',
    consentVersion: CONFIG.consentVersion,
    interfaceLanguage: state.language
  };
}

function validate(payload) {
  if (!payload.fullName || !payload.institution || !payload.email || !payload.country) return 'required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return 'email';
  if (!payload.academicAreas.length) return 'area';
  if (!payload.educationLevels.length) return 'level';
  if (!payload.consent) return 'consent';
  return '';
}

function showError(message) {
  const element = document.querySelector('#formMessage');
  element.hidden = false;
  element.textContent = message;
  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function submitRegistration(event) {
  event.preventDefault();

  // Review version: permit exploring every field without triggering validation,
  // sending data, or displaying a misleading success confirmation.
  if (REVIEW_ONLY) {
    const message = document.querySelector('#formMessage');
    message.hidden = false;
    message.classList.add('prototype-feedback');
    message.textContent = translate('prototypeClick');
    message.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const payload = getPayload();
  const validationError = validate(payload);
  if (validationError) {
    showError(translate('errors')[validationError]);
    return;
  }

  const button = document.querySelector('#submitButton');
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = translate('submitting');
  document.querySelector('#formMessage').hidden = true;

  try {
    let result = { success: true, demo: true };
    if (!REVIEW_ONLY && CONFIG.registrationEndpoint) {
      const response = await fetch(CONFIG.registrationEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'register', payload }),
        redirect: 'follow'
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      result = await response.json();
      if (!result.success) throw new Error(result.error || 'Submission failed');
    }

    form.hidden = true;
    const success = document.querySelector('#successPanel');
    success.hidden = false;
    document.querySelector('#demoNote').hidden = !result.demo;
    const matchingLink = document.querySelector('#matchingLink');
    if (!REVIEW_ONLY && CONFIG.matchingPageUrl) {
      const url = new URL(CONFIG.matchingPageUrl, window.location.href);
      url.searchParams.set('email', payload.email);
      matchingLink.href = url.href;
      matchingLink.hidden = false;
    }
    success.focus();
  } catch (error) {
    console.error('COIL registration error:', error);
    showError(translate('errors').network);
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}

for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
}
subjectSearch.addEventListener('input', renderSubjects);
form.addEventListener('submit', submitRegistration);
setLanguage('pt');
