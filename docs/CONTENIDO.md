# Edición del contenido

Todo el texto literario vive en `src/data`:

| Archivo | Contenido |
| --- | --- |
| `library/thingsNeverSaid.ts` | Colección I: 9 textos |
| `library/poemsForAStar.ts` | Colección II: 11 poemas |
| `library/heartLetters.ts` | Colección III: 7 cartas |
| `library/smallUniverses.ts` | Colección IV: 18 pensamientos |
| `garden.ts` | 24 frases del jardín |
| `observatory.ts` | 34 pensamientos del observatorio |
| `nightBook.ts` | 4 capítulos con 5 textos cada uno |
| `constellation.ts` | Estrellas, mensajes y trazos de la constelación |
| `finalMessage.ts` | Mensajes de la habitación secreta |

## Formato de una pieza

```ts
{
  id: "identificador-unico",
  title: "Título",
  form: "verse" | "prose" | "letter" | "fragment",
  blocks: ["Primer párrafo o estrofa", "Segundo bloque"],
  greeting: "Solo cartas",
  farewell: "Solo cartas",
}
```

En los bloques de tipo `verse`, cada salto de línea (`\n`) es un verso. Los identificadores deben ser únicos dentro de su colección.
