'use client'

import { UserX, Loader2 } from "lucide-react"
import { useTransition } from "react"
import { eliminaAtleta } from "@/actions/admin"
import { useRouter } from "next/navigation"

export default function DeleteUserButton({ id, nome }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const handleDelete = () => {
    // Chiediamo conferma col nome dell'utente per sicurezza
    const confermato = window.confirm(`ATTENZIONE: Stai per eliminare l'atleta ${nome}.\n\nTutti i suoi dati (schede, progressi, storico) verranno cancellati permanentemente.\nSei sicuro di voler procedere?`)
    
    if (confermato) {
      const formData = new FormData()
      formData.append("id", id)
      
      startTransition(async () => {
        const result = await eliminaAtleta(formData)
        
        if (result?.error) {
            alert("❌ Errore: " + result.error)
        } else {
            router.refresh() // Aggiorna la lista immediatamente
        }
      })
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="group flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-red-500/10 text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-500/50 rounded-lg transition-all text-xs font-bold"
      title="Elimina Utente per sempre"
    >
      {isPending ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
            <UserX className="w-4 h-4" />
            <span className="group-hover:inline hidden md:inline">Espelli</span>
        </>
      )}
    </button>
  )
}