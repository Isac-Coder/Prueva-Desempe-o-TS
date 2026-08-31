import { Link } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import type { Category } from '../../types/Category'; 
import { useFetch } from '../../hooks/Usefetch';

export function CategoriesPage() {
    const { data: categories, loading, error } = useFetch<Category[]>('/categories');
    const { user } = useAuth();
    
    if (loading) return <p>Cargando categorías...</p>;
    if (error) return <p role="alert">{error}</p>;
    if (!categories || categories.length === 0) return (
        <div className="min-h-[60vh] flex items-center justify-center px-6">
            <div className="soft-panel max-w-xl text-center p-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7a4 4 0 014-4h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" />
                </svg>

                <h2 className="mt-4 text-xl font-bold text-white">Todavía no hay categorías.</h2>
                <p className="mt-2 text-sm text-slate-400">Crea una categoría para clasificar tus eventos.</p>

                <div className="mt-6 flex justify-center gap-3">
                    <Link to="/categories/new" className="inline-block rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 font-semibold text-slate-950">Crear categoría</Link>
                    <Link to="/events" className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white/90">Explorar eventos</Link>
                </div>
            </div>
        </div>
    );
    
    return (
        <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-white">Categorías</h1>
                    <p className="mt-1 text-sm text-slate-400">Explora eventos por temática</p>
                </div>
                {user?.role === 'admin' && (
                <Link to="/categories/new" className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-orange-500/20">
                    + Nueva categoría
                </Link>
                )}
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {categories.map((category) => (
                    <Link
                        key={category.id}
                        to={`/categories/${category.id}`}
                        className="soft-panel flex items-center gap-4 p-6 hover:scale-[1.02] transition-transform"
                    >
                        <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-300/10 flex items-center justify-center text-xl">
                            {category.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <div className="text-lg font-bold text-white">{category.name}</div>
                            <div className="text-sm text-slate-400">{category.description || 'Eventos relacionados'}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}