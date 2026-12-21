'use server'

import { db } from "@/lib/db"
import { cookies } from "next/headers"
import { jwtVerify } from "jose"
import { revalidatePath } from "next/cache"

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

// 1. OTTIENI DATI PROGRESSI (PESO E MASSIMALI)
export async function getDatiProgressi() {
  const userId = await getUserId()
  if (!userId) return { peso: [], massimali: [] }

  const peso = await db.progressi.findMany({
    where: { atletaId: userId },
    orderBy: { data_rilevazione: 'asc' }
  })
  
  const massimali = await db.massimale.findMany({
    where: { atletaId: userId },
    orderBy: { data: 'desc' }
  })

  return {
    // Aggiungi data formattata per il grafico
    peso: peso.map(p => ({
      ...p,
      data_formattata: p.data_rilevazione.toLocaleDateString('it-IT')
    })),
    massimali: massimali
  }
}

// 2. AGGIUNGI PESO CORPOREO
export async function aggiungiPeso(formData) {
  const userId = await getUserId()
  const peso = parseFloat(formData.get("peso"))
  const fotoFronte = formData.get("fotoFronte")
  const fotoRetro = formData.get("fotoRetro")
  
  if (!userId || !peso) return { success: false }

  try {
    await db.progressi.create({
      data: { peso_corporeo: peso, foto_fronte: fotoFronte, foto_retro: fotoRetro, atletaId: userId }
    })
    revalidatePath('/progressi')
    return { success: true }
  } catch (error) { return { success: false } }
}

// 3. AGGIUNGI MASSIMALE (NUOVO)
export async function aggiungiMassimale(formData) {
  const userId = await getUserId()
  const esercizio = formData.get("esercizio")
  const peso = parseFloat(formData.get("peso"))
  
  if (!userId || !peso || !esercizio) return { success: false }

  try {
    await db.massimale.create({
      data: { esercizio, peso, atletaId: userId }
    })
    revalidatePath('/progressi')
    return { success: true }
  } catch (error) { return { success: false } }
}

// 4. ELIMINA GENERICO (Peso o Massimale)
export async function eliminaRecord(tipo, id) {
  const userId = await getUserId()
  if (!userId) return { success: false }

  try {
    if (tipo === 'peso') {
        const record = await db.progressi.findUnique({ where: { id: parseInt(id) } })
        if (record.atletaId !== userId) return { success: false }
        await db.progressi.delete({ where: { id: parseInt(id) } })
    } else {
        const record = await db.massimale.findUnique({ where: { id: parseInt(id) } })
        if (record.atletaId !== userId) return { success: false }
        await db.massimale.delete({ where: { id: parseInt(id) } })
    }
    revalidatePath('/progressi')
    return { success: true }
  } catch (error) { return { success: false } }
}