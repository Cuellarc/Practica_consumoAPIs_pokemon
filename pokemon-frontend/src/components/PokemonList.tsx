import { useState, useEffect } from "react"
import axios from "axios"

interface PokemonEntry { name: string; url: string }
interface ListResponse { count: number; results: PokemonEntry[] }
interface PokemonDetail {
  name: string
  sprites: { front_default: string }
  types: { type: { name: string } }[]
}

const PAGE_SIZE = 18

export default function PokemonList() {
  const [page, setPage] = useState(0)
  const [list, setList] = useState<PokemonEntry[]>([])
  const [total, setTotal] = useState(0)
  const [selected, setSelected] = useState<PokemonDetail | null>(null)
  const [loadingList, setLoadingList] = useState(false)
  const [loadingDetail, setLoadingDetail] = useState(false)

  useEffect(() => {
    setLoadingList(true)
    setSelected(null)
    axios.get<ListResponse>(
      `https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${page * PAGE_SIZE}`
    ).then(({ data }) => {
      setList(data.results)
      setTotal(data.count)
    }).finally(() => setLoadingList(false))
  }, [page])

  async function handleSelect(url: string) {
    setLoadingDetail(true)
    setSelected(null)
    const { data } = await axios.get<PokemonDetail>(url)
    setSelected(data)
    setLoadingDetail(false)
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-100 mb-4">Lista de Pokémon</h2>

      {loadingList ? (
        <p className="text-slate-400 text-center py-4">Cargando lista...</p>
      ) : (
        <div className="grid grid-cols-3 gap-2 mb-4">
          {list.map(p => (
            <button
              key={p.name}
              onClick={() => handleSelect(p.url)}
              className="bg-[#16213e] hover:bg-[#0f3460] border border-[#0f3460] hover:border-red-500/50 text-slate-300 hover:text-slate-100 rounded-lg px-3 py-2.5 text-sm capitalize transition-all"
            >
              {p.name}
            </button>
          ))}
        </div>
      )}

      <div className="flex justify-center items-center gap-3 mb-6">
        <button
          onClick={() => setPage(p => p - 1)}
          disabled={page === 0}
          className="bg-[#16213e] border border-[#0f3460] text-slate-300 px-4 py-2 rounded-lg text-sm disabled:opacity-30 hover:border-red-500/50 transition-all"
        >
          ← Anterior
        </button>
        <span className="text-slate-400 text-sm">Página {page + 1} de {totalPages}</span>
        <button
          onClick={() => setPage(p => p + 1)}
          disabled={page + 1 >= totalPages}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-30 transition-all"
        >
          Siguiente →
        </button>
      </div>

      {loadingDetail && <p className="text-slate-400 text-center py-2">Cargando detalle...</p>}

      {selected && (
        <div className="bg-[#16213e] border border-[#0f3460] rounded-xl p-4 flex gap-4 items-center">
          <div className="bg-[#0f3460] rounded-xl p-2 shrink-0">
            <img src={selected.sprites.front_default} alt={selected.name} className="w-20 h-20" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 capitalize mb-1">{selected.name}</h3>
            <div className="flex gap-2">
              {selected.types.map(t => (
                <span key={t.type.name} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full capitalize">
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}