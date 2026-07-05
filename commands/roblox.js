const axios = require('axios');

module.exports = {
  config: {
    name: "roblox",
    aliases: ["rbx", "scriptblox"],
    version: "1.0",
    author: "Gtajisan",
    countDown: 5,
    role: 0,
    description: "Search for Roblox scripts on ScriptBlox",
    category: "tools",
    usage: "{pn} <query>"
  },

  async onStart({ api, event, args, message, database, commandName }) {
    const query = args.join(" ");
    if (!query) return message.reply("Please provide a search query for Roblox scripts.\nExample: !roblox admin");

    try {
      message.reaction("⏳");
      const res = await axios.get(`https://scriptblox.com/api/script/search?q=${encodeURIComponent(query)}&max=10`);

      if (!res.data || !res.data.result || !res.data.result.scripts || res.data.result.scripts.length === 0) {
        message.reaction("❌");
        return message.reply("❌ No scripts found for your query.");
      }

      const scripts = res.data.result.scripts;
      let msg = `🔍 Roblox Script Results for: "${query}"\n\n`;

      scripts.forEach((script, index) => {
        msg += `${index + 1}. ${script.title}\n`;
        msg += `🎮 Game: ${script.game?.name || 'Universal'}\n`;
        msg += `📜 Type: ${script.scriptType}\n\n`;
      });

      msg += "Reply with the number of the script you want to get the code for.\n\nPowered by ScriptBlox.com";

      const sent = await message.reply(msg);
      message.reaction("✅");

      if (sent && sent.messageID) {
        database.setReplyData(sent.messageID, {
          commandName,
          scripts: scripts.map(s => ({ title: s.title, script: s.script })),
          author: event.senderID
        });
      }
    } catch (err) {
      console.error('Roblox command error:', err.message);
      message.reaction("❌");
      return message.reply("❌ An error occurred while searching for scripts.");
    }
  },

  async handleReply({ api, event, replyData, message }) {
    if (event.senderID !== replyData.author) return;

    const choice = parseInt(event.body);
    if (isNaN(choice) || choice < 1 || choice > replyData.scripts.length) {
      return message.reply("❌ Invalid choice. Please reply with a valid number from the list.");
    }

    const selected = replyData.scripts[choice - 1];

    let scriptCode = selected.script;
    if (!scriptCode || scriptCode.trim() === "") {
        return message.reply("❌ Sorry, the code for this script is not available directly.");
    }

    // Wrap in markdown code block if it's too long, but be careful with Instagram's limit
    if (scriptCode.length > 1800) {
      scriptCode = scriptCode.substring(0, 1800) + "\n... (truncated)";
    }

    const responseMsg = `📜 **${selected.title}**\n\n\`\`\`lua\n${scriptCode}\n\`\`\``;

    await message.reply(responseMsg);
  }
};
