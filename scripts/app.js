// Target date: Next upcoming April 17 at 11:30 AM
function getNextApril17() {
  const now = new Date();
  let year = now.getFullYear();
  let candidate = new Date(year, 3, 17, 11, 30, 0); // Month 3 = April
  if (candidate.getTime() <= now.getTime()) {
    candidate = new Date(year + 1, 3, 17, 11, 30, 0);
  }
  return candidate.getTime();
}

const WEDDING_DATE_MS = getNextApril17();

function updateCountdown() {
  const diff = Math.max(0, WEDDING_DATE_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMinutes = document.getElementById('cd-minutes');
  const elSeconds = document.getElementById('cd-seconds');

  if (elDays) elDays.textContent = String(days).padStart(2, '0');
  if (elHours) elHours.textContent = String(hours).padStart(2, '0');
  if (elMinutes) elMinutes.textContent = String(minutes).padStart(2, '0');
  if (elSeconds) elSeconds.textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Multilingual dictionary (Default: English)
const i18n = {
  en: {
    nav_home: 'Home',
    nav_details: 'Details',
    nav_schedule: 'Schedule',
    nav_travel: 'Travel',
    nav_rsvp: 'RSVP',
    hero_families: 'Together with their families',
    hero_invite: 'We joyfully invite you to celebrate our wedding',
    hero_cta: 'Explore Details',
    countdown_title: 'Counting down to April 17',
    cd_days: 'Days',
    cd_hours: 'Hours',
    cd_minutes: 'Minutes',
    cd_seconds: 'Seconds',
    details_eyebrow: 'When & Where',
    details_title: 'Ceremony & Reception',
    ceremony_title: 'Civil Ceremony',
    reception_title: 'Reception & Dinner',
    btn_maps: 'Open in Google Maps',
    dresscode_label: 'Dress Code',
    dresscode_value: 'Garden Chic · Sage, Beige & Soft Lavender Accents',
    schedule_eyebrow: 'Order of Events',
    schedule_title: 'Day Schedule',
    tl_1_title: 'Guest Arrival',
    tl_1_desc: 'Welcome greetings before the ceremony begins.',
    tl_2_title: 'Civil Ceremony',
    tl_2_desc: 'Exchanging vows surrounded by family and friends.',
    tl_3_title: 'Aperitivo & Bites',
    tl_3_desc: 'Champagne toast, candid photos, and light bites.',
    tl_4_title: 'Wedding Dinner',
    tl_4_desc: 'A relaxed, joyful meal shared together.',
    tl_5_title: 'Music & Dancing',
    tl_5_desc: 'Celebrating on the dance floor until evening.',
    travel_eyebrow: 'Getting There',
    travel_title: 'Travel & Venue Notes',
    travel_1_title: 'By Train',
    travel_1_desc: 'Regional trains connect Roma Termini to Colleferro-Segni-Paliano in roughly 40–50 minutes.',
    travel_2_title: 'Where to Stay',
    travel_2_desc: 'Boutique hotels and B&Bs are available near Colleferro and along the Castelli Romani hills.',
    travel_3_title: 'Good to Know',
    travel_3_desc: 'April mornings can be crisp—bring a light layer for the courtyard and evening toast.',
    rsvp_eyebrow: 'Kindly Reply',
    rsvp_title: 'RSVP',
    rsvp_subtitle: 'Please let us know if you will celebrate with us on April 17.',
    form_name: 'Full name *',
    form_contact: 'Email or WhatsApp *',
    form_attendance: 'Will you attend? *',
    opt_yes: 'Joyfully accepts',
    opt_no: 'Regretfully declines',
    form_guests: 'Number of guests',
    form_diet: 'Dietary restrictions or allergies',
    form_song: 'Song request for the dance floor',
    form_submit: 'Confirm Attendance',
    confirm_title: 'Thank you for confirming!',
    confirm_desc: 'Your response has been saved. We cannot wait to celebrate on April 17!',
    confirm_edit: 'Submit another response',
  },
  it: {
    nav_home: 'Home',
    nav_details: 'Dettagli',
    nav_schedule: 'Programma',
    nav_travel: 'Viaggio',
    nav_rsvp: 'RSVP',
    hero_families: 'Insieme alle loro famiglie',
    hero_invite: 'Siamo felici di invitarvi a celebrare il nostro matrimonio',
    hero_cta: 'Scopri i dettagli',
    countdown_title: 'Conto alla rovescia al 17 aprile',
    cd_days: 'Giorni',
    cd_hours: 'Ore',
    cd_minutes: 'Minuti',
    cd_seconds: 'Secondi',
    details_eyebrow: 'Quando e dove',
    details_title: 'Cerimonia e Ricevimento',
    ceremony_title: 'Cerimonia Civile',
    reception_title: 'Ricevimento e Cena',
    btn_maps: 'Apri su Google Maps',
    dresscode_label: 'Dress Code',
    dresscode_value: 'Garden Chic · Toni salvia, beige e lavanda',
    schedule_eyebrow: 'Itinerario',
    schedule_title: 'Programma della Giornata',
    tl_1_title: 'Arrivo degli ospiti',
    tl_1_desc: 'Accoglienza prima dell’inizio della cerimonia.',
    tl_2_title: 'Cerimonia Civile',
    tl_2_desc: 'Lo scambio delle promesse con famiglia e amici.',
    tl_3_title: 'Aperitivo',
    tl_3_desc: 'Brindisi, foto spontanee e stuzzichini.',
    tl_4_title: 'Cena di nozze',
    tl_4_desc: 'Un momento conviviale e rilassato.',
    tl_5_title: 'Musica e balli',
    tl_5_desc: 'Festa in pista fino a sera.',
    travel_eyebrow: 'Come arrivare',
    travel_title: 'Viaggio e Info Utili',
    travel_1_title: 'In treno',
    travel_1_desc: 'Treni regionali collegano Roma Termini a Colleferro in circa 40–50 minuti.',
    travel_2_title: 'Dove dormire',
    travel_2_desc: 'Hotel e B&B disponibili vicino a Colleferro e ai Castelli Romani.',
    travel_3_title: 'Da sapere',
    travel_3_desc: 'Ad aprile l’aria può essere fresca: porta una giacca leggera.',
    rsvp_eyebrow: 'Conferma',
    rsvp_title: 'RSVP',
    rsvp_subtitle: 'Facci sapere se festeggerai con noi il 17 aprile.',
    form_name: 'Nome completo *',
    form_contact: 'Email o WhatsApp *',
    form_attendance: 'Parteciperai? *',
    opt_yes: 'Sì, con piacere',
    opt_no: 'Purtroppo no',
    form_guests: 'Numero di ospiti',
    form_diet: 'Allergie o intolleranze',
    form_song: 'Canzone per la pista',
    form_submit: 'Conferma presenza',
    confirm_title: 'Grazie per la conferma!',
    confirm_desc: 'La tua risposta è stata salvata. Non vediamo l’ora di festeggiare il 17 aprile!',
    confirm_edit: 'Invia un’altra risposta',
  },
  es: {
    nav_home: 'Inicio',
    nav_details: 'Detalles',
    nav_schedule: 'Programa',
    nav_travel: 'Viaje',
    nav_rsvp: 'RSVP',
    hero_families: 'Junto a sus familias',
    hero_invite: 'Nos alegra invitarte a celebrar nuestra boda',
    hero_cta: 'Ver detalles',
    countdown_title: 'Cuenta regresiva al 17 de abril',
    cd_days: 'Días',
    cd_hours: 'Horas',
    cd_minutes: 'Minutos',
    cd_seconds: 'Segundos',
    details_eyebrow: 'Cuándo y dónde',
    details_title: 'Ceremonia y Recepción',
    ceremony_title: 'Ceremonia Civil',
    reception_title: 'Recepción y Cena',
    btn_maps: 'Abrir en Google Maps',
    dresscode_label: 'Código de vestimenta',
    dresscode_value: 'Garden Chic · Tonos salvia, beige y lavanda',
    schedule_eyebrow: 'Itinerario',
    schedule_title: 'Programa del Día',
    tl_1_title: 'Llegada de invitados',
    tl_1_desc: 'Bienvenida antes de comenzar la ceremonia.',
    tl_2_title: 'Ceremonia Civil',
    tl_2_desc: 'Intercambio de votos rodeados de familia y amigos.',
    tl_3_title: 'Aperitivo',
    tl_3_desc: 'Brindis, fotos espontáneas y bocadillos.',
    tl_4_title: 'Cena de boda',
    tl_4_desc: 'Una comida relajada y alegre para compartir juntos.',
    tl_5_title: 'Música y baile',
    tl_5_desc: 'Celebrando en la pista hasta la noche.',
    travel_eyebrow: 'Cómo llegar',
    travel_title: 'Viaje e Información',
    travel_1_title: 'En tren',
    travel_1_desc: 'Los trenes regionales conectan Roma Termini con Colleferro en unos 40–50 minutos.',
    travel_2_title: 'Dónde hospedarse',
    travel_2_desc: 'Hoteles y B&B disponibles cerca de Colleferro y los Castelli Romani.',
    travel_3_title: 'Para tener en cuenta',
    travel_3_desc: 'Las mañanas de abril pueden ser frescas; lleva una chaqueta ligera.',
    rsvp_eyebrow: 'Confirmación',
    rsvp_title: 'RSVP',
    rsvp_subtitle: 'Avísanos si celebrarás con nosotros el 17 de abril.',
    form_name: 'Nombre completo *',
    form_contact: 'Correo o WhatsApp *',
    form_attendance: '¿Asistirás? *',
    opt_yes: 'Sí, con mucho gusto',
    opt_no: 'Lamentablemente no',
    form_guests: 'Número de invitados',
    form_diet: 'Restricciones alimentarias o alergias',
    form_song: 'Canción para la pista de baile',
    form_submit: 'Confirmar asistencia',
    confirm_title: '¡Gracias por confirmar!',
    confirm_desc: 'Tu respuesta se guardó. ¡Qué ganas de celebrar el 17 de abril!',
    confirm_edit: 'Enviar otra respuesta',
  },
};

let currentLang = 'en';

function setLanguage(lang) {
  if (!i18n[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

// Scroll reveal animation (fallback included so sections never stay stuck invisible)
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}

// ===== CONFIGURACIÓN DE GOOGLE FORMS =====
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeO4i0yYoUA8YC_UzUI3T6NKb3RvH4NOPvnhSu5PwWBhJ1bUg/formResponse';

const FORM_FIELDS = {
  name: 'entry.11363569',       // Full name
  contact: 'entry.1628244989',    // Email or WhatsApp
  attendance: 'entry.1691222387', // Will you attend?
  diet: 'entry.1233784543',       // Dietary restrictions or allergies
  guests: 'entry.189010323',     // Number of guests
  song: 'entry.1077639395',       // Song request
};

// RSVP form handling (conectado a Google Forms)
const rsvpForm = document.getElementById('rsvp-form');
const rsvpConfirmation = document.getElementById('rsvp-confirmation');
const rsvpSummary = document.getElementById('rsvp-summary');

if (rsvpForm) {
  rsvpForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = rsvpForm.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '...';
    }

    const name = (document.getElementById('rsvp-name')?.value || '').trim();
    const contact = (document.getElementById('rsvp-contact')?.value || '').trim();
    const attendance = document.getElementById('rsvp-attendance')?.value || 'yes';
    const guests = document.getElementById('rsvp-guests')?.value || '1';
    const diet = (document.getElementById('rsvp-diet')?.value || '').trim() || '—';
    const song = (document.getElementById('rsvp-song')?.value || '').trim() || '—';

    const statusLabel = attendance === 'yes' ? i18n[currentLang].opt_yes : i18n[currentLang].opt_no;

    const formData = new URLSearchParams();
    formData.append(FORM_FIELDS.name, name);
    formData.append(FORM_FIELDS.contact, contact);
    formData.append(FORM_FIELDS.attendance, statusLabel);
    formData.append(FORM_FIELDS.diet, diet);
    formData.append(FORM_FIELDS.guests, guests);
    formData.append(FORM_FIELDS.song, song);

    try {
      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData,
      });

      if (rsvpSummary) {
        rsvpSummary.innerHTML = `
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Contact:</strong> ${escapeHtml(contact)}</p>
          <p><strong>Status:</strong> ${escapeHtml(statusLabel)}</p>
          <p><strong>Guests:</strong> ${escapeHtml(guests)}</p>
          <p><strong>Dietary:</strong> ${escapeHtml(diet)}</p>
          <p><strong>Song:</strong> ${escapeHtml(song)}</p>
        `;
      }

      rsvpForm.classList.add('hidden');
      if (rsvpConfirmation) rsvpConfirmation.classList.remove('hidden');
      showToast('RSVP sent!');
    } catch (err) {
      console.error('Error enviando RSVP:', err);
      showToast('Error sending RSVP. Try again.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}

function resetRsvp() {
  if (!rsvpForm || !rsvpConfirmation) return;
  rsvpForm.reset();
  rsvpConfirmation.classList.add('hidden');
  rsvpForm.classList.remove('hidden');
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[m]));
}

// Quick Edit Modal
function toggleEditor() {
  const modal = document.getElementById('editor-modal');
  if (!modal) return;
  const isOpening = modal.classList.contains('hidden');
  if (isOpening) {
    document.getElementById('edit-names').value = document.getElementById('display-names').innerText.replace(/\s+/g, ' ').trim();
    document.getElementById('edit-date').value = document.getElementById('display-date').innerText.trim();
    document.getElementById('edit-photo').value = document.getElementById('couple-photo').getAttribute('src');
    document.getElementById('edit-location').value = document.getElementById('display-location').innerText.trim();
    document.getElementById('edit-ceremony-time').value = document.getElementById('display-ceremony-time').innerText.trim();
    document.getElementById('edit-ceremony-venue').value = document.getElementById('display-ceremony-venue').innerText.trim();
    document.getElementById('edit-ceremony-address').value = document.getElementById('display-ceremony-address').innerText.trim();
    document.getElementById('edit-reception-time').value = document.getElementById('display-reception-time').innerText.trim();
    document.getElementById('edit-reception-venue').value = document.getElementById('display-reception-venue').innerText.trim();
    document.getElementById('edit-reception-address').value = document.getElementById('display-reception-address').innerText.trim();
  }
  modal.classList.toggle('hidden');
}

function applyEdits() {
  const names = document.getElementById('edit-names').value.trim();
  const date = document.getElementById('edit-date').value.trim();
  const photo = document.getElementById('edit-photo').value.trim();
  const location = document.getElementById('edit-location').value.trim();
  const cTime = document.getElementById('edit-ceremony-time').value.trim();
  const cVenue = document.getElementById('edit-ceremony-venue').value.trim();
  const cAddr = document.getElementById('edit-ceremony-address').value.trim();
  const rTime = document.getElementById('edit-reception-time').value.trim();
  const rVenue = document.getElementById('edit-reception-venue').value.trim();
  const rAddr = document.getElementById('edit-reception-address').value.trim();

  if (names) {
    const parts = names.split('&').map((p) => p.trim());
    document.getElementById('display-names').innerHTML = parts.length === 2
      ? `${escapeHtml(parts[0])} <span class="italic text-lavender">&</span> ${escapeHtml(parts[1])}`
      : escapeHtml(names);
    document.getElementById('footer-names').textContent = `With love, ${names}`;
    if (parts.length === 2 && parts[0][0] && parts[1][0]) {
      document.getElementById('header-monogram').textContent = `${parts[0][0].toUpperCase()} & ${parts[1][0].toUpperCase()}`;
    }
  }
  if (date) document.getElementById('display-date').textContent = date;
  if (photo) document.getElementById('couple-photo').setAttribute('src', photo);
  if (location) document.getElementById('display-location').textContent = location;
  if (cTime) document.getElementById('display-ceremony-time').textContent = cTime;
  if (cVenue) document.getElementById('display-ceremony-venue').textContent = cVenue;
  if (cAddr) document.getElementById('display-ceremony-address').textContent = cAddr;
  if (rTime) document.getElementById('display-reception-time').textContent = rTime;
  if (rVenue) document.getElementById('display-reception-venue').textContent = rVenue;
  if (rAddr) document.getElementById('display-reception-address').textContent = rAddr;

  toggleEditor();
  showToast('Changes applied');
}

function downloadHTML() {
  const html = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'index.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Downloaded index.html');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2600);
}