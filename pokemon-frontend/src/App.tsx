import { useState } from "react"
import { fetchPokemon } from "./api/pokemon"
import type { PokemonDTO } from "./api/pokemon"
import PokemonList from "./components/PokemonList"
import PokemonComparar from "./components/PokemonComparar"

type Status = "idle" | "loading" | "success" | "error"

const TYPE_COLORS: Record<string, string> = {
  fire: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
  water: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
  grass: "bg-green-500/20 text-green-300 border border-green-500/30",
  electric: "bg-yellow-400/20 text-yellow-300 border border-yellow-400/30",
  psychic: "bg-pink-500/20 text-pink-300 border border-pink-500/30",
  ice: "bg-cyan-400/20 text-cyan-300 border border-cyan-400/30",
  dragon: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
  dark: "bg-gray-700/40 text-gray-300 border border-gray-600/30",
  fairy: "bg-pink-300/20 text-pink-200 border border-pink-300/30",
  normal: "bg-gray-500/20 text-gray-300 border border-gray-500/30",
  poison: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
  ground: "bg-amber-600/20 text-amber-300 border border-amber-600/30",
  rock: "bg-stone-500/20 text-stone-300 border border-stone-500/30",
  bug: "bg-lime-500/20 text-lime-300 border border-lime-500/30",
  ghost: "bg-violet-600/20 text-violet-300 border border-violet-600/30",
  steel: "bg-slate-400/20 text-slate-300 border border-slate-400/30",
  fighting: "bg-red-600/20 text-red-300 border border-red-600/30",
  flying: "bg-sky-400/20 text-sky-300 border border-sky-400/30",
}

export function TypeBadge({ type }: { type: string }) {
  const cls = TYPE_COLORS[type] ?? "bg-gray-500/20 text-gray-300 border border-gray-500/30"
  return (
    <span className={`text-xs px-3 py-1 rounded-full capitalize ${cls}`}>
      {type}
    </span>
  )
}

export default function App() {
  const [query, setQuery] = useState("")
  const [pokemon, setPokemon] = useState<PokemonDTO | null>(null)
  const [status, setStatus] = useState<Status>("idle")

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    setStatus("loading")
    setPokemon(null)
    try {
      const data = await fetchPokemon(query.toLowerCase().trim())
      setPokemon(data)
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 font-sans">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-100 tracking-widest">POKÉDEX</h1>
        <p className="text-slate-400 text-sm mt-1">Explorá el mundo Pokémon</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Nombre del pokémon..."
          className="flex-1 bg-[#16213e] border border-[#0f3460] text-slate-200 placeholder-slate-500 rounded-lg px-4 py-2.5 outline-none focus:border-red-500 transition-colors"
        />
        <button
          type="submit"
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Buscar
        </button>
      </form>

      {status === "loading" && (
        <p className="text-slate-400 text-center py-4">Buscando...</p>
      )}
      {status === "error" && (
        <p className="text-red-400 text-center py-4">Pokémon no encontrado.</p>
      )}

      {status === "success" && pokemon && (
        <div className="bg-[#16213e] border border-[#0f3460] rounded-xl p-5 flex gap-5 items-center mb-8">
          <div className="bg-[#0f3460] rounded-xl p-3 shrink-0">
            <img src={pokemon.imagen} alt={pokemon.nombre} className="w-24 h-24" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-100 capitalize mb-2">{pokemon.nombre}</h2>
            <div className="flex gap-2 mb-3">
              {pokemon.tipos.map(t => <TypeBadge key={t} type={t} />)}
            </div>
            <div className="flex gap-4 text-sm text-slate-400">
              <span>Altura <strong className="text-slate-200">{pokemon.altura}</strong></span>
              <span>Peso <strong className="text-slate-200">{pokemon.peso}</strong></span>
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-[#0f3460] pt-8 mb-8">
        <PokemonList />
      </div>

      <div className="border-t border-[#0f3460] pt-8">
        <PokemonComparar />
      </div>
    </div>
  )
}