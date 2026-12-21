'use server'

import { db } from "@/lib/db"
import { cookies } from "next/headers"
import { jwtVerify } from "jose"
import { revalidatePath } from "next/cache"

// Helper per ottenere ID utente
async function getUserId() {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")
  if (!session) return null
  try {
    const secretKey = new TextEncoder().encode(process.env.SESSION_SECRET || 'chiave-segreta-super-difficile')
    const { payload } = await jwtVerify(session.value, secretKey)
    return payload.userId
  } catch { return null }
}

// 1. LEGGI DATI PROFILO
export async function getProfilo() {
  const userId = await getUserId()
  if (!userId) return null

  const atleta = await db.atleta.findUnique({
    where: { id: userId },
    select: { nome: true, cognome: true, email: true, data_iscrizione: true }
  })
  
  return atleta
}

// 2. AGGIORNA DATI (Nome, Cognome, Email)
export async function aggiornaProfilo(prevState, formData) {
  const userId = await getUserId()
  if (!userId) return { error: "Non autorizzato" }

  const nome = formData.get("nome")
  const cognome = formData.get("cognome")
  const email = formData.get("email")

  if (!nome || !cognome || !email) {
    return { error: "Tutti i campi sono obbligatori" }
  }

  try {
    // Controlliamo se l'email è cambiata e se è già usata da qualcun altro
    const esistente = await db.atleta.findUnique({ where: { email } })
    if (esistente && esistente.id !== userId) {
        return { error: "Questa email è già in uso da un altro utente." }
    }

    await db.atleta.update({
      where: { id: userId },
      data: { nome, cognome, email }
    })

    revalidatePath('/profilo')
    revalidatePath('/dashboard') // Aggiorna il nome anche nella dashboard
    return { success: "Profilo aggiornato con successo!" }

  } catch (error) {
    return { error: "Errore durante l'aggiornamento." }
  }
}