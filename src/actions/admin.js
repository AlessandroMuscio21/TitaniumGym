'use server' //Indica che questo file gira solo sul server

import { db } from "@/lib/db" // Importa l'istanza del database Prisma
import { revalidatePath } from "next/cache" // Funzione per aggiornare la cache di una pagina


// SEZIONE 1: GESTIONE ESERCIZI

// 1. LEGGI TUTTI GLI ESERCIZI (Con descrizione e gruppo)
export async function getEserciziAdmin() {
  try { // Leggiamo tutti gli esercizi con i loro gruppi muscolari
    const esercizi = await db.esercizio.findMany({ 
      orderBy: { nome: 'asc' }, 
      select: {
        id: true,
        nome: true,
        difficolta: true,
        link_video: true,
        descrizione_tecnica: true,
        gruppo: { 
          select: { nome: true }
        }
      }
    })
    
    // Mappatura per il frontend
    return esercizi.map(es => ({ // Trasformiamo ogni esercizio
        ...es, // Tutti i campi dell'esercizio
        gruppoMuscolare: es.gruppo // rinomina gruppo in gruppoMuscolare
    }))

  } catch (error) {
    console.error("❌ ERRORE:", error)
    return [] // In caso di errore, ritorniamo un array vuoto per evitare crash
  }
}

// 2. ELIMINA ESERCIZIO
export async function eliminaEsercizio(formData) {
  const id = formData.get("id") // Otteniamo l'ID dell'esercizio da eliminare
  if (!id) return { error: "ID mancante" }

  try { // Proviamo a eliminare l'esercizio con l'ID specificato convertito in numero
    await db.esercizio.delete({ where: { id: parseInt(id) } }) 
    revalidatePath("/admin/esercizi") // Aggiorna la pagina degli esercizi dopo l'eliminazione
    return { success: "Esercizio eliminato." }
  } catch (error) {
    if (error.code === 'P2003') { // Vincolo di chiave esterna violato
        return { error: "Impossibile eliminare: questo esercizio è usato in una o più SCHEDE di allenamento." }
    }
    return { error: "Errore tecnico durante l'eliminazione." }
  }
}

// 3. LEGGI GRUPPI MUSCOLARI
export async function getGruppi() {
  return await db.gruppoMuscolare.findMany({ orderBy: { nome: 'asc' } })
}

// 4. LEGGI UN SINGOLO ESERCIZIO QUNANDO SI MODIFICA
export async function getEsercizioById(id) {
  const es = await db.esercizio.findUnique({
    where: { id: parseInt(id) },
    include: { gruppo: true }
  })
  
  if(es) {
      return { ...es, gruppoId: es.gruppoId } 
  }
  return null
}

// 5. SALVA (CREA O AGGIORNA) ESERCIZIO
export async function salvaEsercizio(prevState, formData) { 
  const id = formData.get("id")
  const nome = formData.get("nome")
  const gruppoId = formData.get("gruppoId")
  const difficolta = formData.get("difficolta")
  const link_video = formData.get("link_video")
  const descrizione = formData.get("descrizione")

  if (!nome || !gruppoId || !difficolta) {
    return { error: "Nome, Gruppo e Difficoltà sono obbligatori." }
  }

  try {
    const dati = {
      nome,
      gruppoId: parseInt(gruppoId),
      difficolta,
      link_video: link_video || null,
      descrizione_tecnica: descrizione || ""
    }

    if (id) {
      await db.esercizio.update({
        where: { id: parseInt(id) },
        data: dati
      })
    } else {
      const admin = await db.amministratore.findFirst()
      await db.esercizio.create({
        data: { ...dati, adminId: admin.id }
      })
    }

    revalidatePath("/admin/esercizi")
    return { success: "Esercizio salvato correttamente!" }

  } catch (error) {
    console.error(error)
    return { error: "Errore durante il salvataggio." }
  }
}



// SEZIONE 2: GESTIONE UTENTI


// 6. LEGGI TUTTI GLI ATLETI
export async function getAtleti() {
  try {
    const atleti = await db.atleta.findMany({
      orderBy: { data_iscrizione: 'desc' },
      include: {
        schede: true // Ci serve per contare le schede
      }
    })
    return atleti
  } catch (error) {
    console.error(error)
    return []
  }
}

// 7. ELIMINA ATLETA 
export async function eliminaAtleta(formData) {
  const idRaw = formData.get("id")
  if (!idRaw) return { error: "ID mancante" }

  // 1. CONVERSIONE FONDAMENTALE
  const id = parseInt(idRaw) 

  try {
    // ORDINE DI PULIZIA:

    // A. Cancelliamo i Massimali
    await db.massimale.deleteMany({
      where: { atletaId: id }
    })

    // B. Cancelliamo i Progressi
    await db.progressi.deleteMany({
      where: { atletaId: id }
    })

    // C. Cancelliamo i Dettagli delle Schede
    await db.dettaglioScheda.deleteMany({
      where: {
        scheda: {
          atletaId: id
        }
      }
    })

    // D. Cancelliamo le Schede stesse
    await db.scheda.deleteMany({
      where: { atletaId: id }
    })

    // E. FINALMENTE: Cancelliamo l'Atleta
    await db.atleta.delete({ 
        where: { id: id } 
    })
    
    revalidatePath("/admin/utenti")
    return { success: "Utente espulso e dati ripuliti con successo." }

  } catch (error) {
    console.error("Errore eliminazione:", error)
    return { error: "Errore tecnico: " + error.message }
  }
}