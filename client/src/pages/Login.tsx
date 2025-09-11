import { FormEvent, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Captcha from "../components/Captcha";
import SocialAuth from "../components/SocialAuth";


export default function Login() {
const { login } = useAuth();
const nav = useNavigate();
const loc = useLocation() as any;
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
await login(email, pwd, captcha);
const to = loc?.state?.from?.pathname || "/";
nav(to, { replace: true });
} catch (err: any) {
setError(err.message || "Impossible de se connecter");
} finally {
setLoading(false);
}
}


return (
<div className="container-app py-8 px-4">
<form onSubmit={onSubmit} className="card max-w-md mx-auto">
<h1 className="text-lg sm:text-xl font-bold text-center">Connexion</h1>
{error && <p className="mt-2 text-red-600 text-sm text-center">{error}</p>}
<label className="label mt-4 text-sm sm:text-base">Email</label>
<input className="input w-full" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
<label className="label mt-4 text-sm sm:text-base">Mot de passe</label>
<input className="input w-full" type="password" value={pwd} onChange={e=>setPwd(e.target.value)} required />

<Captcha value={captcha} onChange={setCaptcha} error={error} />

<button className="btn btn-primary mt-6 w-full" disabled={loading || !captcha}>{loading? 'Connexion…' : 'Se connecter'}</button>

<SocialAuth mode="login" />

<p className="text-sm text-gray-600 mt-3">Pas de compte ? <Link to="/register" className="underline">Créer un compte</Link></p>
<p className="text-xs text-gray-500 mt-2">Astuce: utilisez un email se terminant par <b>@admin.com</b> pour tester l'accès admin.</p>
</form>
</div>
);
}