package com.example.demo.controller;

import com.example.demo.dto.PokemonDTO;
import com.example.demo.service.PokemonService;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pokemon")
@CrossOrigin(origins = "http://localhost:5173")
public class PokemonController {

    private final PokemonService pokemonService;

    public PokemonController(PokemonService pokemonService) {
        this.pokemonService = pokemonService;
    }

    @GetMapping("/{nombre}")
    public ResponseEntity<Object> getPokemon(@PathVariable String nombre) {
        PokemonDTO pokemon = pokemonService.getPokemon(nombre);

        if (pokemon == null) {
            return ResponseEntity.status(404).body("Pokémon no encontrado: " + nombre);
        }

        return ResponseEntity.ok(pokemon);
    }
    @GetMapping("/comparar")
    public ResponseEntity<Object> comparar(
        @RequestParam String p1,
        @RequestParam String p2
    ) {
        Map<String, Object> resultado = pokemonService.comparar(p1, p2);

        if (resultado == null) {
            return ResponseEntity.status(404).body("Uno o ambos pokémon no encontrados");
        }

        return ResponseEntity.ok(resultado);
    }
}