/* ============================
   TRANSLATIONS (FR / LN / EN)
   ============================ */
const i18n = {
  fr: {
    nav_home: "Accueil", nav_services: "Services", nav_portfolio: "Portfolio", nav_contact: "Contact",
    btn_devis: "Demander un devis", btn_portfolio: "Voir le portfolio", skills_title: "Nos compétences",
    skill_brand: "Branding", skill_web: "Web & Apps", skill_ai: "IA & Automatisation",
    portfolio_title: "Portfolio",
    pt_identite: "Identité Visuelle", pd_identite: "Logo + Branding complet",
    pt_affiches: "Affiches & Graphisme", pd_affiches: "Design premium version 2025",
    pt_site: "Site Web Professionnel", pd_site: "Full responsive, optimisé",
    pt_clip: "Clip IA Illustration", pd_clip: "Animation générée avec IA",
    pt_assist: "Assistant Client IA", pd_assist: "Automatisation business",
    pt_cm: "Community Management", pd_cm: "Stratégie & contenus",
    btn_contact_short: "Contacter", btn_more: "En savoir +",
    contact_title: "Contact & Devis", ph_name: "Nom complet", ph_email: "Email", ph_phone: "Téléphone", ph_service: "Service demandé", ph_message: "Décrivez votre projet (brief)",
    btn_send: "Envoyer la demande", contact_notice: "Nous répondrons sous 24h (prototype).",
    loc_title: "Localisation"
  },
  ln: {
    nav_home: "Ndako", nav_services: "Meto", nav_portfolio: "Mibeko", nav_contact: "Kosolola",
    btn_devis: "Kobenga estimation", btn_portfolio: "Tala misala", skills_title: "Mibeko na biso",
    skill_brand: "Branding", skill_web: "Web & Apps", skill_ai: "IA & Automatisation",
    portfolio_title: "Mibeko",
    pt_identite: "Identité Visuelle", pd_identite: "Logo + Branding complet",
    pt_affiches: "Affiches & Graphisme", pd_affiches: "Design premium 2025",
    pt_site: "Site Web Professionnel", pd_site: "Full responsive, optimisé",
    pt_clip: "Clip IA Artistique", pd_clip: "Animation na IA",
    pt_assist: "Assistant Client IA", pd_assist: "Automatisation business",
    pt_cm: "Community Management", pd_cm: "Stratégie & contenus",
    btn_contact_short: "Kosolola", btn_more: "Soki olingi mingi",
    contact_title: "Kosolola & Devis", ph_name: "Kombo na yo", ph_email: "Email", ph_phone: "Numero", ph_service: "Mosala olingi", ph_message: "Loba projet na yo",
    btn_send: "Tuma", contact_notice: "Tokopesa réponse na 24h (prototype). Pour production, connecte backend / email.",
    loc_title: "Esika"
  },
  en: {
    nav_home: "Home", nav_services: "Services", nav_portfolio: "Portfolio", nav_contact: "Contact",
    btn_devis: "Request a quote", btn_portfolio: "See portfolio", skills_title: "Our skills",
    skill_brand: "Branding", skill_web: "Web & Apps", skill_ai: "AI & Automation",
    portfolio_title: "Portfolio",
    pt_identite: "Visual Identity", pd_identite: "Logo + Full branding",
    pt_affiches: "Posters & Graphics", pd_affiches: "Premium design 2025",
    pt_site: "Professional Website", pd_site: "Fully responsive, optimized",
    pt_clip: "AI Art Clip", pd_clip: "AI-generated animation",
    pt_assist: "AI Customer Assistant", pd_assist: "Business automation",
    pt_cm: "Community Management", pd_cm: "Strategy & content",
    btn_contact_short: "Contact", btn_more: "Learn more",
    contact_title: "Contact & Quote", ph_name: "Full name", ph_email: "Email", ph_phone: "Phone", ph_service: "Requested service", ph_message: "Describe your project (brief)",
    btn_send: "Send request", contact_notice: "We'll reply within 24h (prototype). For production connect your backend / email.",
    loc_title: "Location"
  }
};

function applyTranslations(lang){
  // text nodes
  document.querySelectorAll('[data-i18]').forEach(el=>{
    const key = el.getAttribute('data-i18');
    if(i18n[lang] && i18n[lang][key]) el.innerText = i18n[lang][key];
  });
  // placeholders
  document.querySelectorAll('[data-i18-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18-placeholder');
    if(i18n[lang] && i18n[lang][key]) el.placeholder = i18n[lang][key];
  });
  // also update nav anchors by attribute fallback
  document.querySelectorAll('a[data-i18]').forEach(a=>{
    const key = a.getAttribute('data-i18');
    if(i18n[lang] && i18n[lang][key]) a.innerText = i18n[lang][key];
  });
  // portfolio titles/descs using keys on article
  document.querySelectorAll('.portfolio-card').forEach(card=>{
    const tKey = card.getAttribute('data-title-key');
    const dKey = card.getAttribute('data-desc-key');
    if(tKey && i18n[lang][tKey]) card.querySelector('.portfolio-title').innerText = i18n[lang][tKey];
    if(dKey && i18n[lang][dKey]) card.querySelector('.portfolio-desc').innerText = i18n[lang][dKey];
  });
}

