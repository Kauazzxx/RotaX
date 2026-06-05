/* RotaX Entregas – script.js */

/* ── Navbar scroll shadow ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

/* ── Mobile menu ── */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ── Tracking ── */
const MOCK_PEDIDOS = {
  'RX-4821': {
    status: 'Em rota',
    badge: 'status-blue',
    eta: '~8 min',
    origem: 'Rua das Flores, 212 – Centro',
    destino: 'Av. Brasil, 889 – Vila Nova',
    entregador: 'Carlos M. · ☆☆☆☆☆ 4.9',
    timeline: [
      { icon: '✅', label: 'Pedido confirmado', time: '10:04', done: true },
      { icon: '📦', label: 'Coletado pelo entregador', time: '10:22', done: true },
      { icon: '🚚', label: 'Em rota para entrega', time: 'Agora', active: true },
      { icon: '🏠', label: 'Entregue', time: 'Previsto 10:55', pending: true },
    ]
  },
  'RX-1003': {
    status: 'Entregue',
    badge: 'status-green',
    eta: 'Entregue',
    origem: 'Rua XV de Novembro, 100',
    destino: 'Rua Mato Grosso, 510',
    entregador: 'Fernanda L. · ☆☆☆☆☆ 5.0',
    timeline: [
      { icon: '✅', label: 'Pedido confirmado', time: '08:00', done: true },
      { icon: '📦', label: 'Coletado pelo entregador', time: '08:18', done: true },
      { icon: '🚚', label: 'Em rota para entrega', time: '08:35', done: true },
      { icon: '🏠', label: 'Entregue com sucesso', time: '08:51', done: true },
    ]
  },
  'RX-7762': {
    status: 'Aguardando coleta',
    badge: 'status-orange',
    eta: 'Previsão: 25 min',
    origem: 'Rua São Paulo, 44',
    destino: 'Av. Paulista, 1578',
    entregador: 'Aguardando alocação',
    timeline: [
      { icon: '✅', label: 'Pedido confirmado', time: '11:30', done: true },
      { icon: '📦', label: 'Aguardando coleta', time: 'Em breve', active: true },
      { icon: '🚚', label: 'Em rota para entrega', time: '—', pending: true },
      { icon: '🏠', label: 'Entregue', time: '—', pending: true },
    ]
  }
};

function setCode(code) {
  document.getElementById('trackInput').value = code;
  rastrear();
  document.getElementById('rastreamento').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function rastrear() {
  const raw = document.getElementById('trackInput').value.trim().toUpperCase();
  const el  = document.getElementById('trackResult');

  if (!raw) {
    el.className = 'track-result';
    el.innerHTML = '<p style="color:#ef4444;font-size:14px">⚠️ Por favor, insira um código de rastreamento.</p>';
    return;
  }

  const pedido = MOCK_PEDIDOS[raw];
  el.className = 'track-result';

  if (!pedido) {
    el.innerHTML = `
      <div style="text-align:center;padding:16px 0">
        <div style="font-size:36px;margin-bottom:10px">🔍</div>
        <p style="font-weight:600;margin-bottom:6px">Código não encontrado</p>
        <p style="color:var(--text-muted);font-size:14px">Verifique se o código está correto ou aguarde a confirmação do pedido.</p>
      </div>`;
    return;
  }

  const tlHTML = pedido.timeline.map(t => {
    const cls = t.done ? 'tl-done' : t.active ? 'tl-active' : 'tl-pending';
    const icon = t.done ? '✓' : t.active ? t.icon : '○';
    return `<div class="tl-item">
      <div class="tl-dot ${cls}">${icon}</div>
      <div class="tl-content">
        <span class="tl-title">${t.label}</span>
        <span class="tl-time">${t.time}</span>
      </div>
    </div>`;
  }).join('');

  el.innerHTML = `
    <div class="track-header">
      <div>
        <div class="track-code">Código: <strong>${raw}</strong></div>
        <div style="font-size:13px;color:var(--text-muted);margin-top:3px">ETA: ${pedido.eta}</div>
      </div>
      <span class="track-status-badge ${pedido.badge}">${pedido.status}</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
      <div style="background:var(--bg-light);border-radius:10px;padding:12px 14px">
        <div style="font-size:11.5px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Origem</div>
        <div style="font-size:13.5px;font-weight:600">${pedido.origem}</div>
      </div>
      <div style="background:var(--bg-light);border-radius:10px;padding:12px 14px">
        <div style="font-size:11.5px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Destino</div>
        <div style="font-size:13.5px;font-weight:600">${pedido.destino}</div>
      </div>
    </div>
    <div style="background:var(--bg-light);border-radius:10px;padding:11px 14px;margin-bottom:20px;font-size:13.5px">
      🏍️ <strong>Entregador:</strong> ${pedido.entregador}
    </div>
    <div class="track-timeline">${tlHTML}</div>`;
}

document.getElementById('trackInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') rastrear();
});

/* ── Plans toggle ── */
const precos = {
  mensal: ['R$ 0', 'R$ 189', 'R$ 590'],
  anual:  ['R$ 0', 'R$ 151', 'R$ 472'],
};

function togglePlano(tipo) {
  document.getElementById('btnMensal').classList.toggle('active', tipo === 'mensal');
  document.getElementById('btnAnual').classList.toggle('active', tipo === 'anual');
  precos[tipo].forEach((v, i) => {
    const el = document.getElementById('p' + (i + 1));
    if (el) {
      el.style.transform = 'scale(0.9)';
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = v;
        el.style.transition = 'transform .25s, opacity .25s';
        el.style.transform = 'scale(1)';
        el.style.opacity = '1';
      }, 180);
    }
  });
}

/* ── Contact form ── */
function enviarContato(e) {
  e.preventDefault();
  const fb = document.getElementById('formFeedback');
  const nome    = document.getElementById('cName').value.trim();
  const email   = document.getElementById('cEmail').value.trim();
  const assunto = document.getElementById('cAssunto').value;
  const msg     = document.getElementById('cMsg').value.trim();

  if (!nome || !email || !assunto || !msg) {
    fb.className = 'form-feedback error';
    fb.textContent = 'Por favor, preencha todos os campos.';
    return;
  }
  fb.className = 'form-feedback success';
  fb.textContent = `✓ Mensagem enviada! Entraremos em contato em breve, ${nome.split(' ')[0]}.`;
  e.target.reset();
  setTimeout(() => { fb.className = 'form-feedback hidden'; }, 5000);
}

/* ── Scroll reveal (simple) ── */
const revealEls = document.querySelectorAll('.service-card, .step-item, .plan-card, .review-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(22px)';
  el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  observer.observe(el);
});
