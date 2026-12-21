import { getDatiProgressi, aggiungiPeso, aggiungiMassimale, eliminaRecord } from "@/actions/progressi"
import ProgressiChart from "@/components/ProgressiChart"
import Link from "next/link"
import { 
  LayoutDashboard, 
  Scale, 
  TrendingUp, 
  Trash2, 
  PlusCircle,
  History,
  Camera,
  Image as ImageIcon,
  ArrowUpRight,
  Trophy,
  Dumbbell
} from "lucide-react"

export default async function ProgressiPage() {
  const { peso: datiPeso, massimali: datiMassimali } = await getDatiProgressi()

  // Calcoli Peso
  const pesoAttuale = datiPeso.length > 0 ? datiPeso[datiPeso.length - 1].peso_corporeo : 0
  const variazione = datiPeso.length > 1 ? (pesoAttuale - datiPeso[0].peso_corporeo).toFixed(1) : 0
  
  // Stile per risolvere il problema "Giallo" dell'autofill
  const inputStyle = "w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-slate-800 placeholder:text-slate-400 shadow-sm transition [color-scheme:light] autofill:shadow-[inset_0_0_0px_1000px_white] autofill:text-fill-color-black"

  return (
    <div className="min-h-screen bg-slate-50 font-sans p-6 md:p-10 selection:bg-indigo-100">
      
      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-10">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition mb-6 text-sm font-medium group">
           <LayoutDashboard className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
           Torna alla Dashboard
        </Link>
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
            <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                    I miei Progressi
                </h1>
                <p className="text-slate-500 text-lg max-w-2xl">
                    Monitora il peso corporeo e i tuoi massimali di forza.
                </p>
            </div>
            
            {/* WIDGET PESO */}
            {datiPeso.length > 0 && (
                <div className="flex gap-4">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                            <Scale className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 font-bold uppercase">Peso Oggi</p>
                            <p className="text-2xl font-extrabold text-slate-800">{pesoAttuale} kg</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* --- SEZIONE 1: PESO CORPOREO --- */}
        <section>
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Scale className="w-6 h-6 text-indigo-600" /> Andamento Peso
            </h2>
            
            <div className="bg-white p-1 rounded-[2rem] shadow-sm border border-slate-200 mb-8 h-80">
                 <ProgressiChart dati={datiPeso} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* FORM PESO */}
                <div className="lg:col-span-4 bg-white p-6 rounded-3xl shadow-lg shadow-indigo-100/50 border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-6">Registra Peso</h3>
                    <form action={aggiungiPeso} className="space-y-4">
                        <div className="relative">
                            <input type="number" step="0.1" name="peso" required placeholder="0.0" className={inputStyle} />
                            <Scale className="absolute left-4 top-4 text-slate-400 w-6 h-6" />
                        </div>
                        {/* Campi Foto */}
                        <div className="space-y-2">
                            <input type="text" name="fotoFronte" placeholder="Link Foto Fronte (opzionale)" className="w-full p-3 bg-slate-50 rounded-xl text-sm border-0 focus:ring-2 focus:ring-indigo-500 text-slate-800 placeholder:text-slate-400 autofill:shadow-[inset_0_0_0px_1000px_#f8fafc]" />
                            <input type="text" name="fotoRetro" placeholder="Link Foto Retro (opzionale)" className="w-full p-3 bg-slate-50 rounded-xl text-sm border-0 focus:ring-2 focus:ring-indigo-500 text-slate-800 placeholder:text-slate-400 autofill:shadow-[inset_0_0_0px_1000px_#f8fafc]" />
                        </div>
                        <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
                            Salva Peso
                        </button>
                    </form>
                </div>

                {/* TABELLA PESO */}
                <div className="lg:col-span-8 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-[400px]">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 font-bold text-slate-700">Storico Peso</div>
                    <div className="overflow-y-auto flex-1 p-2">
                        {datiPeso.slice().reverse().map((item) => (
                            <div key={item.id} className="flex justify-between items-center p-4 hover:bg-slate-50 rounded-xl border-b border-slate-50 last:border-0">
                                <div className="flex items-center gap-3">
                                    <div className="text-xs font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded">
                                        {new Date(item.data_rilevazione).toLocaleDateString()}
                                    </div>
                                    {(item.foto_fronte || item.foto_retro) && <ImageIcon className="w-4 h-4 text-purple-500" />}
                                </div>
                                <div className="font-bold text-slate-800">{item.peso_corporeo} kg</div>
                                <form action={eliminaRecord.bind(null, 'peso', item.id)}>
                                    <button className="text-slate-300 hover:text-red-500 p-2"><Trash2 className="w-4 h-4" /></button>
                                </form>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* --- SEZIONE 2: MASSIMALI (NUOVO) --- */}
        <section className="pt-8 border-t border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-amber-500" /> I miei Massimali (1RM)
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* FORM MASSIMALI */}
                <div className="lg:col-span-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-6">Nuovo Record</h3>
                    <form action={aggiungiMassimale} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Esercizio</label>
                            <select name="esercizio" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none">
                                <option value="Squat">Squat</option>
                                <option value="Panca Piana">Panca Piana</option>
                                <option value="Stacco da Terra">Stacco da Terra</option>
                                <option value="Military Press">Military Press</option>
                            </select>
                        </div>
                        <div className="relative">
                            <input type="number" step="0.5" name="peso" required placeholder="Carico (kg)" className={inputStyle} />
                            <Dumbbell className="absolute left-4 top-4 text-slate-400 w-6 h-6" />
                        </div>
                        <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-black transition shadow-lg">
                            Registra Massimale
                        </button>
                    </form>
                </div>

                {/* LISTA MASSIMALI */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {datiMassimali.length > 0 ? datiMassimali.map((rec) => (
                        <div key={rec.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center group hover:border-amber-200 transition">
                            <div>
                                <p className="text-xs text-slate-400 font-bold uppercase mb-1">{rec.esercizio}</p>
                                <p className="text-2xl font-extrabold text-slate-800">{rec.peso} <span className="text-sm text-slate-400">kg</span></p>
                                <p className="text-[10px] text-slate-400 mt-1">Registrato il {new Date(rec.data).toLocaleDateString()}</p>
                            </div>
                            <form action={eliminaRecord.bind(null, 'massimale', rec.id)}>
                                <button className="p-3 bg-slate-50 text-slate-300 rounded-xl hover:bg-red-50 hover:text-red-500 transition">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    )) : (
                        <div className="col-span-full py-10 text-center text-slate-400 bg-white rounded-3xl border border-dashed border-slate-200">
                            Non hai ancora registrato nessun massimale.
                        </div>
                    )}
                </div>

            </div>
        </section>

      </div>
    </div>
  )
}