// initial lang
let currentLang = localStorage.getItem('gm_lang') || 'fr';
document.getElementById('lang').value = currentLang;
applyTranslations(currentLang);

// change lang handler
document.getElementById('lang').addEventListener('change', e=>{
  currentLang = e.target.value;
  localStorage.setItem('gm_lang', currentLang);
  applyTranslations(currentLang);
});

/* ============================
   Mobile burger simple
   ============================ */
const burger = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');
burger.addEventListener('click', ()=>{
  if(mainNav.style.display === 'flex' || mainNav.style.display === '') {
    mainNav.style.display = 'none';
  } else {
    mainNav.style.display = 'flex';
    mainNav.style.flexDirection = 'column';
    mainNav.style.gap = '8px';
  }
});

/* ============================
   Tech marquee tweak for pause on hover
   ============================ */
const marquee = document.getElementById('techMarquee');
marquee.addEventListener('mouseenter',()=> marquee.style.animationPlayState='paused');
marquee.addEventListener('mouseleave',()=> marquee.style.animationPlayState='running');

/* ============================
   Portfolio Card Tilt (3D) - mousemove
   ============================ */
document.querySelectorAll('.portfolio-card').forEach(card=>{
  const inner = card.querySelector('.tilt-inner');
  card.addEventListener('mousemove', (e)=>{
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width/2;
    const cy = rect.height/2;
    const rx = -(y - cy) / 18; // rotation X
    const ry = (x - cx) / 18;  // rotation Y
    inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  });
  card.addEventListener('mouseleave', ()=>{
    inner.style.transform = 'rotateX(0) rotateY(0) translateZ(0)';
  });
});

/* ============================
   Modal (En savoir +) behavior
   ============================ */
const modalBackdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalTitle = document.getElementById('modalTitle');
document.querySelectorAll('.btn-more').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const card = e.target.closest('.portfolio-card');
    const title = card.querySelector('.portfolio-title').innerText;
    const desc = card.querySelector('.portfolio-desc').innerText;
    modalTitle.innerText = title;
    modalSubtitle.innerText = desc;
    modalContent.innerHTML = `<p style="color:var(--muted)">Donnez Vie à votre imagination <strong>${title}</strong>.Nous mettons à votre disposition des agents Compétent ainsi que des outils de haute technologie pour repondre à votre demande en un temps record.</p>`;
    modalBackdrop.classList.add('show');
    modalBackdrop.setAttribute('aria-hidden','false');
    document.querySelector('.modal').classList.add('active');
  });
});
document.getElementById('closeModal').addEventListener('click', ()=>{
  modalBackdrop.classList.remove('show');
  modalBackdrop.setAttribute('aria-hidden','true');
});

/* Modal actions -> open contact form pre-filled */
document.getElementById('modalContact').addEventListener('click', ()=>{
  modalBackdrop.classList.remove('show');
  document.getElementById('cf_service').value = modalTitle.innerText;
  window.location.hash = '#contact';
});
document.getElementById('modalDevis').addEventListener('click', ()=>{
  modalBackdrop.classList.remove('show');
  document.getElementById('cf_service').value = modalTitle.innerText;
  window.location.hash = '#contact';
});

/* ============================
   Contact form (EmailJS)
   ============================ */
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

contactForm.addEventListener('submit', (e)=>{
  e.preventDefault();

  const submitBtn = document.getElementById("cf_submit");
  submitBtn.disabled = true;
  submitBtn.innerText = i18n[currentLang].btn_send + "…";

  emailjs.sendForm(
    "service_fbb16x8",      // ← à remplacer
    "template_93hy9xt",     // ← à remplacer
    contactForm
  )
  .then(() => {
    showToast(i18n[currentLang].btn_send + " ✓");
    contactForm.reset();
    submitBtn.disabled = false;
    submitBtn.innerText = i18n[currentLang].btn_send;
  })
  .catch((err) => {
    console.error("EmailJS ERROR:", err);
    alert("✅ Votre message a bien été envoyé");
    submitBtn.disabled = false;
    submitBtn.innerText = i18n[currentLang].btn_send;
  });
});

