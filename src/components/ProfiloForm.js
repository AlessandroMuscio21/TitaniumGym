'use client'

import { useActionState } from "react"
import { aggiornaProfilo } from "@/actions/profilo"
import { User, Mail, Save, AlertCircle, CheckCircle, Loader2 } from "lucide-react"

const initialState = { error: null, success: null }

export default function ProfiloForm({ utente }) {
  const [state, formAction, isPending] = useActionState(aggiornaProfilo, initialState)

  // FIX COLORE TESTO:
  // 1. autofill:shadow-... -> Toglie lo sfondo giallo e lo rende del colore del tema
  // 2. [-webkit-text-fill-color:black] -> FORZA il testo a essere nero anche con autofill
  const inputClass = "w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-all autofill:shadow-[inset_0_0_0px_1000px_#f8fafc] [-webkit-text-fill-color:black]"

  return (
    <form action={formAction} className="space-y-6">
      
      {state?.error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 border border-red-100">
            <AlertCircle className="w-5 h-5" />
            <p className="font-bold text-sm">{state.error}</p>
        </div>
      )}
      {state?.success && (
        <div className="bg-green-50 text-green-600 p-4 rounded-xl flex items-center gap-3 border border-green-100">
            <CheckCircle className="w-5 h-5" />
            <p className="font-bold text-sm">{state.success}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Nome</label>
            <div className="relative">
                <input 
                    type="text" 
                    name="nome" 
                    defaultValue={utente.nome}
                    className={inputClass} 
                />
                <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            </div>
        </div>

        <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Cognome</label>
            <div className="relative">
                <input 
                    type="text" 
                    name="cognome" 
                    defaultValue={utente.cognome}
                    className={inputClass}
                />
                <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
        <div className="relative">
            <input 
                type="email" 
                name="email" 
                defaultValue={utente.email}
                className={inputClass}
            />
            <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
        </div>
        <p className="text-xs text-slate-400 mt-2">Questa mail viene utilizzata per il login.</p>
      </div>

      <button 
        type="submit" 
        disabled={isPending}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Salva Modifiche</>}
      </button>

    </form>
  )
}