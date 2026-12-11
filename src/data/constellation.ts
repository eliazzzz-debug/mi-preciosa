import type { ConstellationStar } from "@/types/content";

export const CONSTELLATION_VIEWBOX = { width: 400, height: 440 } as const;

export const constellationFinalMessage =
  "Incluso entre millones de estrellas, algunas tienen una manera especial de hacernos sonreír.";

export const constellationCredit =
  "Constelación inspirada en Chiikawa, personaje creado por Nagano. Homenaje de aficionado, sin fines comerciales.";

export const chiikawaStars: readonly ConstellationStar[] = [
  { id: "ear-l-in", x: 160, y: 93 },
  {
    id: "ear-l",
    x: 144,
    y: 70,
    title: "Oreja izquierda",
    message: "Escucha con atención: alguien, en algún sitio, está contento de que existas.",
  },
  { id: "ear-l-top", x: 122, y: 80 },
  { id: "ear-l-out", x: 112, y: 116 },
  { id: "side-l1", x: 79, y: 165 },
  { id: "side-l2", x: 62, y: 217 },
  { id: "side-l3", x: 62, y: 273 },
  { id: "side-l4", x: 79, y: 325 },
  { id: "base-l", x: 110, y: 368 },
  {
    id: "foot-l",
    x: 132,
    y: 410,
    title: "Pie izquierdo",
    message: "Los pasos pequeños también llegan lejos, y hacen menos ruido.",
  },
  { id: "base-m1", x: 168, y: 402 },
  { id: "base-m2", x: 232, y: 402 },
  {
    id: "foot-r",
    x: 268,
    y: 410,
    title: "Pie derecho",
    message: "Cada paso pequeño es una manera de decir: sigo en marcha.",
  },
  { id: "base-r", x: 290, y: 368 },
  { id: "side-r4", x: 321, y: 325 },
  { id: "side-r3", x: 338, y: 273 },
  { id: "side-r2", x: 338, y: 217 },
  { id: "side-r1", x: 321, y: 165 },
  { id: "ear-r-out", x: 288, y: 116 },
  { id: "ear-r-top", x: 278, y: 80 },
  {
    id: "ear-r",
    x: 256,
    y: 70,
    title: "Oreja derecha",
    message: "Esta oreja guarda los secretos buenos. Los malos se los lleva el viento.",
  },
  { id: "ear-r-in", x: 240, y: 93 },
  { id: "crown-r", x: 222, y: 86 },
  {
    id: "crown",
    x: 200,
    y: 83,
    title: "Coronilla",
    message: "No es una corona. Es un sitio donde posar la mano y decir: ya pasó, tranquila.",
  },
  { id: "crown-l", x: 178, y: 86 },
  {
    id: "hand-l",
    x: 36,
    y: 245,
    title: "Mano izquierda",
    message: "Para dar la mano en un día difícil no hace falta que sea grande.",
  },
  {
    id: "hand-r",
    x: 364,
    y: 245,
    title: "Mano derecha",
    message: "Lista para saludar, abrazar y repartir pan, en ese orden.",
  },
  {
    id: "eye-l",
    x: 152,
    y: 200,
    title: "Ojo izquierdo",
    message: "Mira con curiosidad hasta lo más pequeño. Así se encuentran las mejores cosas.",
  },
  {
    id: "eye-r",
    x: 248,
    y: 200,
    title: "Ojo derecho",
    message: "Dos puntitos, nada más. Y aun así lo dicen todo.",
  },
  {
    id: "cheek-l",
    x: 110,
    y: 236,
    title: "Mejilla izquierda",
    message: "Aquí vive el rubor de cuando alguien te dice algo bonito sin avisar.",
  },
  {
    id: "cheek-r",
    x: 290,
    y: 236,
    title: "Mejilla derecha",
    message: "Esta estrella se pone rosa cada vez que piensa en una tarde tranquila.",
  },
  { id: "mouth-l", x: 186, y: 230 },
  {
    id: "mouth",
    x: 200,
    y: 243,
    title: "Sonrisa",
    message: "Una sonrisa pequeña también cuenta. Quizá cuente más.",
  },
  { id: "mouth-r", x: 214, y: 230 },
];

/** Contorno del cuerpo en orden de dibujo; la silueta suave se genera a partir de él. */
export const chiikawaOutline: readonly string[] = [
  "ear-l-in", "ear-l", "ear-l-top", "ear-l-out", "side-l1", "side-l2", "side-l3", "side-l4",
  "base-l", "foot-l", "base-m1", "base-m2", "foot-r", "base-r", "side-r4", "side-r3",
  "side-r2", "side-r1", "ear-r-out", "ear-r-top", "ear-r", "ear-r-in", "crown-r", "crown", "crown-l",
];

/** Trazos que se iluminan en orden: contorno, brazos y sonrisa. */
export const chiikawaStrokes: readonly (readonly string[])[] = [
  [...chiikawaOutline, "ear-l-in"],
  ["side-l2", "hand-l", "side-l3"],
  ["side-r2", "hand-r", "side-r3"],
  ["mouth-l", "mouth", "mouth-r"],
];

