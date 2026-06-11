# Pokédex App | Práctica de Consumo de APIs

Aplicación full stack desarrollada como práctica de consumo de APIs, integrada con una interfaz en React y un backend en Spring Boot.

El proyecto permite buscar pokémon, listar resultados paginados y comparar estadísticas básicas entre dos pokémon usando datos obtenidos desde la [PokéAPI](https://pokeapi.co/).

## Demo del proyecto

<img width="1028" height="631" alt="image" src="https://github.com/user-attachments/assets/d5470ef0-44ba-4454-a18f-4b744a900e74" />

## Características

- Búsqueda de pokémon por nombre
- Visualización de imagen, tipos, altura y peso
- Listado paginado de pokémon
- Selección de un pokémon desde la lista para ver su detalle
- Comparación entre dos pokémon
- Consumo de API externa desde backend y frontend
- Separación por capas: frontend, controller, service y DTO

## Tecnologías utilizadas

### Frontend
- React
- TypeScript
- Vite
- Axios
- Tailwind CSS

### Backend
- Java 17
- Spring Boot
- Maven

### API externa
- PokéAPI

## Estructura del proyecto

```bash
PRACTICA/
├── pokemon-frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── pokemon-backend/
│   ├── src/
│   │   ├── main/java/com/practica/pokemon_backend/
│   │   │   ├── controller/
│   │   │   ├── dto/
│   │   │   ├── service/
│   │   │   └── PokemonBackendApplication.java
│   │   └── main/resources/application.properties
│   └── pom.xml
```

## Cómo funciona

### Frontend
La interfaz permite:
- Buscar un pokémon por nombre
- Ver una lista paginada
- Comparar dos pokémon

### Backend
El backend actúa como intermediario para algunos endpoints:
- Consulta datos de la PokéAPI
- Procesa la respuesta
- Devuelve un DTO más simple al frontend
- Realiza la comparación entre dos pokémon

## Endpoints del backend

### Obtener un pokémon por nombre

```http
GET /api/pokemon/{nombre}
```

Ejemplo:

```http
GET /api/pokemon/pikachu
```

### Comparar dos pokémon

```http
GET /api/pokemon/comparar?p1=pikachu&p2=charizard
```

## Requisitos previos

- Node.js
- npm
- Java 17
- Maven

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Cuellarc/Practica_consumoAPIs_pokemon
cd Practica_consumoAPIs_pokemon
```

### 2. Ejecutar el backend

```bash
cd pokemon-backend
mvn spring-boot:run
```

Disponible en `http://localhost:8080`

### 3. Ejecutar el frontend

```bash
cd pokemon-frontend
npm install
npm run dev
```

Disponible en `http://localhost:5173`

## Flujo de uso

1. Inicia el backend
2. Iniciá el frontend
3. Buscá un pokémon por nombre
4. Explorá la lista paginada
5. Seleccioná un pokémon para ver su detalle
6. Compará dos pokémon desde la sección de comparación

## Aprendizajes del proyecto

- Consumo de APIs REST
- Manejo de estado en React con hooks
- Peticiones HTTP con Axios
- Estructuración de un backend con Spring Boot
- Diseño de DTOs para exponer datos al frontend
- Separación de responsabilidades por capas (Controller / Service / DTO)
- Integración entre frontend y backend
- CORS y por qué existe

## Mejoras futuras

- Manejo de errores más detallado
- Estilos responsivos
- Pruebas unitarias
- Búsqueda por ID además de nombre
- Despliegue de frontend y backend
- Favoritos o historial de búsquedas

## Autor

Juan Esteban
GitHub: https://github.com/cuellarc

## Licencia

Proyecto realizado con fines educativos y de práctica.
