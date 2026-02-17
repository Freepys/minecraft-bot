const mineflayer = require('mineflayer');

function createBot() {
  const bot = mineflayer.createBot({
    host: 'skeppysmp.net',
    port: 25565,
    username: process.env.MC_EMAIL,   // ← Umgebungsvariable in Railway setzen
    auth: 'microsoft',
    version: '1.21.4',
    checkTimeoutInterval: 60000,
    profilesFolder: './cache'         // ← Session-Cache speichern
  });

  bot.once('spawn', () => {
    console.log('✅ Bot online');

    // Auto Command jede Stunde
    setInterval(() => {
      if (bot.entity) {
        bot.chat('/cc open mystery');
      }
    }, 3600000);
  });

  bot.on('messagestr', (msg) => {
    console.log(msg);
  });

  bot.on('kicked', (reason) => {
    console.log('⚠️ Kicked:', reason);
    setTimeout(() => process.exit(1), 5000);
  });

  bot.on('error', (err) => {
    console.log('❌ Error:', err.message);
  });

  bot.on('end', () => {
    console.log('⚠️ Disconnected — restarting in 10s');
    setTimeout(() => process.exit(1), 10000);
  });
}

createBot();

process.on('uncaughtException', (err) => {
  console.log('❌ Uncaught Exception:', err.message);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.log('❌ Unhandled Rejection:', reason);
  process.exit(1);
});
