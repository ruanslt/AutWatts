const {
    default: makeWASocket,
    useMultiFileAuthState,
    fetchLatestBaileysVersion
} = require("@whiskeysockets/baileys")
const qrcode = require("qrcode-terminal")
const axios = require("axios")

async function start() {
    const { state, saveCreds } = await useMultiFileAuthState("auth")
    const { version } = await fetchLatestBaileysVersion()

    const sock = makeWASocket({
        version,
        auth: state
    })

    sock.ev.on("creds.update", saveCreds)

    sock.ev.on("connection.update", ({ qr, connection, lastDisconnect }) => {
        if (qr) {
            console.log("📲 Escaneie o QR para conectar:")
            qrcode.generate(qr, { small: true })
        }

        if (connection === "close") {
            const reason = lastDisconnect?.error?.output?.statusCode
            console.log("Conexão fechada:", reason)
            console.log("Reiniciando...")
            start()
        }

        if (connection === "open") {
            console.log("✅ Conectado ao WhatsApp!")
        }
    })

sock.ev.on("messages.upsert", async (msg) => {
    const m = msg.messages[0]
    if (!m.message) return

    if (m.key.fromMe) {
        console.log("↩️ Ignorando mensagem enviada pelo próprio bot")
        return
    }

    const sender = m.key.remoteJid
    const text =
        m.message.conversation ||
        m.message.extendedTextMessage?.text ||
        ""

    console.log("📩 Mensagem recebida:", text)

    const r = await axios.post("http://localhost:5000/msg", {
        sender,
        text
    })

    const reply = r.data.reply

    await sock.sendMessage(sender, { text: reply })
})

}

start()
