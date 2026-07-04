const axios = require('axios');

module.exports = {
  config: {
    name: 'ai',
    aliases: ['gpt', 'ask', 'chatgpt'],
    description: 'Ask AI anything (Free)',
    usage: 'ai <question>',
    cooldown: 5,
    role: 0,
    category: 'ai'
  },
  onStart: async function({ api, event, args, logger, message }) {
    try {
      const prompt = args.join(' ');
      if (!prompt) return message.reply('❌ Usage: ai <question>\nExample: ai What is JavaScript?');

      message.reaction('⏳');

      const res = await axios.get(`https://metakexbyneokex.vercel.app/chat`, {
        params: {
          message: prompt,
          new_conversation: 'true'
        },
        timeout: 30000
      });

      const { success, message: replyText } = res.data;

      if (!success) throw new Error('API returned unsuccessful response');

      message.reaction('✅');
      return message.reply(`🤖 AI Response:\n\n${replyText}`);
    } catch (e) {
      logger.error('Error in ai', { error: e.message });
      message.reaction('❌');
      return message.reply(`❌ AI error: ${e.message}`);
    }
  }
};
