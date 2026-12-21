'use client'

import { Trash2, Loader2 } from "lucide-react"
import { useTransition } from "react"
import { eliminaEsercizio } from "@/actions/admin"
import { useRouter } from "next/navigation" // Importante per ricaricare

export default function DeleteButton({ id }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter() // Hook per forzare il ricaricamento

  const handleDelete = () => {
    // 1. Chiedi conferma
    const confermato = window.confirm("Sei sicuro di voler eliminare questo esercizio? Se è usato nelle schede degli atleti, l'operazione verrà bloccata.")
    
    if (confermato) {
      const formData = new FormData()
      formData.append("id", id)
      
      startTransition(async () => {
        // 2. Chiamiamo il server e aspettiamo la risposta
        const result = await eliminaEsercizio(formData)
        
        if (result?.error) {
            // 3. SE C'È ERRORE: Avvisa l'utente
            alert("❌ Errore: " + result.error)
        } else {
            // 4. SE SUCCESSO: Ricarica la vista
            router.refresh()
            // Opzionale: un feedback visivo veloce
            // alert("Esercizio eliminato!") 
        }
      })
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="p-2.5 bg-slate-700/50 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-transparent hover:border-red-500/50 rounded-lg transition-all"
      title="Elimina Esercizio"
    >
      {isPending ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Trash2 className="w-4 h-4" />
      )}
    </button>
  )
}