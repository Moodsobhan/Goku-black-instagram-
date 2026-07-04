module.exports = {
  config: {
    name: "animation",
    aliases: ["loading"],
    version: "1.0.1",
    author: "Jules",
    cooldown: 20,
    role: 0,
    description: "Display a short loading animation",
    category: "fun",
    usage: "animation"
  },

  onStart: async function ({ message }) {
    const frames = [
      "⌛ [░░░░░░░░] 0%",
      "⌛ [████░░░░] 50%",
      "⌛ [████████] 100%"
    ];

    try {
      for (const frame of frames) {
        await message.send(frame);
        // Delay to simulate animation but minimized to avoid spam
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
      await message.reply("✅ Done!");
    } catch (error) {
      console.error('animation error:', error.message);
    }
  }
};
