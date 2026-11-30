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
  local: "Olá, MBF Baterias! Preciso de uma bateria. Vou enviar minha localização a seguir.",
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
