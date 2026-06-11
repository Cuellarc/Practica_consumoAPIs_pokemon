import { useState } from "react"
import axios from "axios"
import type { PokemonDTO } from "../api/pokemon"

interface ComparacionResult {
  pokemon1: PokemonDTO
  pokemon2: PokemonDTO
  mayorPeso: string
  mayorAltura: string
}

type Status = "idle" | "loading" | "success" | "error"

export default function PokemonComparar() {
  const [p1, setP1] = useState("")
  const [p2, setP2] = useState("")
  const [resultado, setResultado] = useState<ComparacionResult | null>(null)
  const [status, setStatus] = useState<Status>("idle")

  async function handleComparar(e: React.FormEvent) {
    e.preventDefault()
    if (!p1.trim() || !p2.trim()) return
    setStatus("loading")
    setResultado(null)
    try {
      const { data } = await axios.get<ComparacionResult>(
        `http://localhost:8080/api/pokemon/comparar?p1=${p1.trim()}&p2=${p2.trim()}`
      )
      setResultado(data)
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-100 mb-4">Comparar Pokémon</h2>

      <form onSubmit={handleComparar} className="flex gap-2 mb-6">
        <input
          value={p1}
          onChange={e => setP1(e.target.value)}
          placeholder="pikachu"
          className="flex-1 bg-[#16213e] border border-[#0f3460] text-slate-200 placeholder-slate-500 rounded-lg px-4 py-2.5 outline-none focus:border-red-500 transition-colors"
        />
        <span className="text-slate-400 self-center font-bold">vs</span>
        <input
          value={p2}
          onChange={e => setP2(e.target.value)}
          placeholder="charmander"
          className="flex-1 bg-[#16213e] border border-[#0f3460] text-slate-200 placeholder-slate-500 rounded-lg px-4 py-2.5 outline-none focus:border-red-500 transition-colors"
        />
        <button
          type="submit"
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors"
        >
          Comparar
        </button>
      </form>

      {status === "loading" && <p className="text-slate-400 text-center py-4">Comparando...</p>}
      {status === "error" && <p className="text-red-400 text-center py-4">Uno o ambos pokémon no encontrados.</p>}

      {status === "success" && resultado && (
        <div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {[resultado.pokemon1, resultado.pokemon2].map(p => (
              <div key={p.nombre} className="bg-[#16213e] border border-[#0f3460] rounded-xl p-4 text-center">
                <div className="bg-[#0f3460] rounded-xl p-2 inline-block mb-2">
                  <img src={p.imagen} alt={p.nombre} className="w-20 h-20" />
                </div>
                <h3 className="text-slate-100 font-bold capitalize mb-1">{p.nombre}</h3>
                <div className="flex justify-center gap-2 mb-2">
                  {p.tipos.map(t => (
                    <span key={t} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full capitalize">{t}</span>
                  ))}
                </div>
                <p className="text-slate-400 text-sm">Peso: <strong className="text-slate-200">{p.peso}</strong></p>
                <p className="text-slate-400 text-sm">Altura: <strong className="text-slate-200">{p.altura}</strong></p>
              </div>
            ))}
          </div>

          <div className="bg-[#16213e] border border-[#0f3460] rounded-xl p-4 space-y-2">
            <p className="text-slate-300 text-sm">
              ⚖️ Mayor peso: <strong className="text-yellow-300 capitalize">{resultado.mayorPeso}</strong>
            </p>
            <p className="text-slate-300 text-sm">
              📏 Mayor altura: <strong className="text-yellow-300 capitalize">{resultado.mayorAltura}</strong>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}