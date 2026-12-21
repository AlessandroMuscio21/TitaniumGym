'use client'

import Link from "next/link"
import { useActionState } from "react"
import { registraUtente } from "@/actions/auth"
import { AlertCircle, Loader2 } from "lucide-react"

const initialState = { error: null }

export default function RegisterPage() {
  // HOOK REACT 19: Gestisce lo stato del form (caricamento, errori)
  const [state, formAction, isPending] = useActionState(registraUtente, initialState)

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-900 font-sans p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-200">
        
        <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-slate-800">Crea Account</h1>
            <p className="text-slate-500 mt-2">Unisciti alla famiglia TitaniumGym</p>
        </div>

        {/* GESTIONE ERRORI: Se il server risponde con un errore, lo mostriamo qui */}
        {state?.error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center gap-3 border border-red-100 animate-pulse">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-bold">{state.error}</p>
            </div>
        )}

        {/* L'attributo action={formAction} collega il form alla Server Action */}
        <form action={formAction} className="space-y-4">
          
          <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nome</label>
                <input type="text" name="nome" placeholder="Mario" required 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Cognome</label>
                <input type="text" name="cognome" placeholder="Rossi" required 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
          </div>

          {/* --- NUOVI CAMPI INSERITI --- */}
          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Data Nascita</label>
                <input type="date" name="data_nascita" required 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
            </div>
            <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Sesso</label>
                <select name="sesso" required 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Seleziona...</option>
                    <option value="M">Uomo</option>
                    <option value="F">Donna</option>
                </select>
            </div>
          </div>
          {/* ---------------------------- */}

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
            <input type="email" name="email" placeholder="mario.rossi@email.com" required 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
            <input type="password" name="password" placeholder="Scegli una password forte" required 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>

          <button type="submit" disabled={isPending}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex justify-center items-center gap-2 disabled:opacity-70"
          >
            {isPending ? (
              <> <Loader2 className="w-5 h-5 animate-spin" /> Registrazione... </>
            ) : ( "Registrati" )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-slate-500">
            Hai già un account?{' '}
            <Link href="/login" className="text-blue-600 font-bold hover:underline">Accedi qui</Link>
          </p>
        </div>
      </div>
    </div>
  )
}