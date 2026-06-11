import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:8080/api"
})

export interface PokemonDTO {
  nombre: string
  altura: number
  peso: number
  tipos: string[]
  imagen: string
}

export async function fetchPokemon(nombre: string): Promise<PokemonDTO> {
  const { data } = await api.get<PokemonDTO>(`/pokemon/${nombre}`)
  return data
}