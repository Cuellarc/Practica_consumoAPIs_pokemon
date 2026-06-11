package com.example.demo.service;

import com.example.demo.dto.PokemonDTO;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class PokemonService {

    private final RestTemplate restTemplate = new RestTemplate();
    private static final String POKEAPI = "https://pokeapi.co/api/v2/pokemon/";

    public PokemonDTO getPokemon(String nombre) {
        try {
            Map response = restTemplate.getForObject(POKEAPI + nombre.toLowerCase(), Map.class);

            String imgUrl = (String) ((Map) ((Map) response.get("sprites"))).get("front_default");
            int altura = (int) response.get("height");
            int peso = (int) response.get("weight");

            List<Map> typesRaw = (List<Map>) response.get("types");
            List<String> tipos = typesRaw.stream()
                    .map(t -> (String) ((Map) t.get("type")).get("name"))
                    .toList();

            return new PokemonDTO(nombre.toLowerCase(), altura, peso, tipos, imgUrl);

        } catch (HttpClientErrorException.NotFound e) {
            return null;
        }
    }
    public Map<String, Object> comparar(String nombre1, String nombre2) {
        PokemonDTO p1 = getPokemon(nombre1);
        PokemonDTO p2 = getPokemon(nombre2);

        if (p1 == null || p2 == null) return null;

        String mayorPeso    = p1.getPeso() >= p2.getPeso() ? p1.getNombre() : p2.getNombre();
        String mayorAltura  = p1.getAltura() >= p2.getAltura() ? p1.getNombre() : p2.getNombre();

        return Map.of(
            "pokemon1", p1,
            "pokemon2", p2,
            "mayorPeso", mayorPeso,
            "mayorAltura", mayorAltura
        );
    }
}