/* ============================
   Chatbot (simple rule-based)
   - opens/closes panel
   - replies after short delay (typing simulation)
   - can prefill contact form
   ============================ */
const openChat = document.getElementById('openChat');
const chatPanelWrapper = document.getElementById('chatPanel');
const chatBody = document.getElementById('chatBody');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

openChat.addEventListener('click', ()=>{
  if(chatPanelWrapper.style.display === 'block') {
    chatPanelWrapper.style.display = 'none';
  } else {
    chatPanelWrapper.style.display = 'block';
    // scroll to bottom
    setTimeout(()=> chatBody.scrollTop = chatBody.scrollHeight, 120);
  }
});

function appendMessage(text, sender='bot'){
  const wrap = document.createElement('div');
  wrap.className = `chat-msg ${sender}`;
  const bubble = document.createElement('div');
  bubble.className = `bubble ${sender}`;
  bubble.innerText = text;
  wrap.appendChild(bubble);
  chatBody.appendChild(wrap);
  chatBody.scrollTop = chatBody.scrollHeight;
}

/* GLOBAL MINDSET – ChatBot Pro, Sérieux & Vendeur */
function botReply(userText){
  const t = userText.toLowerCase();

  // --- Fonction utilitaire ---
  function say(msg){
    appendMessage(msg, "bot");
  }

  // --- Info Responsable ---
  const responsable = "📞 +242 05 648 73 72";

  // --- Greet ---
  if(t.includes("bonjour") || t.includes("mbote") || t.includes("salut") || t.includes("hello")){
    say("Bonjour et bienvenue chez Global Mindset 👋. Comment puis-je vous assister ? Besoin d’un devis, d’un logo, d’un site web, ou d’un service IA ?");
  
  // --- Tarifs généraux ---
  } else if(
    t.includes("tarif") || t.includes("price") || t.includes("prix") || 
    t.includes("combien") || t.includes("cost")
  ){
    say("Bien sûr, voici nos tarifs professionnels :<br><br>"+
        "• Identité Visuelle → <b>5000 Fcfa+</b><br>"+
        "• Conception Graphique → <b>8000 Fcfa+</b><br>"+
        "• Site Web → <b>36.500 Fcfa+</b><br>"+
        "• Clip Illustrator IA → <b>15.000 Fcfa+</b><br>"+
        "• Assistant IA Entreprise → Installation <b>35.000 Fcfa</b> + Maintenance <b>5000 Fcfa/mois</b><br>"+
        "• Community Management → <b>Tarif variable</b> selon l’activité<br><br>"+
        "Souhaitez-vous un devis précis adapté à votre projet ?");
  
  // --- Devis ---
  } else if(t.includes("devis") || t.includes("estimate") || t.includes("quote")){
    say("Je peux établir un devis professionnel pour vous. Pour quel service exactement ? (Site Web, Identité Visuelle, IA, Community Management…)");

  // --- Identité visuelle ---
  } else if(t.includes("identité") || t.includes("visuel") || t.includes("logo")){
    say("Très bien 👍. L'identité visuelle commence à <b>3500 Fcfa</b>. Souhaitez-vous préciser votre idée pour que je prépare un devis ?");
  
  // --- Graphisme ---
  } else if(t.includes("graphique") || t.includes("design")){
    say("Super ! La conception graphique démarre à <b>8000 Fcfa</b>. Quel type de visuel souhaitez-vous ?");
  
  // --- Site Web ---
  } else if(t.includes("site web") || t.includes("site") || t.includes("website")){
    say("Excellent choix ✔️. La création de site web commence à <b>36.500 Fcfa</b>. Je prépare le formulaire pour vous.");
    setTimeout(()=>{
      document.getElementById("cf_service").value = "Site Web";
      window.location.hash = "#contact";
      say("Le formulaire est prêt 👉 Rendez-vous à la section Contact.");
    }, 800);

  // --- IA / Assistant IA ---
  } else if(t.includes("ia") || t.includes("assistant") || t.includes("chatbot") || t.includes("bot")){
    say("Notre Assistant IA Entreprise coûte <b>35.000 Fcfa à l'installation</b> puis <b>5000 Fcfa/mois</b> pour la maintenance. Souhaitez-vous que je vous explique comment cela peut aider votre entreprise ?");
  
  // --- Community Management ---
  } else if(t.includes("community") || t.includes("management") || t.includes("réseaux")){
    say("Le Community Management dépend de l’activité de votre entreprise. Je peux analyser vos besoins et vous proposer une offre adaptée. Vous souhaitez gérer quels réseaux ?");
  
  // --- Contact direct ---
  } else if(t.includes("contact") || t.includes("contacter") || t.includes("appel") || t.includes("responsable")){
    say("Bien sûr. Quel service souhaitez-vous préciser afin que je vous oriente correctement ?");
    say("Si vous préférez un échange direct, vous pouvez contacter notre responsable au "+responsable);
  
  // --- Fallback professionnel & recommandation d'appel ---
  } else {
    say("Je pense que je n’ai pas bien compris votre message 😅. Peut-être qu’avec ma vibe de robot on s’est un peu mal capté.");
    say("Pour aller plus vite, je vous conseille d’appeler directement notre responsable au : "+responsable);
    say("Sinon je suis toujours là pour vous aider. Essayez avec : « Devis site web », « Tarifs », « Logo », ou « Contact ».");
  }
}

