import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getResults } from "../lib/api";


export default function Results() {
const { id } = useParams();
const nav = useNavigate();
const state = useLocation().state as any;
const result = state || getResults().find(r => r.id === id);


if (!result) return (
<div className="container-app py-8">
<p className="text-gray-600">Aucun résultat trouvé.</p>
</div>
);


const pct = Math.round((result.score / result.total) * 100);


return (
<div className="container-app py-8 max-w-xl">
<div className="card text-center">
<h1 className="text-2xl font-bold">Résultat</h1>
<p className="mt-2 text-gray-600">{new Date(result.date).toLocaleString()}</p>
<p className="mt-6 text-5xl font-black">{result.score} / {result.total}</p>
<p className="mt-2 text-gray-700">{pct}%</p>
<div className="mt-6 flex justify-center gap-2">
<button className="btn" onClick={() => nav('/quizzes')}>Refaire un quiz</button>
<button className="btn btn-primary" onClick={() => nav('/')}>Accueil</button>
</div>
</div>
</div>
);
}