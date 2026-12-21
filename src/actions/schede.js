//FILE PER AZIONI SULLE SCHEDE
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
    // AGGIUNTA LA CHIAVE DI RISERVA
    const secretKey = new TextEncoder().encode(process.env.SESSION_SECRET || 'chiave-segreta-super-difficile')
    const { payload } = await jwtVerify(session.value, secretKey)
    return payload.userId
  } catch { return null }

}

// 1. RESTITUISCI TUTTI GLI ESERCIZI DISPONIBILI
export async function getEsercizi() {
  return await db.esercizio.findMany({
    include: { gruppo: true },
    orderBy: { nome: 'asc' }
  })
}


// 2. OTTIENI UNA SCHEDA SPECIFICA
export async function getSchedaById(id) {
  const userId = await getUserId()
  if (!userId) return null

  const scheda = await db.scheda.findUnique({
    where: { id: parseInt(id) },
    include: {
      esercizi: {
        include: { esercizio: { include: { gruppo: true } } },
        orderBy: { ordine_esecuzione: 'asc' }
      }
    }
  })


  if (scheda && scheda.atletaId !== userId) return null
  return scheda
}


// 3. SALVA LA SCHEDA
export async function salvaScheda(data) {
  const userId = await getUserId()
  // Ora userId non sarà più null!
  if (!userId) return { success: false, error: "Non autorizzato. Prova a rifare il login." }

  try {
    if (data.id) {
      // MODIFICA
      await db.dettaglioScheda.deleteMany({
        where: { schedaId: parseInt(data.id) }
      })

      await db.scheda.update({
        where: { id: parseInt(data.id) },
        data: {
          nome_scheda: data.nome,
          note_generali: data.note,
          
          esercizi: {
            create: data.esercizi.map((es, index) => ({
              esercizioId: es.id,
              numero_serie: es.serie,
              numero_ripetizioni: es.rips,
              recupero_secondi: es.recupero,
              ordine_esecuzione: index + 1
            }))
          }
        }
      })

    } else {

      // SE NUOVA 
      await db.scheda.create({
        data: {
          nome_scheda: data.nome,
          note_generali: data.note,
          atletaId: userId,
          stato: true,
          esercizi: {
            create: data.esercizi.map((es, index) => ({
              esercizioId: es.id,
              numero_serie: es.serie,
              numero_ripetizioni: es.rips,
              recupero_secondi: es.recupero,
              ordine_esecuzione: index + 1
            }))
          }
        }
      })
    }

    revalidatePath('/schede')
    revalidatePath('/dashboard')
    return { success: true }

  } catch (error) {
    console.error(error)
    return { success: false, error: "Errore nel database: " + error.message }
  }
}


// 4. ELIMINA SCHEDA

export async function eliminaScheda(input) {
  // Gestisce sia se arriva da un form (FormData) sia se arriva diretto (ID)
  const id = input instanceof FormData ? input.get("id") : input
  const userId = await getUserId()
  if (!userId) return { success: false, error: "Non autorizzato" }
  
  try {
    const scheda = await db.scheda.findUnique({ where: { id: parseInt(id) } })
    if (!scheda || scheda.atletaId !== userId) {
      return { success: false, error: "Operazione non consentita" }

    }
    await db.dettaglioScheda.deleteMany({ where: { schedaId: parseInt(id) } })
    await db.scheda.delete({ where: { id: parseInt(id) } })
    revalidatePath('/schede')

    return { success: true }
  } catch (error) {
    return { success: false, error: "Errore durante l'eliminazione" }
  }
} 