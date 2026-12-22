# Biblioteca de recursos de VowStudio

Esta estructura deja listas las carpetas para incorporar archivos PNG/SVG externos cuando lo necesites:

- `characters/male/` y `characters/female/`: Sprites o capas opcionales por personaje.
- `scenarios/<escena>/`: Capas independientes (beach, restaurant, home, viewpoint, garden, travel, rooftop, picnic).
- `animations/`: Secuencias de fotogramas adicionales.
- `effects/`: Partículas y overlays (luces, corazones, pétalos).

Actualmente los 14 personajes y 9 escenarios se renderizan como vectores 2D planos modulares desde:
- `src/components/editor/WeddingCanvas/FlatVectorCharacter.tsx`
- `src/components/editor/WeddingCanvas/FlatVectorScene.tsx`