/* =========================================================
   CONFIGURAÇÃO — Rizzo'sTur | Consultoria de Visto Americano
   Edite só este arquivo para trocar Pixel, WhatsApp e planilha.
   ========================================================= */
window.LP_CONFIG = {
  // ID do Meta Pixel (só números). Vazio = Pixel desligado.
  PIXEL_ID: '',

  // WhatsApp no formato 55 + DDD + número, só dígitos.
  WHATSAPP: '5561993941515',

  // URL do App da Web do Google Apps Script (opcional).
  // Vazio = os leads vão só para o WhatsApp.
  APPS_SCRIPT_URL: '',

  // Nome usado nos eventos do Pixel
  CONTENT_NAME: 'Consultoria Visto Americano'
};

/* Meta Pixel — código base (só carrega se PIXEL_ID estiver preenchido) */
(function () {
  var id = window.LP_CONFIG.PIXEL_ID;
  window.track = function (ev, params) {
    if (window.fbq) { try { fbq('track', ev, params || {}); } catch (e) {} }
  };
  if (!id) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', id);
  fbq('track', 'PageView');
})();
