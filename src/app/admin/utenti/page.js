import { getAtleti } from "@/actions/admin"
import DeleteUserButton from "@/components/DeleteUserButton"
import Link from "next/link"
import { 
  Users, 
  LayoutDashboard, 
  Calendar, 
  Dumbbell,
  Mail,
  ShieldAlert
} from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function AdminUtenti() {
  const atleti = await getAtleti()

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 pb-20">
      
      {/* Navbar Admin */}
      <header className="bg-slate-800/80 backdrop-blur-md border-b border-slate-700 px-6 py-4 flex justify-between items-center sticky top-0 z-20 shadow-lg">
        <div className="flex items-center gap-3">
            <Link href="/admin/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white transition bg-slate-700/50 px-3 py-2 rounded-lg hover:bg-slate-600">
                <LayoutDashboard className="w-4 h-4" />
                <span className="text-sm font-bold">Dashboard</span>
            </Link>
            <div className="h-6 w-px bg-slate-700 mx-2"></div>
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-400" /> Gestione Utenti
              </h1>
            </div>
        </div>
        <div className="text-xs font-mono text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
            TOTALE: {atleti.length}
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-8">
        
        {atleti.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-slate-500 bg-slate-800/30 rounded-3xl border border-slate-700/50 border-dashed">
                <div className="bg-slate-800 p-4 rounded-full mb-4">
                    <Users className="w-12 h-12 text-slate-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-300 mb-2">Nessun atleta trovato</h2>
                <p className="text-sm">Appena qualcuno si registrerà, comparirà qui.</p>
            </div>
        ) : (
            <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl shadow-black/20">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        {/* Intestazione Tabella */}
                        <thead>
                            <tr className="bg-slate-900/50 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-700">
                                <th className="p-5 font-bold">Atleta</th>
                                <th className="p-5 font-bold">Contatti</th>
                                <th className="p-5 font-bold">Data Iscrizione</th>
                                <th className="p-5 font-bold text-center">Attività</th>
                                <th className="p-5 font-bold text-right">Azioni</th>
                            </tr>
                        </thead>

                        {/* Corpo Tabella */}
                        <tbody className="divide-y divide-slate-700/50">
                            {atleti.map((user) => (
                                <tr key={user.id} className="group hover:bg-slate-700/20 transition-colors">
                                    
                                    {/* Nome e Avatar */}
                                    <td className="p-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20 border border-white/10">
                                                {user.nome.charAt(0).toUpperCase()}{user.cognome?.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="font-bold text-white text-base">{user.nome} {user.cognome}</div>
                                                <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                                    ID: <span className="font-mono text-slate-600">#{user.id.toString().slice(-4)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Email */}
                                    <td className="p-5">
                                        <div className="flex items-center gap-2 text-slate-300 text-sm">
                                            <Mail className="w-3.5 h-3.5 text-slate-500" />
                                            {user.email}
                                        </div>
                                    </td>

                                    {/* Data */}
                                    <td className="p-5">
                                        <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                                            <Calendar className="w-3.5 h-3.5 opacity-50" />
                                            {new Date(user.data_iscrizione).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </div>
                                    </td>

                                    {/* Schede */}
                                    <td className="p-5 text-center">
                                        {user.schede.length > 0 ? (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
                                                <Dumbbell className="w-3 h-3" />
                                                {user.schede.length} Schede
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-700/50 text-slate-500 border border-slate-700 text-xs font-medium">
                                                Nessuna scheda
                                            </span>
                                        )}
                                    </td>

                                    {/* Bottone Elimina */}
                                    <td className="p-5 text-right">
                                        <div className="flex justify-end opacity-60 group-hover:opacity-100 transition-opacity">
                                            <DeleteUserButton id={user.id} nome={`${user.nome} ${user.cognome}`} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}

        {/* Info Box */}
        <div className="bg-blue-900/10 border border-blue-500/20 p-4 rounded-xl flex gap-3 text-sm text-blue-300 max-w-2xl mx-auto mt-8">
            <ShieldAlert className="w-5 h-5 flex-shrink-0" />
            <p>
                <strong>Nota Amministratore:</strong> Eliminare un utente è un'azione irreversibile. 
                Verranno rimosse automaticamente anche tutte le sue schede di allenamento e lo storico dei progressi.
            </p>
        </div>

      </main>
    </div>
  )
}