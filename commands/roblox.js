module.exports = {
  config: {
    name: 'roblox',
    aliases: ['rbx', 'luau'],
    description: 'Learn Roblox scripting (Luau)',
    usage: 'roblox [intro|concepts|example]',
    role: 0,
    cooldown: 5,
    category: 'tools'
  },

  async onStart({ message, args, prefix }) {
    const type = args[0]?.toLowerCase();

    if (!type || type === 'intro') {
      let msg = `🎮 *Roblox Scripting 101* 🎮\n\n`;
      msg += `Roblox uses a language called **Luau**, which is a faster version of Lua. Scripts allow you to make your game interactive!\n\n`;
      msg += `There are 3 main types of scripts:\n`;
      msg += `1️⃣ **Script**: Runs on the Server (Global).\n`;
      msg += `2️⃣ **LocalScript**: Runs on the Client (Single player).\n`;
      msg += `3️⃣ **ModuleScript**: Reusable code that can be called by other scripts.\n\n`;
      msg += `💡 Type \`${prefix}roblox concepts\` to learn about Variables and Functions.\n`;
      msg += `💡 Type \`${prefix}roblox example\` for a Kill Part script!`;
      return message.reply(msg);
    }

    if (type === 'concepts') {
      let msg = `📚 *Roblox Scripting Concepts* 📚\n\n`;
      msg += `1️⃣ **Variables**: Used to store data.\n\`local playerName = "Jules"\`\n\n`;
      msg += `2️⃣ **Functions**: Blocks of code that do a specific task.\n\`local function sayHello()\n  print("Hello!")\nend\`\n\n`;
      msg += `3️⃣ **Events**: Trigger code when something happens (like a touch).\n\`part.Touched:Connect(myFunction)\`\n\n`;
      msg += `4️⃣ **Properties**: Attributes of an object (Color, Size, Transparency).\n\`part.Transparency = 0.5\``;
      return message.reply(msg);
    }

    if (type === 'example') {
      const exampleType = args[1]?.toLowerCase();

      if (exampleType === 'kill') {
        let msg = `💀 *Example: Kill Part* 💀\n\n`;
        msg += "```lua\n";
        msg += "local part = script.Parent\n\n";
        msg += "local function onTouch(otherPart)\n";
        msg += "  local character = otherPart.Parent\n";
        msg += "  local humanoid = character:FindFirstChild(\"Humanoid\")\n\n";
        msg += "  if humanoid then\n";
        msg += "    humanoid.Health = 0\n";
        msg += "  end\n";
        msg += "end\n\n";
        msg += "part.Touched:Connect(onTouch)\n";
        msg += "```\n";
        msg += "Put this inside a Part to kill players who touch it!";
        return message.reply(msg);
      }

      if (exampleType === 'speed') {
        let msg = `⚡ *Example: Speed Boost* ⚡\n\n`;
        msg += "```lua\n";
        msg += "local part = script.Parent\n\n";
        msg += "part.Touched:Connect(function(otherPart)\n";
        msg += "  local character = otherPart.Parent\n";
        msg += "  local humanoid = character:FindFirstChild(\"Humanoid\")\n\n";
        msg += "  if humanoid then\n";
        msg += "    humanoid.WalkSpeed = 50 -- Default is 16\n";
        msg += "    task.wait(5) -- Wait 5 seconds\n";
        msg += "    humanoid.WalkSpeed = 16\n";
        msg += "  end\n";
        msg += "end)\n";
        msg += "```";
        return message.reply(msg);
      }

      let msg = `🛠️ *Roblox Scripting Examples* 🛠️\n\n`;
      msg += `Type \`${prefix}roblox example kill\` - Kill Part Script\n`;
      msg += `Type \`${prefix}roblox example speed\` - Speed Boost Script`;
      return message.reply(msg);
    }

    return message.reply(`❌ Invalid usage. Try \`${prefix}roblox [intro|concepts|example]\``);
  }
};
