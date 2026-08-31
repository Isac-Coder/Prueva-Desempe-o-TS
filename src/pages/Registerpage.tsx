import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext'; 
import { errorMessage } from '../service/Errors'; 

export function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);

    try {
        await register({ name, email, password });
            navigate('/');
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setLoading(false);
    }
    }

    return (
        <div className="mx-auto max-w-md px-6 py-12">
            <div className="soft-panel p-8">
                <h1 className="text-2xl font-black text-white">Crear cuenta</h1>

                {error && <p role="alert" className="mt-4 rounded-md bg-rose-900/40 px-3 py-2 text-sm text-rose-300">{error}</p>}

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                    <label className="text-sm text-slate-300">Nombre</label>
                    <input
                        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        minLength={2}
                        required
                    />

                    <label className="text-sm text-slate-300">Email</label>
                    <input
                        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label className="text-sm text-slate-300">Contraseña</label>
                    <input
                        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={6}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 font-semibold text-slate-950 shadow-md shadow-orange-500/20 disabled:opacity-60"
                    >
                        {loading ? 'Creando cuenta...' : 'Registrarme'}
                    </button>
                </form>
            </div>
        </div>
    );
}