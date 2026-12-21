import { cookies } from "next/headers"
import { jwtVerify } from "jose"
import { logout } from "@/actions/auth"
import Link from "next/link"
import { 
  Dumbbell, 
  TrendingUp, 
  LogOut, 
  User,
  LayoutDashboard,
  Settings,
  ChevronRight,
  Trophy,
  Activity
} from "lucide-react"
import { db } from "@/lib/db"

async function getUtente() {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")
  if (!session) return null
  try {
    const secretKey = new TextEncoder().encode(process.env.SESSION_SECRET || 'chiave-segreta-super-difficile')
    const { payload } = await jwtVerify(session.value, secretKey)
    const atleta = await db.atleta.findUnique({
      where: { id: payload.userId },
      select: { nome: true }
    })
    return atleta
  } catch (error) { return null }
}

export default async function Dashboard() {
  const utente = await getUtente()

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 relative overflow-hidden">
      
      {/* ====================================================================================
          1. LIVELLO SFONDO (DECORAZIONI SISTEMATE)
         ==================================================================================== */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          
          {/* A. MANUBRIO GIGANTE A SINISTRA (In alto) */}
          <div className="absolute top-[5%] -left-[2%] w-[450px] h-[450px] text-blue-950 opacity-[0.10] -rotate-12">
             <Dumbbell strokeWidth={1.2} className="w-full h-full" />
          </div>

          {/* B. BATTITO CARDIACO (Spostato IN BASSO per evitare sovrapposizioni) */}
          <div className="absolute bottom-[5%] -left-[5%] w-[500px] h-[200px] text-indigo-900 opacity-[0.15] -rotate-6">
             <Activity strokeWidth={1.5} className="w-full h-full" />
          </div>

          {/* C. SFUMATURA IN BASSO A DESTRA (MOLTO PIÙ SCURA E VISIBILE) */}
          {/* Ho alzato l'opacità a 0.6 (60%) e usato colori scurissimi (slate-950) per farla vedere bene */}
          <div className="absolute -bottom-[25%] -right-[15%] w-[1000px] h-[1000px] bg-gradient-to-tl from-slate-950 via-indigo-950 to-transparent rounded-full blur-[300px] opacity-50" />
          
          {/* D. SFUMATURA IN ALTO A SINISTRA (Leggero bilanciamento) */}
          <div className="absolute -top-[15%] -left-[10%] w-[600px] h-[600px] bg-blue-200 rounded-full blur-[120px] opacity-30" />
      </div>


      {/* ====================================================================================
          2. LIVELLO CONTENUTO
         ==================================================================================== */}
      <div className="relative z-10">
        
        {/* Navbar Premium */}
        <nav className="bg-white/70 backdrop-blur-xl px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 border-b border-white/50">
            <div className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-indigo-600 to-blue-600 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-200">
                    <Dumbbell className="w-6 h-6" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-slate-800">
                    Titanium<span className="text-indigo-600">Gym</span>
                </span>
            </div>
            
            <div className="flex items-center gap-4">
                <Link href="/profilo" className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition bg-white/50 hover:bg-white px-3 py-2 rounded-lg border border-slate-200/50">
                    <User className="w-4 h-4" /> Profilo
                </Link>

                <form action={logout}>
                <button className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-red-500 transition-colors px-4 py-2 rounded-full hover:bg-red-50 border border-transparent hover:border-red-100">
                    <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Esci</span>
                </button>
                </form>
            </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto p-6 md:p-10">
            
            {/* Welcome Header */}
            <header className="mb-12 relative">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <Link href="/profilo" className="group relative">
                        <div className="absolute inset-0 bg-indigo-600 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-white to-slate-100 border-4 border-white shadow-xl flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform duration-300">
                            <User className="w-8 h-8" />
                            <div className="absolute bottom-0 right-0 bg-slate-900 text-white p-1.5 rounded-full shadow-md border-2 border-white group-hover:bg-indigo-600 transition-colors">
                                <Settings className="w-3 h-3" />
                            </div>
                        </div>
                    </Link>
                    
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                            Bentornato, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">{utente ? utente.nome : 'Atleta'}</span>
                        </h1>
                        <p className="text-lg text-slate-500 mt-2 font-medium max-w-xl">
                            Ogni ripetizione conta. Oggi è un ottimo giorno per superare i tuoi limiti.
                        </p>
                    </div>
                </div>
            </header>

            {/* Bento Grid Menu */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Card 1: Le mie Schede */}
                <Link href="/schede" className="group relative bg-white/80 backdrop-blur-sm rounded-[2rem] p-8 shadow-sm border border-white/50 hover:shadow-2xl hover:shadow-indigo-100/60 hover:-translate-y-2 transition-all duration-300 overflow-hidden md:col-span-2">
                    <div className="absolute top-0 right-0 p-10 opacity-[0.05] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                        <LayoutDashboard className="w-64 h-64 text-indigo-900" />
                    </div>
                    
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
                                <LayoutDashboard className="w-7 h-7" />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">Le mie Schede</h2>
                            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                                Gestisci i tuoi allenamenti settimanali. Crea nuovi percorsi, modifica le serie e ottimizza la tua routine.
                            </p>
                        </div>
                        
                        <div className="mt-8 flex items-center gap-2 text-indigo-600 font-bold group-hover:gap-4 transition-all">
                            Gestisci Schede <ChevronRight className="w-5 h-5" />
                        </div>
                    </div>
                </Link>

                {/* Card 2: Progressi */}
                <Link href="/progressi" className="group relative bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-slate-200 hover:shadow-2xl hover:shadow-slate-300 hover:-translate-y-2 transition-all duration-300 overflow-hidden md:col-span-1 text-white">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingUp className="w-40 h-40 text-white" />
                    </div>
                    
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <div className="w-14 h-14 bg-white/10 backdrop-blur-sm text-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-slate-900 transition-all duration-300">
                                <TrendingUp className="w-7 h-7" />
                            </div>
                            <h2 className="text-2xl font-bold mb-3">I miei Progressi</h2>
                            <p className="text-slate-300 leading-relaxed">
                                Monitora il peso, i massimali e analizza i grafici dei tuoi miglioramenti.
                            </p>
                        </div>
                        
                        <div className="mt-8 w-full bg-white/10 hover:bg-white hover:text-slate-900 py-3 rounded-xl text-center font-bold transition-all">
                            Vedi Statistiche
                        </div>
                    </div>
                </Link>

                {/* Card 3: Catalogo Esercizi */}
                <Link href="/esercizi" className="group relative bg-white/80 backdrop-blur-sm rounded-[2rem] p-8 shadow-sm border border-white/50 hover:shadow-2xl hover:shadow-purple-100/60 hover:-translate-y-2 transition-all duration-300 overflow-hidden md:col-span-1">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                        <Dumbbell className="w-40 h-40 text-purple-600" />
                    </div>
                    <div className="relative z-10">
                        <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                            <Dumbbell className="w-7 h-7" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-purple-600 transition-colors">Esercizi</h2>
                        <p className="text-slate-400 leading-relaxed">
                            Esplora la libreria tecnica con video tutorial.
                        </p>
                    </div>
                </Link>
                
                {/* Card 4: Profilo Rapido */}
                <Link href="/profilo" className="group relative bg-white/60 backdrop-blur-sm rounded-[2rem] p-8 shadow-sm border border-white/50 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden md:col-span-2 flex flex-col md:flex-row items-center gap-6">
                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                        <Trophy className="w-8 h-8" />
                    </div>
                    <div className="text-center md:text-left">
                        <h2 className="text-xl font-bold text-slate-800 mb-1">Il tuo Profilo Atleta</h2>
                        <p className="text-slate-400 text-sm">
                            Mantieni aggiornati i tuoi dati personali per un'esperienza su misura.
                        </p>
                    </div>
                    
                    <div className="md:ml-auto mt-4 md:mt-0">
                        <span className="inline-block whitespace-nowrap bg-white border border-slate-200 text-slate-600 px-6 py-3 rounded-xl font-bold text-sm shadow-sm group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                            Gestisci Account
                        </span>
                    </div>
                </Link>

            </div>
        </main>
      </div>
    </div>
  )
}