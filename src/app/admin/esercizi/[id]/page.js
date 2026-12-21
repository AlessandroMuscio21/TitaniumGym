import { getGruppi, getEsercizioById } from "@/actions/admin"
import AdminEsercizioForm from "@/components/AdminEsercizioForm"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default async function ModificaEsercizioPage({ params }) { //funzione per prendere l'id dagli url per modificare l'esercizio
  const resolvedParams = await params
  const { id } = resolvedParams
  
  const esercizio = await getEsercizioById(id)
  const gruppi = await getGruppi()

  if (!esercizio) return <div className="p-10 text-white">Esercizio non trovato (ID: {id})</div>

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        
        <Link href="/admin/esercizi" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition">
            <ChevronLeft className="w-4 h-4" /> Torna alla lista
        </Link>

        <h1 className="text-3xl font-bold mb-2">Modifica: {esercizio.nome}</h1>
        <p className="text-slate-400 mb-8">Aggiorna i dettagli dell'esercizio.</p>

        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-8 shadow-2xl">
            {/* Passiamo l'esercizio esistente al form così lo compila in automatico */}
            <AdminEsercizioForm esercizio={esercizio} gruppi={gruppi} />
        </div>

      </div>
    </div>
  )
}