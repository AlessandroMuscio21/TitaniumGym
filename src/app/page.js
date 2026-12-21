import Link from "next/link"
import { Dumbbell } from "lucide-react"
// Rimuovi gli import di cookies, db o redirect se c'erano

export default function Home() {
  // ABBIAMO RIMOSSO IL BLOCCO "if (session) redirect..."
  // Ora la pagina viene caricata sempre, anche se sei loggato.

  return (
    <main className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white relative overflow-hidden">
      
      {/* Background Image con overlay scuro */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>

      {/* Contenuto */}
      <div className="z-10 text-center px-4 max-w-3xl">
        <div className="mb-6 flex justify-center">
          <div className="bg-blue-600 p-4 rounded-full shadow-lg shadow-blue-500/50">
            <Dumbbell className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Titanium<span className="text-blue-500">Gym</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 mb-10 font-light">
          La piattaforma definitiva per monitorare i tuoi allenamenti, 
          tracciare i progressi e superare i tuoi limiti.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/login" // Punta sempre al login/registrazione
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition transform hover:scale-105 shadow-xl"
            >
              Inizia Ora
            </Link>
        </div>
      </div>
      
      {/* Footerino */}
      <div className="absolute bottom-6 text-slate-500 text-sm">
        Progetto Esame • TitaniumGym v1.0
      </div>

    </main>
  )
}