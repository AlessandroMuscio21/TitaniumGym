'use client'
import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { salvaScheda, getEsercizi, getSchedaById } from '@/actions/schede' 
import { 
  Dumbbell, 
  Save, 
  Search, 
  Plus, 
  Trash2, 
  ArrowLeft, 
  Clock, 
  RotateCcw, 
  Layers 
} from 'lucide-react'

export default function EditorSchedaWrapper() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Caricamento editor...</div>}>
      <EditorScheda />
    </Suspense>
  )
}

function EditorScheda() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const schedaId = searchParams.get('id')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  
  const [nomeScheda, setNomeScheda] = useState("")
  const [note, setNote] = useState("")
  const [eserciziSelezionati, setEserciziSelezionati] = useState([])
  const [catalogoEsercizi, setCatalogoEsercizi] = useState([])
  const [filtro, setFiltro] = useState("")

  useEffect(() => {
    async function init() {
      const eserciziDB = await getEsercizi()
      setCatalogoEsercizi(eserciziDB)

      if (schedaId) {
        const schedaEsistente = await getSchedaById(schedaId)
        if (schedaEsistente) {
          setNomeScheda(schedaEsistente.nome_scheda)
          setNote(schedaEsistente.note_generali || "")
          setEserciziSelezionati(schedaEsistente.esercizi.map(e => ({
            id: e.esercizio.id,
            nome: e.esercizio.nome,
            gruppo: e.esercizio.gruppo.nome,
            serie: e.numero_serie,
            rips: e.numero_ripetizioni,
            recupero: e.recupero_secondi,
            tempId: Math.random() 
          })))
        }
      }
      setLoading(false)
    }
    init()
  }, [schedaId])

  function aggiungiEsercizio(esercizio) {
    setEserciziSelezionati([
      ...eserciziSelezionati,
      {
        id: esercizio.id,
        nome: esercizio.nome,
        gruppo: esercizio.gruppo.nome,
        serie: 3, 
        rips: 10, 
        recupero: 60, 
        tempId: Math.random()
      }
    ])
  }

  function rimuoviEsercizio(tempId) {
    setEserciziSelezionati(prev => prev.filter(e => e.tempId !== tempId))
  }

  function aggiornaValore(tempId, campo, valore) {
    setEserciziSelezionati(prev => prev.map(e => 
      e.tempId === tempId ? { ...e, [campo]: parseInt(valore) || 0 } : e
    ))
  }

  async function handleSave() {
    if (!nomeScheda) return alert("Inserisci un nome per la scheda!")
    if (eserciziSelezionati.length === 0) return alert("Aggiungi almeno un esercizio!")

    setSaving(true)
    const result = await salvaScheda({
      id: schedaId, 
      nome: nomeScheda,
      note: note,
      esercizi: eserciziSelezionati
    })

    setSaving(false)
    if (result.success) {
      router.push('/schede') 
      router.refresh() 
    } else {
      alert("Errore: " + result.error)
    }
  }

  const catalogoFiltrato = catalogoEsercizi.filter(e => 
    e.nome.toLowerCase().includes(filtro.toLowerCase()) || 
    e.gruppo.nome.toLowerCase().includes(filtro.toLowerCase())
  )

  if (loading) return <div className="min-h-screen flex items-center justify-center">Caricamento...</div>

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      
      <div className="w-full md:w-2/3 p-6 overflow-y-auto h-screen pb-20">
        
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => router.back()} className="p-2 hover:bg-slate-200 rounded-full transition">
            <ArrowLeft className="w-6 h-6 text-slate-500" />
          </button>
          <h1 className="text-2xl font-bold text-slate-800">
            {schedaId ? 'Modifica Scheda' : 'Nuova Scheda'}
          </h1>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-6 space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Nome Scheda</label>
            <input 
              type="text" 
              value={nomeScheda}
              onChange={(e) => setNomeScheda(e.target.value)}
              placeholder="Es. Gambe e Spalle - Massa"
              // AGGIUNTO text-black PER VISIBILITA'
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition font-medium text-black placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Note (Opzionale)</label>
            <textarea 
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Es. Riscaldamento 10 min cyclette..."
              // AGGIUNTO text-black PER VISIBILITA'
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition h-20 resize-none text-sm text-black placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-700 flex items-center gap-2">
            <Dumbbell className="w-5 h-5" /> Esercizi ({eserciziSelezionati.length})
          </h2>

          {eserciziSelezionati.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 text-slate-400">
              <p>La scheda è vuota.</p>
              <p className="text-sm">Seleziona gli esercizi dal menu a destra →</p>
            </div>
          ) : (
            eserciziSelezionati.map((es, index) => (
              <div key={es.tempId} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center gap-4 group">
                
                <div className="flex items-center gap-3 flex-1 w-full">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{es.nome}</p>
                    <p className="text-xs text-slate-500 uppercase">{es.gruppo}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="text-center">
                    <label className="text-[10px] uppercase text-slate-400 font-bold block">Serie</label>
                    <div className="flex items-center gap-1">
                      <Layers className="w-3 h-3 text-slate-400" />
                      <input 
                        type="number" min="1" max="10"
                        value={es.serie}
                        onChange={(e) => aggiornaValore(es.tempId, 'serie', e.target.value)}
                        className="w-10 text-center bg-transparent font-bold text-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="w-px h-8 bg-slate-200"></div>
                  <div className="text-center">
                    <label className="text-[10px] uppercase text-slate-400 font-bold block">Rips</label>
                    <div className="flex items-center gap-1">
                      <RotateCcw className="w-3 h-3 text-slate-400" />
                      <input 
                        type="number" 
                        value={es.rips}
                        onChange={(e) => aggiornaValore(es.tempId, 'rips', e.target.value)}
                        className="w-12 text-center bg-transparent font-bold text-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="w-px h-8 bg-slate-200"></div>
                  <div className="text-center">
                    <label className="text-[10px] uppercase text-slate-400 font-bold block">Rec(s)</label>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <input 
                        type="number" step="10"
                        value={es.recupero}
                        onChange={(e) => aggiornaValore(es.tempId, 'recupero', e.target.value)}
                        className="w-12 text-center bg-transparent font-bold text-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => rimuoviEsercizio(es.tempId)}
                  className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="fixed bottom-6 right-6 md:hidden">
            <button 
                onClick={handleSave}
                disabled={saving}
                className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
                {saving ? '...' : <Save className="w-6 h-6" />}
            </button>
        </div>

      </div>

      <div className="w-full md:w-1/3 bg-white border-l border-slate-200 p-6 h-screen overflow-y-auto hidden md:block">
        <div className="sticky top-0 bg-white pb-4 z-10">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800">Aggiungi Esercizi</h3>
                <button 
                    onClick={handleSave}
                    disabled={saving}
                    className={`px-6 py-2 rounded-xl font-bold text-sm transition flex items-center gap-2 ${saving ? 'bg-slate-200 text-slate-500' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'}`}
                >
                    {saving ? 'Salvataggio...' : <><Save className="w-4 h-4" /> SALVA SCHEDA</>}
                </button>
            </div>
            
            <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Cerca esercizio..." 
                    value={filtro}
                    onChange={(e) => setFiltro(e.target.value)}
                    // AGGIUNTO text-black PER VISIBILITA'
                    className="w-full pl-10 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition text-black placeholder:text-slate-400"
                />
            </div>
        </div>

        <div className="space-y-3 mt-2">
            {catalogoFiltrato.map(es => (
                <button 
                    key={es.id}
                    onClick={() => aggiungiEsercizio(es)}
                    className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-blue-500 hover:bg-blue-50 group transition flex items-center justify-between"
                >
                    <div>
                        <p className="font-bold text-slate-700 text-sm group-hover:text-blue-700">{es.nome}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-semibold">{es.gruppo.nome}</p>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                        <Plus className="w-4 h-4" />
                    </div>
                </button>
            ))}
        </div>
      </div>

    </div>
  )
}