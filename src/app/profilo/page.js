import { getProfilo } from "@/actions/profilo"
import { logout } from "@/actions/auth"
import ProfiloForm from "@/components/ProfiloForm"
import Link from "next/link"
import { LayoutDashboard, LogOut, ShieldCheck, Calendar } from "lucide-react"

export default async function ProfiloPage() {
  const utente = await getProfilo()
  if (!utente) return <div className="p-10 text-center">Utente non trovato</div>

  return (
    <div className="min-h-screen bg-slate-50 font-sans p-6 md:p-10 selection:bg-blue-100">
      
      {/* HEADER */}
      <div className="max-w-2xl mx-auto mb-8">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition mb-6 text-sm font-medium group">
           <LayoutDashboard className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
           Torna alla Dashboard
        </Link>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Il tuo Profilo
        </h1>
        <p className="text-slate-500">Gestisci le tue informazioni personali e le impostazioni dell'account.</p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* CARD INFO PRINCIPALI */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-100">
                <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold">
                    {utente.nome.charAt(0)}{utente.cognome.charAt(0)}
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-800">{utente.nome} {utente.cognome}</h2>
                    <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" /> Account Atleta Verificato
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
                        <Calendar className="w-4 h-4" /> Iscritto dal {new Date(utente.data_iscrizione).toLocaleDateString('it-IT')}
                    </div>
                </div>
            </div>

            {/* FORM DI MODIFICA */}
            <ProfiloForm utente={utente} />
        </div>

        {/* ZONA PERICOLOSA (LOGOUT) */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex justify-between items-center">
            <div>
                <h3 className="font-bold text-slate-800">Disconnessione</h3>
                <p className="text-sm text-slate-500">Esci in sicurezza dal tuo account.</p>
            </div>
            <form action={logout}>
                <button className="bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-red-600 hover:text-white transition flex items-center gap-2">
                    <LogOut className="w-5 h-5" /> Esci
                </button>
            </form>
        </div>

      </div>
    </div>
  )
}