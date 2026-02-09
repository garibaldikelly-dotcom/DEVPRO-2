import express from 'express'
import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'

const app = express()
app.use(express.json())

const adapter = new JSONFile('db.json')

// DATOS OBLIGATORIOS
const db = new Low(adapter, {
  users: []
})

await db.read()
db.data ||= { users: [] }

// ---------------- ROUTES ----------------
app.post('/login', (req, res) => {
  res.json({ message: 'Login OK' })
})

const PORT = 3000
app.listen(PORT, () => {
  console.log(`🔐 Auth Service running on port ${PORT}`)
})
app.get("/", (req, res) => {
  res.send("🔐 Auth Service OK");
});
