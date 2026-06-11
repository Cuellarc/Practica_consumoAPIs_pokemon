package com.example.demo.dto;

import java.util.List;

public class PokemonDTO {
    private String nombre;
    private int altura;
    private int peso;
    private List<String> tipos;
    private String imagen;

    public PokemonDTO(String nombre, int altura, int peso, List<String> tipos, String imagen) {
        this.nombre = nombre;
        this.altura = altura;
        this.peso = peso;
        this.tipos = tipos;
        this.imagen = imagen;
    }

    public String getNombre() { return nombre; }
    public int getAltura() { return altura; }
    public int getPeso() { return peso; }
    public List<String> getTipos() { return tipos; }
    public String getImagen() { return imagen; }
}