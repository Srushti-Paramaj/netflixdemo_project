const USERS_KEY = 'netflixdemo.users.v1'
const SESSION_KEY = 'netflixdemo.session.v1'

function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

function toBase64(uint8) {
  let s = ''
  for (const b of uint8) s += String.fromCharCode(b)
  return btoa(s)
}

function fromBase64(b64) {
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

function randomBytesBase64(len = 16) {
  const bytes = new Uint8Array(len)
  crypto.getRandomValues(bytes)
  return toBase64(bytes)
}

async function sha256Base64(text) {
  const data = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return toBase64(new Uint8Array(digest))
}

async function hashPassword(password, saltB64) {
  // Basic client-side hashing; this is not “real security”, but avoids plaintext storage.
  return sha256Base64(`${saltB64}:${password}`)
}

function loadUsers() {
  const raw = localStorage.getItem(USERS_KEY)
  const users = safeJsonParse(raw, [])
  return Array.isArray(users) ? users : []
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY)
  const session = safeJsonParse(raw, null)
  if (!session?.username) return null
  return session
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function getUserByUsername(username) {
  const users = loadUsers()
  return users.find((u) => u.username === username) ?? null
}

export async function signup({ username, password }) {
  const normalized = username.trim()
  if (!normalized) throw new Error('Username is required.')

  const users = loadUsers()
  const existing = users.some((u) => u.username === normalized)
  if (existing) throw new Error('That username is already taken.')

  const salt = randomBytesBase64(16)
  const passwordHash = await hashPassword(password, salt)
  const user = { username: normalized, salt, passwordHash, createdAt: Date.now() }
  saveUsers([user, ...users])

  const session = { username: user.username, token: randomBytesBase64(24) }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return { user: { username: user.username }, session }
}

export async function login({ username, password }) {
  const normalized = username.trim()
  const user = getUserByUsername(normalized)
  if (!user) throw new Error('Invalid username or password.')

  const attempted = await hashPassword(password, user.salt)
  if (attempted !== user.passwordHash) throw new Error('Invalid username or password.')

  const session = { username: user.username, token: randomBytesBase64(24) }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return { user: { username: user.username }, session }
}

