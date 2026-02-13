function comptarDestinatarisPerA() {
  // Busquem l'input del camp "Per a" (català o castellà)
  const inputPerA = document.querySelector('input[aria-label*="destinataris"], input[aria-label*="Para"], input[aria-label*="Per a"]');
  
  if (!inputPerA) return 0;

  // Pugem fins al contenidor principal del camp
  const contenidor = inputPerA.closest('.aUy');
  if (!contenidor) return 0;

  // Dins del contenidor cerquem els xips de destinataris
  const destinataris = contenidor.querySelectorAll('[role="option"][data-hovercard-id]');
  
  return destinataris.length;
}

function verificarAbansDEnviar(event) {
  const total = comptarDestinatarisPerA();

  if (total > 1) {
    const confirmacio = confirm(
      `⚠️ ALERTA DE PRIVACITAT ⚠️\n\n` +
      `Hi ha ${total} destinataris al camp "Per a".\n\n` +
      `Segur que no haurien d'anar en CCO?\n\n` +
      `CANCEL·LA per revisar.\nACCEPTA per enviar igualment.`
    );

    if (!confirmacio) {
      event.stopImmediatePropagation();
      event.preventDefault();
      return false;
    }
  }
}

// Detectem clic al botó enviar
document.addEventListener('click', (event) => {
  const boto = event.target.closest('[role="button"]');
  if (!boto) return;

  const tooltip = boto.getAttribute('data-tooltip') || '';
  const aria = boto.getAttribute('aria-label') || '';

  if (
    tooltip.includes('Envia') ||
    tooltip.includes('Enviar') ||
    aria.includes('Envia') ||
    aria.includes('Enviar')
  ) {
    verificarAbansDEnviar(event);
  }
}, true);

// Detectar Ctrl+Enter o Cmd+Enter (drecera d'enviar correu)
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    verificarAbansDEnviar(event);
  }
}, true);