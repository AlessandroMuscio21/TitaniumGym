import { getEserciziAdmin } from "@/actions/admin"
import DeleteButton from "@/components/DeleteButton"
import Link from "next/link"
import { 
  Plus, 
  LayoutDashboard,
  Video,
  Dumbbell,
  AlignLeft,
  Pencil,
  Layers
} from "lucide-react"

export const dynamic = 'force-dynamic' //pagina dinamica

export default async function AdminEsercizi() {
  const esercizi = await getEserciziAdmin()

  // LOGICA DI RAGGRUPPAMENTO
  // Creiamo un oggetto dove le chiavi sono i gruppi (es. "Pettorali") e i valori sono liste di esercizi.
  
  const eserciziPerGruppo = esercizi.reduce((acc, es) => {
    const gruppo = es.gruppoMuscolare?.nome || 'Altro';
    if (!acc[gruppo]) {
      acc[gruppo] = [];
    }
    acc[gruppo].push(es);
    return acc;
  }, {});

  // Ordiniamo i nomi dei gruppi alfabeticamente
  const gruppiOrdinati = Object.keys(eserciziPerGruppo).sort();

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 pb-10">
      
      {/* Header Fisso */}
      <header className="bg-slate-800/80 backdrop-blur-md border-b border-slate-700 px-6 py-4 flex justify-between items-center sticky top-0 z-20 shadow-lg">
        <div className="flex items-center gap-3">
            <Link href="/admin/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white transition bg-slate-700/50 px-3 py-2 rounded-lg hover:bg-slate-600">
    <LayoutDashboard className="w-4 h-4" />
    <span className="text-sm font-bold">Dashboard</span>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-white">Catalogo Esercizi</h1>
              <p className="text-xs text-slate-400">{esercizi.length} esercizi totali • {gruppiOrdinati.length} categorie</p>
            </div>
        </div>
        <Link href="/admin/esercizi/nuovo" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition shadow-lg shadow-indigo-500/20 border border-indigo-500/50 hover:scale-105 transform duration-200">
            <Plus className="w-5 h-5" /> Nuovo Esercizio
        </Link>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-12">
        
        {esercizi.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 bg-slate-800/30 rounded-3xl border border-slate-700/50 border-dashed">
                <Dumbbell className="w-20 h-20 mb-4 opacity-20" />
                <p className="text-xl font-bold mb-2">Il catalogo è vuoto</p>
                <p className="text-sm">Inizia aggiungendo il primo esercizio!</p>
            </div>
        ) : (
            
            // MAPPA I GRUPPI MUSCOLARI (INVECE CHE TUTTI GLI ESERCIZI INSIEME)
            gruppiOrdinati.map((gruppo) => (
              <section key={gruppo} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Intestazione Sezione Gruppo */}
                <div className="flex items-center gap-3 mb-6 border-b border-slate-700/50 pb-2">
                  <div className="bg-slate-800 p-2 rounded-lg text-indigo-400 border border-slate-700">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">{gruppo}</h2>
                  <span className="text-sm font-medium text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
                    {eserciziPerGruppo[gruppo].length}
                  </span>
                </div>

                {/* Griglia Esercizi di questo Gruppo */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {eserciziPerGruppo[gruppo].map((es) => (
                        <div key={es.id} className="group bg-slate-800 rounded-2xl border border-slate-700 p-6 hover:border-indigo-500/50 hover:bg-slate-800/80 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col relative overflow-hidden">
                            
                            {/* Titolo e Badge */}
                            <div className="mb-4 relative z-10">
                                <h3 className="font-bold text-xl text-white mb-3 group-hover:text-indigo-400 transition-colors">{es.nome}</h3>
                                
                                <div className="flex flex-wrap items-center gap-2">
                                    {/* Badge Gruppo */}
                                    <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-700 text-slate-200 flex items-center gap-1.5 border border-slate-600">
                                        <Dumbbell className="w-3.5 h-3.5" />
                                        {es.gruppoMuscolare?.nome || 'Generico'}
                                    </span>

                                    {/* Badge Difficoltà */}
                                    <span className={`text-xs font-extrabold px-3 py-1.5 rounded-lg border uppercase tracking-wider ${
                                        es.difficolta === 'Alta' ? 'border-red-500/30 text-red-400 bg-red-500/10' :
                                        es.difficolta === 'Media' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10' :
                                        'border-green-500/30 text-green-400 bg-green-500/10'
                                    }`}>
                                        {es.difficolta}
                                    </span>
                                </div>
                            </div>

                            {/* Descrizione */}
                            <div className="mb-6 relative z-10 flex-grow border-t border-slate-700/50 pt-4 mt-2">
                                <div className="flex items-start gap-2 text-slate-300 text-sm leading-relaxed">
                                    <AlignLeft className="w-4 h-4 mt-1 flex-shrink-0 opacity-50 text-indigo-400" />
                                    <p className="line-clamp-3">
                                        {es.descrizione_tecnica ? es.descrizione_tecnica : <span className="italic opacity-40 text-slate-500">Nessuna descrizione disponibile.</span>}
                                    </p>
                                </div>
                            </div>

                            {/* Footer Azioni */}
                            <div className="flex items-center justify-between mt-auto relative z-10 pt-2">
                                {/* Link Video */}
                                {es.link_video ? (
                                    <a href={es.link_video} target="_blank" className="text-indigo-400 hover:text-white flex items-center gap-1.5 text-xs font-bold transition-colors py-1.5 px-3 rounded-lg bg-indigo-500/10 hover:bg-indigo-600">
                                        <Video className="w-4 h-4" /> GUARDA VIDEO
                                    </a>
                                ) : (
                                    <span className="text-slate-600 text-xs font-medium select-none px-2">No Video</span>
                                )}

                                <div className="flex items-center gap-2">
                                    <Link href={`/admin/esercizi/${es.id}`} className="p-2.5 bg-slate-700 hover:bg-blue-600 text-slate-300 hover:text-white rounded-xl transition-all shadow-sm" title="Modifica">
                                        <Pencil className="w-4 h-4" />
                                    </Link>
                                    
                                    <DeleteButton id={es.id} />
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
              </section>
            ))
        )}
      </main>
    </div>
  )
}