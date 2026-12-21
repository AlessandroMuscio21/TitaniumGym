import { db } from "@/lib/db"
import { cookies } from "next/headers"
import { jwtVerify } from "jose"
import Link from "next/link"
import DeleteSchedaBtn from "@/components/DeleteSchedaBtn" // <--- ECCO IL NUOVO COMPONENTE IMPORTATO
import { 
  Plus, 
  LayoutDashboard, 
  Dumbbell, 
  Calendar, 
  ChevronRight
} from "lucide-react"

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

export default async function SchedePage() {
  const userId = await getUtenteId()
  if (!userId) return <div className="p-10">Accesso negato</div>

  const schede = await db.scheda.findMany({
    where: { atletaId: userId },
    orderBy: { data_creazione: 'desc' },
    include: { esercizi: true }
  })

  return (
    <div className="min-h-screen bg-slate-50 font-sans p-6 md:p-10 selection:bg-indigo-100">
      
      {/* HEADER PRO */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200/60 pb-8">
            <div>
                <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition mb-4 text-sm font-medium group">
                    <LayoutDashboard className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
                    Dashboard
                </Link>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                    I tuoi Allenamenti
                </h1>
                <p className="text-slate-500 mt-2 text-lg max-w-xl">
                    Gestisci le tue schede settimanali. Crea nuovi percorsi o ottimizza quelli esistenti.
                </p>
            </div>
            
            <Link href="/schede/editor" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 active:scale-95 transition flex items-center gap-3">
                <Plus className="w-5 h-5 stroke-[3]" /> Nuova Scheda
            </Link>
        </div>
      </div>

      {/* GRIGLIA SCHEDE */}
      <div className="max-w-6xl mx-auto">
        {schede.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schede.map((scheda, index) => (
              <div 
                key={scheda.id} 
                className="group bg-white rounded-3xl p-1 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100/50 hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Contenuto Card */}
                <div className="bg-white rounded-[20px] p-6 h-full flex flex-col relative overflow-hidden">
                    
                    {/* Sfondo decorativo sfumato (Top Gradient) */}
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${index % 2 === 0 ? 'from-indigo-500 to-blue-500' : 'from-purple-500 to-pink-500'}`}></div>

                    {/* Header Card */}
                    <div className="flex justify-between items-start mb-6">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-2xl shadow-sm transition-colors ${index % 2 === 0 ? 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white' : 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white'}`}>
                            {scheda.nome_scheda.charAt(0).toUpperCase()}
                        </div>
                        
                        {/* Menu Azioni (QUI C'È IL BOTTONE INTELLIGENTE) */}
                        <div className="flex gap-2 relative z-10">
                             <DeleteSchedaBtn id={scheda.id} />
                        </div>
                    </div>

                    {/* Titolo e Info */}
                    <div className="mb-6 flex-grow">
                        <h3 className="text-xl font-bold text-slate-800 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
                            {scheda.nome_scheda}
                        </h3>
                        <p className="text-sm text-slate-400 line-clamp-2">
                            {scheda.note_generali || "Nessuna nota aggiuntiva."}
                        </p>
                    </div>

                    {/* Statistiche Mini */}
                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4">
                        <div className="flex items-center gap-1.5">
                            <Dumbbell className="w-4 h-4 text-slate-400" />
                            {scheda.esercizi.length} Esercizi
                        </div>
                        <div className="w-px h-4 bg-slate-300"></div>
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            {new Date(scheda.data_creazione).toLocaleDateString('it-IT')}
                        </div>
                    </div>

                    {/* Bottone Modifica */}
                    <Link 
                        href={`/schede/editor?id=${scheda.id}`}
                        className="w-full py-3 rounded-xl border border-indigo-100 text-indigo-600 font-bold text-center hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all flex items-center justify-center gap-2"
                    >
                        Apri Editor <ChevronRight className="w-4 h-4" />
                    </Link>

                </div>
              </div>
            ))}
          </div>
        ) : (
          /* EMPTY STATE MIGLIORATO */
          <div className="text-center py-24 bg-white rounded-[2rem] border border-dashed border-slate-300 shadow-sm">
            <div className="w-24 h-24 bg-indigo-50 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Dumbbell className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Nessuna scheda trovata</h3>
            <p className="text-slate-500 max-w-md mx-auto mb-8 text-lg">
              Non hai ancora creato nessun piano di allenamento. Inizia subito per tracciare i tuoi progressi.
            </p>
            <Link href="/schede/editor" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
              <Plus className="w-5 h-5" /> Crea la tua prima scheda
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}