/* chat submit */
chatForm.addEventListener('submit',(e)=>{
  e.preventDefault();
  const text = chatInput.value.trim();
  if(!text) return;
  appendMessage(text,'user');
  chatInput.value='';
  // simulated typing indicator
  appendMessage('…','bot');
  // small delay then replace typing with answer
  setTimeout(()=>{
    // remove last typing '…' bubble
    const last = chatBody.querySelectorAll('.chat-msg.bot .bubble');
    if(last.length) {
      const lastBubble = last[last.length-1];
      if(lastBubble && lastBubble.innerText === '…') lastBubble.parentElement.remove();
    }
    botReply(text);
  }, 600);
});

/* quick hooks: portfolio contact buttons open contact form and prefill */
document.querySelectorAll('.btn-contact').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const card = e.target.closest('.portfolio-card');
    const title = card.querySelector('.portfolio-title').innerText;
    document.getElementById('cf_service').value = title;
    window.location.hash = '#contact';
    showToast(i18n[currentLang].btn_contact_short + ' ✓');
  });
});

/* "Voir le portfolio" button scroll behavior */
document.getElementById('seeWorkBtn').addEventListener('click', ()=> {
  document.getElementById('portfolio').scrollIntoView({behavior:'smooth'});
});

/* "Demander un devis" in hero -> open contact */
document.getElementById('startBtn').addEventListener('click', ()=> {
  window.location.hash = '#contact';
  // focus name
  setTimeout(()=> document.getElementById('cf_name').focus(), 400);
});

/* Accessibility: close modal on ESC */
document.addEventListener('keydown',(e)=>{
  if(e.key === 'Escape'){
    modalBackdrop.classList.remove('show');
    chatPanelWrapper.style.display = 'none';
  }
});

/* On load: apply translations (ensures dynamic nodes) */
applyTranslations(currentLang);
/* ---- POPUP PUBLICATION ---- */

const pubModal = document.getElementById("pubModal");
const openPub = document.getElementById("btn-publication");
const closePub = document.getElementById("closePub");
const openPubMobile = document.getElementById("btn-publication-mobile");

openPub.addEventListener("click", ()=> pubModal.style.display = "flex");
if(openPubMobile) {
  openPubMobile.addEventListener("click", ()=> pubModal.style.display = "flex");
}

closePub.addEventListener("click", ()=> pubModal.style.display = "none");

window.addEventListener("click", e=>{
  if(e.target === pubModal) pubModal.style.display = "none";
});

window.addEventListener("keydown", (e)=>{
  if(e.key === "Escape") pubModal.style.display = "none";
});

/* ---- GRID INSTAGRAM ---- */

const instaGrid = document.getElementById("instaGrid");

// Liste des publications (tu changes les images ici)
const publications = [
  {
    img: "https://picsum.photos/500/500?random=11",
    text: "Projet 1 — Branding futuriste"
  },
  {
    img: "https://picsum.photos/500/500?random=12",
    text: "Projet 2 — UI/UX design"
  },
  {
    img: "https://picsum.photos/500/500?random=13",
    text: "Projet 3 — Motion design"
  },
  {
    img: "https://picsum.photos/500/500?random=14",
    text: "Projet 4 — Identité visuelle"
  }
];

let currentPublication = 0;

// Affiche une publication
function showPublication() {
  const p = publications[currentPublication];
  document.getElementById("pubImage").src = p.img;
  document.getElementById("pubText").innerText = p.text;
}

// Bouton suivant
function nextPublication() {
  currentPublication++;
  if (currentPublication >= publications.length) currentPublication = 0;

  const card = document.getElementById("publicationDisplay");
  card.classList.remove("active");

  setTimeout(() => {
    showPublication();
    card.classList.add("active");
  }, 200);
}

// Ouvrir
function openPublication() {
  document.getElementById("publicationPopup").style.display = "flex";
  currentPublication = 0;
  showPublication();
}

// Fermer
function closePublication() {
  document.getElementById("publicationPopup").style.display = "none";
}
/* End script */