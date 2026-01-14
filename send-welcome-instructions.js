/**
 * Script para enviar emails de boas-vindas usando Firebase Client SDK
 * Execute com: node --experimental-modules send-welcome-client.mjs
 */

// Como não podemos usar o Firebase Admin sem service account,
// vamos listar os emails que devem receber e você pode confirmar

const emails = [
    // Adicione aqui os emails dos membros do Biosfera
    // Após confirmar a lista, uncomment e execute
    'coletivobiosfera@gmail.com', // Email principal
];

console.log(`
╔══════════════════════════════════════════════════════════════╗
║        🌱 ENVIO DE BOAS-VINDAS - COLETIVO BIOSFERA 🌱         ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║  Para enviar os emails de boas-vindas para todos os          ║
║  membros, você tem duas opções:                              ║
║                                                              ║
║  OPÇÃO 1 - Via Console (Fácil):                               ║
║  1. Acesse: https://financeiro-biosfera.web.app               ║
║  2. Faça login como administrador                            ║
║  3. Abra o Console (F12)                                     ║
║  4. Cole e execute o código abaixo:                          ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

// Cole isso no console do navegador após fazer login:

(async () => {
    const { getFunctions, httpsCallable } = await import('https://www.gstatic.com/firebasejs/10.7.0/firebase-functions.js');
    const functions = getFunctions(firebase.app(), 'us-central1');
    const sendWelcomeToAll = httpsCallable(functions, 'sendWelcomeToAll');
    
    console.log('🔄 Enviando emails de boas-vindas...');
    try {
        const result = await sendWelcomeToAll();
        console.log('✅ SUCESSO!', result.data);
        console.log('📧 Emails enviados:', result.data.emailsSent);
        console.log('❌ Erros:', result.data.errors);
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
})();

`);
