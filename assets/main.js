/* =========================================================
   CONFIGURAÇÃO DO SITE — edite só este bloco
   ========================================================= */
const CONFIG = {
  // Número do WhatsApp: só dígitos, com 55 + DDD + número
  whatsapp: "5522981359635",
  // Como o telefone aparece escrito no site
  telefone: "(22) 98135-9635",
  // Logo oficial da Moura: coloque o arquivo em assets/img/ e escreva o caminho aqui.
  // Ex.: "assets/img/moura-logo.png". Deixe vazio ("") para mostrar o espaço reservado.
  logoMoura: ""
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
