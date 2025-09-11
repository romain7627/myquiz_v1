import type { Quiz } from "../types";


export const defaultQuizzes: Quiz[] = [
{
id: "html-basics",
title: "HTML Basics",
description: "Testez vos bases en HTML",
questions: [
{
id: "q1",
text: "Quel tag crée un lien ?",
options: [
{ id: "a", text: "<p>", isCorrect: false },
{ id: "b", text: "<a>", isCorrect: true },
{ id: "c", text: "<link>", isCorrect: false },
],
},
{
id: "q2",
text: "Quel attribut ouvre le lien dans un nouvel onglet ?",
options: [
{ id: "a", text: "rel=\"noopener\"", isCorrect: false },
{ id: "b", text: "target=\"_blank\"", isCorrect: true },
{ id: "c", text: "open=\"new\"", isCorrect: false },
],
},
],
},
{
id: "ts-intro",
title: "TypeScript Intro",
description: "Types, interfaces et basiques",
questions: [
{
id: "q1",
text: "Quel type représente l'absence de valeur ?",
options: [
{ id: "a", text: "any", isCorrect: false },
{ id: "b", text: "void", isCorrect: true },
{ id: "c", text: "never", isCorrect: false },
],
},
{
id: "q2",
text: "Quelle extension de fichier pour TSX ?",
options: [
{ id: "a", text: ".jsx", isCorrect: false },
{ id: "b", text: ".tsx", isCorrect: true },
{ id: "c", text: ".tsm", isCorrect: false },
],
},
],
},
];