'use client'

import Link from "next/link"
import { useActionState } from "react" // <--- Aggiornato anche qui
import { loginUtente } from "@/actions/auth"
import { AlertCircle, Loader2 } from "lucide-react"

const initialState = { error: null }

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginUtente, initialState)

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-900 font-sans p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-200">
        
        <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-slate-800">Bentornato</h1>
            <p className="text-slate-500 mt-2">Accedi al tuo account TitaniumGym</p>
        </div>

        {state?.error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center gap-3 border border-red-100 animate-pulse">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-bold">{state.error}</p>
            </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
            <input 
              type="email" 
              name="email" 
              placeholder="mario.rossi@email.com" 
              required 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="••••••••" 
              required 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <button 
            type="submit" 
            disabled={isPending}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex justify-center items-center gap-2 disabled:opacity-70"
          >
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Accedi"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-slate-500">
            Non hai ancora un account?{' '}
            <Link href="/register" className="text-blue-600 font-bold hover:underline">
              Registrati ora
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}