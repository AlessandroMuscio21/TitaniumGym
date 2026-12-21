'use client'

import { useActionState } from "react"
import { salvaEsercizio } from "@/actions/admin"
import { Save, AlertCircle, CheckCircle, Loader2 } from "lucide-react"

const initialState = { error: null, success: null }

export default function AdminEsercizioForm({ esercizio = null, gruppi = [] }) {
  const [state, formAction, isPending] = useActionState(salvaEsercizio, initialState)

  // Stile base per gli input
  const inputStyle = "w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition placeholder:text-slate-500"

  // Stile FORZATO per le opzioni del menu (Sfondo Slate-800 e Testo Bianco)
  const optionStyle = { backgroundColor: '#1e293b', color: '#ffffff' }

  return (
    <form action={formAction} className="space-y-6 text-white">
      
      {/* Input Nascosto ID */}
      {esercizio && <input type="hidden" name="id" value={esercizio.id} />}

      {/* Messaggi */}
      {state?.error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3">
            <AlertCircle className="w-5 h-5" /> {state.error}
        </div>
      )}
      {state?.success && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" /> {state.success}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* NOME */}
        <div>
            <label className="block text-sm font-bold text-slate-400 mb-2">Nome Esercizio</label>
            <input 
                type="text" 
                name="nome" 
                defaultValue={esercizio?.nome || ""}
                placeholder="Es. Panca Piana"
                className={inputStyle}
            />
        </div>

        {/* GRUPPO MUSCOLARE - FIX DEFINITIVO (STYLE INLINE) */}
        <div>
            <label className="block text-sm font-bold text-slate-400 mb-2">Gruppo Muscolare</label>
            <select 
                name="gruppoId" 
                defaultValue={esercizio?.gruppoId || ""}
                className={`${inputStyle} appearance-none cursor-pointer`}
            >
                <option value="" disabled style={optionStyle}>Seleziona Gruppo...</option>
                {gruppi.map(g => (
                    <option key={g.id} value={g.id} style={optionStyle}>
                        {g.nome}
                    </option>
                ))}
            </select>
        </div>

        {/* DIFFICOLTA' - FIX DEFINITIVO (STYLE INLINE) */}
        <div>
            <label className="block text-sm font-bold text-slate-400 mb-2">Difficoltà</label>
            <select 
                name="difficolta" 
                defaultValue={esercizio?.difficolta || "Bassa"}
                className={`${inputStyle} appearance-none cursor-pointer`}
            >
                <option value="Bassa" style={optionStyle}>🟢 Bassa</option>
                <option value="Media" style={optionStyle}>🟡 Media</option>
                <option value="Alta" style={optionStyle}>🔴 Alta</option>
            </select>
        </div>

        {/* LINK VIDEO */}
        <div>
            <label className="block text-sm font-bold text-slate-400 mb-2">Link Video YouTube</label>
            <input 
                type="url" 
                name="link_video" 
                defaultValue={esercizio?.link_video || ""}
                placeholder="https://youtube.com/..."
                className={inputStyle}
            />
        </div>

      </div>

      {/* DESCRIZIONE */}
      <div>
        <label className="block text-sm font-bold text-slate-400 mb-2">Descrizione Tecnica</label>
        <textarea 
            name="descrizione" 
            rows={4}
            defaultValue={esercizio?.descrizione_tecnica || ""}
            placeholder="Descrivi come eseguire l'esercizio..."
            className={`${inputStyle} resize-none`}
        />
      </div>

      {/* BOTTONE SALVA */}
      <button 
        type="submit" 
        disabled={isPending}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold transition shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Salva Esercizio</>}
      </button>

    </form>
  )
}