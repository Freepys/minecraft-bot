const mineflayer = require('mineflayer');

function createBot() {
  const bot = mineflayer.createBot({
    host: 'skeppysmp.net',
    port: 25565,
    username: process.env.fynn.seidlitz@icloud.com,
    auth: 'microsoft',
    version: '1.21.4',
    checkTimeoutInterval: 60000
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
  });

  bot.on('error', (err) => {
    console.log('❌ Error:', err.message);
  });

  bot.on('end', () => {
    console.log('⚠️ Disconnected — restarting');
    setTimeout(() => process.exit(1), 5000);
  });
}

createBot();

process.on('uncaughtException', () => process.exit(1));
process.on('unhandledRejection', () => process.exit(1));
