export const dynamic = "force-dynamic"
import { db } from "@/lib/db"
import { cookies } from "next/headers"
import { jwtVerify } from "jose"
import Link from "next/link"
import { 
  LayoutDashboard, Dumbbell, Info, Youtube
} from "lucide-react"

// Funzione per verificare la sessione server-side
async function getUtenteId() {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")
  if (!session) return null
  try {
    const secretKey = new TextEncoder().encode(process.env.SESSION_SECRET || 'chiave-segreta-super-difficile')
    const { payload } = await jwtVerify(session.value, secretKey)
    return payload.userId
  } catch { return null }
}

export default async function EserciziPage() {
  const userId = await getUtenteId()
  if (!userId) return <div className="p-10">Accesso negato</div>

  // QUERY PRISMA
  const esercizi = await db.esercizio.findMany({
    include: { gruppo: true },
    orderBy: { nome: 'asc' }
  })

  // Helper per il colore della difficoltà
  const getDifficoltaStyle = (diff) => {
    if (diff === 'Bassa') return 'bg-green-50 text-green-600 border-green-100';
    if (diff === 'Media') return 'bg-yellow-50 text-yellow-600 border-yellow-100';
    return 'bg-red-50 text-red-600 border-red-100';
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans p-6 md:p-10 selection:bg-purple-100">
      
      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-10">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-purple-600 transition mb-6 text-sm font-medium group">
           <LayoutDashboard className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
           Torna alla Dashboard
        </Link>
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                    Catalogo Esercizi
                </h1>
                
                <div className="text-slate-500 text-lg">
                    Esplora la libreria tecnica. Guarda i video tutorial per perfezionare la tua esecuzione.
                </div>
            </div>
        </div>
      </div>

      {/* GRIGLIA ESERCIZI */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {esercizi.map((es) => (
            <div key={es.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-purple-100/50 transition duration-300 group flex flex-col h-full">
                
                {/* Intestazione Card */}
                <div className="flex items-start justify-between mb-4">
                    <div className="bg-purple-50 text-purple-600 p-3 rounded-2xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        <Dumbbell className="w-6 h-6" />
                    </div>
                    
                    <div className="flex gap-2">
                        {/* BADGE GRUPPO */}
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 border border-slate-200">
                            {es.gruppo.nome}
                        </span>

                        {/* BADGE DIFFICOLTA */}
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getDifficoltaStyle(es.difficolta)}`}>
                            {es.difficolta}
                        </span>
                    </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">{es.nome}</h3>
                
                <div className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">
                    {es.descrizione_tecnica}
                </div>

                {/* AREA LINK VIDEO */}
                <div className="mt-auto pt-4 border-t border-slate-50">
                    {es.link_video ? (
                        <a href={es.link_video} target="_blank" rel="noopener noreferrer"
                           className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-red-600 transition shadow-lg shadow-slate-200 group-hover:shadow-red-200 transform active:scale-95">
                            <Youtube className="w-5 h-5" /> Guarda Tutorial
                        </a>
                    ) : (
                        <button disabled className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-50 text-slate-400 font-bold text-sm cursor-not-allowed border border-slate-100">
                            <Info className="w-5 h-5" /> Video non disponibile
                        </button>
                    )}
                </div>

            </div>
        ))}
      </div>
      
    </div>
  )
}