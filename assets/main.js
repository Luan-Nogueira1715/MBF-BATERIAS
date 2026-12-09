/* =========================================================
   CONFIGURAÇÃO DO SITE — edite só este bloco
   ========================================================= */
const CONFIG = {
  // Número do WhatsApp: só dígitos, com 55 + DDD + número
  whatsapp: "5521999881390",
  // Como o telefone aparece escrito no site
  telefone: "(21) 99988-1390",
  // Logo oficial da Moura: coloque o arquivo em assets/img/ e escreva o caminho aqui.
  // Ex.: "assets/img/moura-logo.png". Deixe vazio ("") para mostrar o espaço reservado.
  logoMoura: "/assets/img/moura-logo.svg"
};

const msgs = {
  orcamento: "Olá, MBF Baterias! Gostaria de solicitar um orçamento de bateria.",
  especialista: "Olá, MBF Baterias! Quero falar com um especialista sobre baterias.",
  local: "Olá, MBF Baterias! Preciso de uma bateria.",
  cat: c => `Olá, MBF Baterias! Gostaria de consultar a disponibilidade de bateria para ${c}.`
};

document.querySelectorAll(".js-phone").forEach(el => el.textContent = CONFIG.telefone);

document.querySelectorAll(".js-wa").forEach(a => {
  const k = a.dataset.msg;
  const text = k === "cat" ? msgs.cat(a.dataset.cat) : msgs[k];
  a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
});

if (CONFIG.logoMoura) {
  document.querySelectorAll(".js-moura-logo").forEach(el => {
    el.innerHTML = "";
    const img = document.createElement("img");
    img.src = CONFIG.logoMoura;
    img.alt = "Moura";
    el.appendChild(img);
    el.classList.add("has-logo");
  });
}

document.querySelectorAll(".js-year").forEach(el => el.textContent = new Date().getFullYear());

/* ---------- Janela "Pedir bateria" com localização ---------- */
const order = document.getElementById("order");
const status = document.getElementById("order-status");
const btnLoc = document.getElementById("order-loc");
const btnNoLoc = document.getElementById("order-noloc");
let lastFocus = null;

function openOrder() {
  lastFocus = document.activeElement;
  status.textContent = ""; status.classList.remove("err");
  btnLoc.disabled = false;
  order.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("order-veiculo").focus();
}
function closeOrder() {
  order.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
function orderText(mapLink) {
  const v = document.getElementById("order-veiculo").value;
  const m = document.getElementById("order-modelo").value.trim();
  let t = "Olá, MBF Baterias! Preciso de uma bateria";
  if (v) t += " para " + v.toLowerCase();
  if (m) t += " (" + m + ")";
  t += ".";
  if (mapLink) t += "\n\nMinha localização: " + mapLink;
  else t += "\n\nVou enviar minha localização aqui pelo WhatsApp.";
  return t;
}
function goWhatsApp(text) {
  trackWa(text.includes("Minha localização") ? "pedido com localização" : "pedido sem localização");
  const url = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
  const w = window.open(url, "_blank");
  if (w) w.opener = null; else window.location.href = url;
  closeOrder();
}

document.querySelectorAll(".js-order").forEach(b => b.addEventListener("click", openOrder));
order.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeOrder));
document.addEventListener("keydown", e => { if (e.key === "Escape" && !order.hidden) closeOrder(); });

btnNoLoc.addEventListener("click", () => goWhatsApp(orderText(null)));

btnLoc.addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    status.classList.add("err");
    status.textContent = "Seu navegador não permite pegar a localização. Toque em \"Continuar sem localização\" e envie pelo WhatsApp (clipe → Localização).";
    return;
  }
  btnLoc.disabled = true;
  status.classList.remove("err");
  status.textContent = "Buscando sua localização…";
  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude.toFixed(6), lng = pos.coords.longitude.toFixed(6);
      status.textContent = "Localização encontrada. Abrindo o WhatsApp…";
      goWhatsApp(orderText("https://maps.google.com/?q=" + lat + "," + lng));
    },
    err => {
      btnLoc.disabled = false;
      status.classList.add("err");
      status.textContent = err.code === 1
        ? "Você não liberou a localização. Pode liberar nas permissões do navegador ou continuar e enviar pelo WhatsApp (clipe → Localização)."
        : "Não conseguimos achar sua localização agora. Tente de novo ou continue e envie pelo WhatsApp.";
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
  );
});

/* ---------- Logos Moura flutuando no fundo (só onde houver data-float-logos) ---------- */
(function () {
  const sections = document.querySelectorAll("[data-float-logos]");
  if (!sections.length) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // posições "aleatórias" fixas, para o layout não mudar a cada visita
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const items = [];
  sections.forEach(sec => {
    const n = parseInt(sec.dataset.floatLogos, 10) || 5;
    const layer = document.createElement("div");
    layer.className = "float-layer";
    layer.setAttribute("aria-hidden", "true");
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "float-logo";
      const size = 0.6 + rnd() * 0.9;
      el.style.left = (4 + ((i / n) * 88) + rnd() * 8).toFixed(1) + "%";
      el.style.top = (6 + rnd() * 78).toFixed(1) + "%";
      el.style.setProperty("--o", (0.10 + rnd() * 0.08).toFixed(3));
      el.style.setProperty("--d", (7 + rnd() * 6).toFixed(1) + "s");
      el.style.setProperty("--fs", (2.2 * size).toFixed(2) + "rem");
      el.style.setProperty("--w", Math.round(110 * size) + "px");
      const bob = document.createElement("span");
      bob.className = "bob";
      bob.style.animationDelay = (-rnd() * 8).toFixed(1) + "s";
      if (CONFIG.logoMoura) {
        const img = document.createElement("img");
        img.src = CONFIG.logoMoura; img.alt = "";
        bob.appendChild(img);
      } else {
        const w = document.createElement("span");
        w.className = "word"; w.textContent = "MOURA";
        bob.appendChild(w);
      }
      el.appendChild(bob);
      layer.appendChild(el);
      items.push({ el, sec, speed: (rnd() * 0.5 + 0.15) * (i % 2 ? 1 : -1) });
    }
    sec.prepend(layer);
  });
  if (reduce) return;
  let ticking = false;
  function update() {
    const vh = window.innerHeight;
    items.forEach(it => {
      const r = it.sec.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const off = (r.top + r.height / 2 - vh / 2) * it.speed;
      it.el.style.transform = "translate3d(0," + off.toFixed(1) + "px,0)";
    });
    ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

/* ---------- Contagem de cliques no WhatsApp (Vercel Web Analytics) ---------- */
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
function trackWa(origem) {
  try { window.va("event", { name: "WhatsApp", data: { origem: origem, pagina: location.pathname } }); } catch (e) {}
}
document.addEventListener("click", e => {
  const a = e.target.closest(".js-wa");
  if (a) trackWa(a.dataset.msg === "cat" ? "categoria: " + a.dataset.cat : a.dataset.msg);
});
