import { FormEvent, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Captcha from "../components/Captcha";
import SocialAuth from "../components/SocialAuth";


export default function Register() {
const { register } = useAuth();
const nav = useNavigate();
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [pwd, setPwd] = useState("");
const [captcha, setCaptcha] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");


async function onSubmit(e: FormEvent) {
e.preventDefault();
setError("");
setLoading(true);
try {
await register(name, email, pwd, captcha);
nav("/", { replace: true });
} catch (err: any) {
setError(err.message || "Erreur lors de l'inscription");
} finally {
setLoading(false);
}
}


return (
<div className="container-app py-8">
<form onSubmit={onSubmit} className="card max-w-md mx-auto">
<h1 className="text-xl font-bold">Créer un compte</h1>
{error && <p className="mt-2 text-red-600 text-sm">{error}</p>}
<label className="label mt-4">Nom</label>
<input className="input" value={name} onChange={e=>setName(e.target.value)} required />
<label className="label mt-4">Email</label>
<input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
<label className="label mt-4">Mot de passe</label>
<input className="input" type="password" value={pwd} onChange={e=>setPwd(e.target.value)} required />

<Captcha value={captcha} onChange={setCaptcha} error={error} />

<button className="btn btn-primary mt-6" disabled={loading || !captcha}>{loading? 'Création…' : 'S\'inscrire'}</button>

<SocialAuth mode="register" />

<p className="text-sm text-gray-600 mt-3">Déjà un compte ? <Link to="/login" className="underline">Se connecter</Link></p>
</form>
</div>
);
}