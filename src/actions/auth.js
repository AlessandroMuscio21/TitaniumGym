'use server'

import { db } from "@/lib/db"
import { SignJWT } from "jose" 
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"

// Funzione Helper per creare il token di sessione (JWT)
async function creaSessione(userId, ruolo) {
  const secretKey = new TextEncoder().encode(process.env.SESSION_SECRET || 'chiave-segreta-super-difficile') 
  
  // Creiamo il Token firmato con algoritmo HS256
  const token = await new SignJWT({ userId, ruolo })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h')
    .sign(secretKey)

  // Salviamo il token in un Cookie HTTP-Only
  const cookieStore = await cookies()
  cookieStore.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 1 giorno
    path: '/'
  })
}

// AZIONE DI LOGIN
export async function loginUtente(prevState, formData) {
  const email = formData.get("email")
  const password = formData.get("password")

  if (!email || !password) {
    return { error: "Inserisci tutti i campi" }
  }

  // Variabile per decidere dove mandare l'utente dopo il login
  let destinazione = '/dashboard'

  try {
    let user = null
    let ruolo = "atleta" // Di default proviamo come atleta

    // 1. Cerchiamo prima tra gli ATLETI
    user = await db.atleta.findUnique({ where: { email } })

    // 2. Se non troviamo l'atleta, cerchiamo tra gli AMMINISTRATORI
    if (!user) {
        user = await db.amministratore.findUnique({ where: { email } })
        if (user) {
            ruolo = "admin" // Trovato! È un admin
            destinazione = '/admin/dashboard' // Gli admin vanno nella loro area
        }
    }

    // Se non troviamo nessuno con quella email
    if (!user) {
      return { error: "Credenziali non valide." }
    }

    // 3. Controllo Password
    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
      return { error: "Credenziali non valide." }
    }

    // 4. Crea la sessione con il ruolo corretto
    await creaSessione(user.id, ruolo)

  } catch (err) {
    console.error(err)
    return { error: "Errore del server." }
  }

  // 5. Redirect finale 
  redirect(destinazione)
}


// AZIONE DI REGISTRAZIONE
export async function registraUtente(prevState, formData) {
  const nome = formData.get("nome")
  const cognome = formData.get("cognome")
  const email = formData.get("email")
  const password = formData.get("password")
  const sesso = formData.get("sesso")
  const dataNascitaRaw = formData.get("data_nascita") 

  if (!email || !password || !nome) {
    return { error: "Tutti i campi sono obbligatori" }
  }

  // controllo duplicati
  try {
    const esiste = await db.atleta.findUnique({ where: { email } })
    if (esiste) return { error: "Email già registrata" }

    // 4. Hashing Password
    const hashedPassword = await bcrypt.hash(password, 10) 

    // 5. Creazione nel Database
    const newUser = await db.atleta.create({
      data: { 
        nome, 
        cognome, 
        email, 
        password: hashedPassword,
        sesso: sesso || null, 
        data_nascita: dataNascitaRaw ? new Date(dataNascitaRaw) : null 
      }
    })

    // Login automatico
    await creaSessione(newUser.id, 'atleta')

  } catch (err) {
    console.error(err)
    return { error: "Errore durante la creazione account" }
  }

  redirect("/dashboard")
}

// LOGOUT
export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('session') // Eliminiamo il cookie di sessione
  redirect("/login")
}