/**
 * Rizzo'sTur — recebe os leads do formulário e grava na planilha.
 * Como usar: veja o LEIA-ME.txt (seção "Google Sheets").
 */
var SHEET_NAME = 'Leads';
var COLUNAS = [
  'data_envio','nome','whatsapp','cidade','email','servico','pessoas','objetivo','quando',
  'detalhe_tipo','detalhe','profissao','perfil',
  'utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','pagina'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(['registrado_em'].concat(COLUNAS));
      sh.getRange(1, 1, 1, COLUNAS.length + 1).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    var p = (e && e.parameter) || {};
    var linha = [new Date()].concat(COLUNAS.map(function (c) { return p[c] || ''; }));
    sh.appendRow(linha);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Rizzo\'sTur — endpoint de leads ativo.');
}
