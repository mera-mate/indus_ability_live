/* eslint-disable no-unused-vars */
const CHAT_QUICK_PROMPTS = [
  'What is SDA?',
  'Am I eligible?',
  'Browse properties',
  'Talk to a specialist',
];

const CHAT_INTENTS = [
  { keys: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'], reply: "Hello! I'm Indus AI — your SDA housing assistant. Ask me about eligibility, properties, design categories, or how to get started." },
  { keys: ['thank', 'thanks', 'cheers'], reply: "You're welcome! If you need anything else about SDA housing, I'm here — or our team can help at <a href=\"contact.html\" class=\"chat-link\">contact</a>." },
  { keys: ['human', 'person', 'call', 'phone', 'speak', 'talk to'], reply: 'Our housing specialists are available Mon–Fri 8:30am–5:30pm AEST.<br><br><a href="tel:+61493902505" class="chat-link">📞 0493 902 505</a><br><a href="mailto:info@indusability.com" class="chat-link">✉ Info@indusability.com</a><br><a href="contact.html" class="chat-link">Send an enquiry →</a>' },
  { keys: ['email', 'mail'], reply: 'Email us at <a href="mailto:info@indusability.com" class="chat-link">Info@indusability.com</a> — we respond within one business day. Or use the <a href="contact.html" class="chat-link">enquiry form</a>.' },
  { keys: ['property', 'properties', 'home', 'house', 'vacancy', 'available'], reply: 'Browse our certified SDA portfolio across VIC, NSW, QLD, SA & WA — with real photos and floor plans.<br><br><a href="sda-properties.html" class="chat-link">View all properties →</a>' },
  { keys: ['eligib', 'qualify', 'assessment', 'ndia', 'plan'], reply: 'SDA is for NDIS participants with extreme functional impairment or very high support needs. An OT assessment is usually the starting point.<br><br><a href="eligibility.html" class="chat-link">Eligibility pathway →</a>' },
  { keys: ['sil', 'support worker', 'provider'], reply: 'SDA funds the home; SIL funds daily support. They are separate — you choose your own SIL provider.<br><br><a href="sda-explained.html" class="chat-link">SDA vs SIL explained →</a>' },
  { keys: ['cost', 'rent', 'pay', 'price', 'fee'], reply: 'SDA is NDIS-funded. Participants pay a Reasonable Rent Contribution (RRC) — generally 25% of DSP plus Commonwealth Rent Assistance. Enquiries are always free.' },
  { keys: ['location', 'where', 'state', 'melbourne', 'sydney', 'brisbane'], reply: 'We operate in Victoria, New South Wales, Queensland, South Australia and Western Australia.<br><br><a href="locations.html" class="chat-link">See our locations →</a>' },
  { keys: ['coordinator', 'refer', 'referral'], reply: 'Support coordinators can refer participants via our referral form — we respond within one business day with a tailored shortlist.<br><br><a href="support-coordinators.html" class="chat-link">Coordinator referrals →</a>' },
];

function chatAsset(path) {
  const base = document.documentElement.dataset.base || '.';
  return `${base}/${path}`.replace(/\/\.\//g, '/').replace(/([^:]\/)\/+/g, '$1');
}

function buildChatKnowledge() {
  const pages = window.faqsByPage || {};
  const list = [];
  Object.values(pages).forEach((faqs) => {
    (faqs || []).forEach((f) => list.push(f));
  });
  return list;
}

function tokenize(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length > 2);
}

function findFaqAnswer(query) {
  const tokens = tokenize(query);
  if (!tokens.length) return null;
  const knowledge = buildChatKnowledge();
  let best = null;
  let bestScore = 0;
  knowledge.forEach((item) => {
    const qTokens = tokenize(item.q);
    const aTokens = tokenize(item.a);
    let score = 0;
    tokens.forEach((t) => {
      if (qTokens.some((qt) => qt.includes(t) || t.includes(qt))) score += 3;
      if (aTokens.some((at) => at.includes(t) || t.includes(at))) score += 1;
    });
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  });
  return bestScore >= 3 ? best : null;
}

function matchIntent(query) {
  const lower = query.toLowerCase();
  for (const intent of CHAT_INTENTS) {
    if (intent.keys.some((k) => lower.includes(k))) return intent.reply;
  }
  return null;
}

function generateChatReply(query) {
  const intent = matchIntent(query);
  if (intent) return intent;
  const faq = findFaqAnswer(query);
  if (faq) return faq.a;
  return 'I\'m not sure about that one — but our housing team can help within one business day.<br><br>Try asking about <strong>SDA eligibility</strong>, <strong>properties</strong>, <strong>costs</strong>, or <strong>SIL vs SDA</strong>.<br><br><a href="contact.html" class="chat-link">Contact a specialist →</a>';
}

function initChatAssistant() {
  if (document.getElementById('ia-chat-root')) return;

  const root = document.createElement('div');
  root.id = 'ia-chat-root';
  root.className = 'ia-chat-root print:hidden';
  root.innerHTML = `
    <div id="ia-chat-panel" class="ia-chat-panel" role="dialog" aria-label="Indus AI live assistant" aria-hidden="true">
      <div class="ia-chat-header gradient-hero">
        <div class="ia-chat-header__info">
          <div class="ia-chat-avatar" aria-hidden="true">${typeof icon === 'function' ? icon('sparkles', 'h-5 w-5') : '✦'}</div>
          <div>
            <div class="ia-chat-header__title">Indus AI Assistant</div>
            <div class="ia-chat-header__status"><span class="ia-chat-live-dot"></span> Live · SDA housing help</div>
          </div>
        </div>
        <button type="button" id="ia-chat-close" class="ia-chat-close" aria-label="Close chat">${typeof icon === 'function' ? icon('x', 'h-5 w-5') : '×'}</button>
      </div>
      <div id="ia-chat-messages" class="ia-chat-messages" aria-live="polite"></div>
      <div class="ia-chat-quick" id="ia-chat-quick"></div>
      <form id="ia-chat-form" class="ia-chat-form">
        <input type="text" id="ia-chat-input" class="ia-chat-input" placeholder="Ask about SDA, eligibility, properties…" autocomplete="off" maxlength="500" aria-label="Your message" />
        <button type="submit" class="ia-chat-send" aria-label="Send message">${typeof icon === 'function' ? icon('send', 'h-4 w-4') : '→'}</button>
      </form>
      <p class="ia-chat-disclaimer">AI guidance only — not NDIS or legal advice. <a href="contact.html">Speak to our team</a> for personal advice.</p>
    </div>
    <button type="button" id="ia-chat-launcher" class="ia-chat-launcher" aria-expanded="false" aria-controls="ia-chat-panel">
      <span class="ia-chat-launcher__icon">${typeof icon === 'function' ? icon('messageCircle', 'h-6 w-6') : '💬'}</span>
      <span class="ia-chat-launcher__text">
        <span class="ia-chat-launcher__label">AI Live Assistant</span>
        <span class="ia-chat-launcher__sub">Ask about SDA housing</span>
      </span>
      <span class="ia-chat-launcher__pulse" aria-hidden="true"></span>
    </button>`;

  document.body.appendChild(root);

  const panel = document.getElementById('ia-chat-panel');
  const launcher = document.getElementById('ia-chat-launcher');
  const closeBtn = document.getElementById('ia-chat-close');
  const messages = document.getElementById('ia-chat-messages');
  const quick = document.getElementById('ia-chat-quick');
  const form = document.getElementById('ia-chat-form');
  const input = document.getElementById('ia-chat-input');
  let opened = false;

  const renderQuick = () => {
    quick.innerHTML = CHAT_QUICK_PROMPTS.map((p) => `<button type="button" class="ia-chat-chip" data-prompt="${p.replace(/"/g, '&quot;')}">${p}</button>`).join('');
    quick.querySelectorAll('.ia-chat-chip').forEach((btn) => {
      btn.addEventListener('click', () => handleUserMessage(btn.dataset.prompt));
    });
  };

  const scrollMessages = () => {
    messages.scrollTop = messages.scrollHeight;
  };

  const addMessage = (html, role) => {
    const wrap = document.createElement('div');
    wrap.className = `ia-chat-msg ia-chat-msg--${role}`;
    wrap.innerHTML = role === 'bot'
      ? `<div class="ia-chat-msg__avatar">${typeof icon === 'function' ? icon('sparkles', 'h-4 w-4') : '✦'}</div><div class="ia-chat-msg__bubble">${html}</div>`
      : `<div class="ia-chat-msg__bubble">${html}</div>`;
    messages.appendChild(wrap);
    scrollMessages();
    return wrap;
  };

  const showTyping = () => {
    const el = addMessage('<span class="ia-chat-typing"><span></span><span></span><span></span></span>', 'bot');
    el.classList.add('ia-chat-msg--typing');
    return el;
  };

  const welcome = () => {
    addMessage(
      `Hi! I'm <strong>Indus AI</strong> — here to help with Specialist Disability Accommodation questions.<br><br>
      Ask me about eligibility, properties, design categories, costs, or how to get started.`,
      'bot',
    );
    renderQuick();
  };

  const handleUserMessage = (text) => {
    const trimmed = (text || '').trim();
    if (!trimmed) return;
    addMessage(trimmed.replace(/</g, '&lt;'), 'user');
    input.value = '';
    quick.innerHTML = '';
    const typing = showTyping();
    const delay = 600 + Math.min(trimmed.length * 20, 1200);
    setTimeout(() => {
      typing.remove();
      addMessage(generateChatReply(trimmed), 'bot');
      renderQuick();
    }, delay);
  };

  const setOpen = (open) => {
    panel.classList.toggle('ia-chat-panel--open', open);
    panel.setAttribute('aria-hidden', String(!open));
    launcher.setAttribute('aria-expanded', String(open));
    launcher.classList.toggle('ia-chat-launcher--hidden', open);
    if (open) {
      if (!opened) {
        opened = true;
        welcome();
      }
      setTimeout(() => input.focus(), 300);
    }
  };

  launcher.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => setOpen(false));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserMessage(input.value);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('ia-chat-panel--open')) setOpen(false);
  });
}

if (typeof window !== 'undefined') {
  window.initChatAssistant = initChatAssistant;
}
