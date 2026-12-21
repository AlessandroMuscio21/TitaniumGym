import { logout } from "@/actions/auth"
import { getEserciziAdmin, getAtleti } from "@/actions/admin"
import Link from "next/link"
import { 
  ShieldCheck, 
  LogOut, 
  Users, 
  Dumbbell,
  Activity,
  ArrowRight
} from "lucide-react"

export const dynamic = 'force-dynamic' // Forziamo il rendering dinamico per avere dati sempre aggiornati

export default async function AdminDashboard() {
  // Carichiamo i dati per mostrare le statistiche
  const esercizi = await getEserciziAdmin()
  const atleti = await getAtleti()

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 selection:bg-red-500/30">
      
      {/* Sfondo Decorativo */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Navbar Admin */}
      <nav className="bg-slate-800/80 backdrop-blur-md border-b border-slate-700 px-6 py-4 flex justify-between items-center sticky top-0 z-50 relative">
        <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-red-600 to-orange-600 p-2 rounded-lg text-white shadow-lg shadow-red-500/20">
                <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
                Titanium<span className="text-red-500">Admin</span>
            </span>
        </div>
        
        <form action={logout}>
          <button className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition bg-slate-800 hover:bg-red-600 hover:border-red-500 px-4 py-2 rounded-lg border border-slate-700">
            <LogOut className="w-4 h-4" /> Esci
          </button>
        </form>
      </nav>

      <main className="max-w-6xl mx-auto p-6 md:p-10 relative z-10">
        
        <div className="mb-10">
            <h1 className="text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Pannello di Controllo</h1>
            <p className="text-slate-400">Benvenuto, Amministratore. Ecco la situazione della palestra.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* CARD 1: GESTIONE ESERCIZI */}
            <Link href="/admin/esercizi" className="group relative bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-900/20 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                    <Dumbbell className="w-40 h-40 text-red-500" />
                </div>
                
                <div className="relative z-10">
                    <div className="w-14 h-14 bg-slate-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 border border-slate-600 group-hover:border-red-500">
                        <Dumbbell className="w-7 h-7" />
                    </div>
                    
                    <h2 className="text-3xl font-bold mb-2 text-white group-hover:text-red-400 transition-colors">Esercizi</h2>
                    <p className="text-slate-400 mb-6 max-w-sm">Gestisci il catalogo globale. Aggiungi tutorial, descrizioni e organizza i gruppi muscolari.</p>
                    
                    {/* Contatore Statistico */}
                    <div className="flex items-center gap-4 border-t border-slate-700/50 pt-4">
                        <div className="flex flex-col">
                            <span className="text-3xl font-extrabold text-white">{esercizi.length}</span>
                            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Totali</span>
                        </div>
                        <div className="ml-auto bg-slate-900/50 p-2 rounded-full text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-transform">
                             <ArrowRight className="w-5 h-5" />
                        </div>
                    </div>
                </div>
            </Link>

            {/* CARD 2: GESTIONE UTENTI */}
            <Link href="/admin/utenti" className="group relative bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                    <Users className="w-40 h-40 text-blue-500" />
                </div>
                
                <div className="relative z-10">
                    <div className="w-14 h-14 bg-slate-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 border border-slate-600 group-hover:border-blue-500">
                        <Users className="w-7 h-7" />
                    </div>
                    
                    <h2 className="text-3xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">Utenti Iscritti</h2>
                    <p className="text-slate-400 mb-6 max-w-sm">Monitora gli atleti registrati. Verifica le iscrizioni recenti e gestisci gli account.</p>
                    
                    {/* Contatore Statistico */}
                    <div className="flex items-center gap-4 border-t border-slate-700/50 pt-4">
                        <div className="flex flex-col">
                            <span className="text-3xl font-extrabold text-white">{atleti.length}</span>
                            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Iscritti</span>
                        </div>
                         <div className="ml-auto bg-slate-900/50 p-2 rounded-full text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-transform">
                             <ArrowRight className="w-5 h-5" />
                        </div>
                    </div>
                </div>
            </Link>

        </div>
      </main>
    </div>
  )
}
