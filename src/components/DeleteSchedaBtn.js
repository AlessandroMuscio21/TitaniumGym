'use client'

import { useState } from 'react'
import { Trash2, Loader2 } from 'lucide-react'
import { eliminaScheda } from '@/actions/schede'

export default function DeleteSchedaBtn({ id }) {
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete(e) {
    // Blocca il click per evitare che apra la scheda (perché il bottone è dentro un Link o vicino)
    e.preventDefault() 
    e.stopPropagation()

    // 1. Chiedi conferma
    const confermato = window.confirm("Sei sicuro di voler eliminare questa scheda? L'operazione non è reversibile.")
    
    if (confermato) {
      setIsDeleting(true)
      // 2. Chiama l'azione server
      await eliminaScheda(id)
      // Non serve settare false perché la pagina si ricaricherà o il componente sparirà
    }
  }

  return (
    <button 
      onClick={handleDelete} 
      disabled={isDeleting}
      className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition disabled:opacity-50" 
      title="Elimina Scheda"
    >
      {isDeleting ? (
        <Loader2 className="w-5 h-5 animate-spin text-red-600" />
      ) : (
        <Trash2 className="w-5 h-5" />
      )}
    </button>
  )
}