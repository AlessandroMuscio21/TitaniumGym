import 'server-only'
import { SignJWT, jwtVerify } from 'jose' // Ci serve per creare e verificare token
import { cookies } from 'next/headers'

const secretKey = process.env.SESSION_SECRET || 'chiave-segreta-super-difficile'
const encodedKey = new TextEncoder().encode(secretKey)

// 1. CREA LA SESSIONE (Login)
export async function createSession(userId) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // Dura 7 giorni
  const session = await new SignJWT({ userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey)

  const cookieStore = await cookies() //accedo ai cookies  
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}

// 2. CANCELLA LA SESSIONE (Logout)
export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}