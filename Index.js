const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const express = require('express');

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages]
});

const TOKEN = "MTQ5NjU2MDA0OTMzNjc0NjIyNA.GBFhBa.GVHV-g37tm1RW7vMsr6vy4U_3eCj0eZdURaWCQ";
const CHANNEL_ID = "1496555816944402593";

const app = express();
app.use(express.json());

/* 🌐 CLEAN WEBSITE */
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Gooner Support</title>
<style>
    body {
        margin: 0;
        height: 100vh;
        font-family: Arial, sans-serif;
        background: linear-gradient(135deg, #0f172a, #1e293b);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
    }

    .card {
        background: #111827;
        padding: 30px;
        border-radius: 15px;
        width: 350px;
        box-shadow: 0 0 30px rgba(0,0,0,0.5);
        text-align: center;
    }

    h1 {
        margin-bottom: 10px;
    }

    p {
        font-size: 14px;
        color: #9ca3af;
        margin-bottom: 20px;
    }

    input, textarea {
        width: 100%;
        padding: 12px;
        margin-bottom: 15px;
        border: none;
        border-radius: 8px;
        background: #1f2937;
        color: white;
        outline: none;
    }

    textarea {
        height: 100px;
        resize: none;
    }

    button {
        width: 100%;
        padding: 12px;
        border: none;
        border-radius: 8px;
        background: #3b82f6;
        color: white;
        font-weight: bold;
        cursor: pointer;
        transition: 0.2s;
    }

    button:hover {
        background: #2563eb;
    }

    .footer {
        margin-top: 15px;
        font-size: 12px;
        color: #6b7280;
    }

    .footer a {
        color: #3b82f6;
        text-decoration: none;
    }
</style>
</head>
<body>

<div class="card">
    <h1>Support</h1>
    <p>Submit your issue and our team will help you.</p>

    <input id="email" placeholder="Your email">
    <textarea id="msg" placeholder="Describe your problem..."></textarea>

    <button onclick="send()">Submit Ticket</button>

    <div class="footer">
        <a href="https://discordapp.com/users/1416689314326253568" target="_blank">
            Made By Charl!
        </a>
    </div>
</div>

<script>
function send() {
    const email = document.getElementById('email').value;
    const message = document.getElementById('msg').value;

    if (!email || !message) {
        alert("Please fill everything!");
        return;
    }

    fetch('/support', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ email, message })
    });

    alert("Ticket sent!");
}
</script>

</body>
</html>
    `);
});

/* 📩 SEND TICKET TO DISCORD */
app.post('/support', async (req, res) => {
    const { email, message } = req.body;

    const channel = await client.channels.fetch(CHANNEL_ID);

    const embed = new EmbedBuilder()
        .setTitle("📩 New Support Ticket")
        .addFields(
            { name: "Email", value: email || "No email" },
            { name: "Message", value: message || "No message" }
        )
        .setColor("Green");

    await channel.send({ embeds: [embed] });

    res.sendStatus(200);
});

/* 🤖 BOT READY */
client.once('ready', async () => {
    console.log(`Logged in as ${client.user.tag}`);

    const channel = await client.channels.fetch(CHANNEL_ID);

    // 🧹 DELETE OLD BOT MESSAGES
    const messages = await channel.messages.fetch({ limit: 50 });
    const botMessages = messages.filter(msg => msg.author.id === client.user.id);

    for (const msg of botMessages.values()) {
        await msg.delete().catch(() => {});
    }

    // ✨ EMBED
    const embed = new EmbedBuilder()
        .setTitle("GoonerSupportB0t Support")
        .setDescription(
            "Need help? Click below!\n\n" +
            "**Why GoonerSupportB0t is the best:**\n" +
            "• Fast replies\n• Easy system\n• Clean design\n\n" +
            "[Made By Charl!](https://discordapp.com/users/1416689314326253568)"
        )
        .setColor("Blue");

    const button = new ButtonBuilder()
        .setLabel("Open Support Page")
        .setStyle(ButtonStyle.Link)
        .setURL("http://localhost:3000");

    const row = new ActionRowBuilder().addComponents(button);

    await channel.send({
        embeds: [embed],
        components: [row]
    });
});

client.login(TOKEN);

/* 🚀 START SERVER */
app.listen(3000, () => {
    console.log("Website running on http://localhost:3000");
});