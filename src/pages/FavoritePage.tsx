import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/Usefetch';
import { useMutation } from '../hooks/Usemulation';
import type { Event } from '../types/Event'; 

export function FavoritesPage() {
    const { data: favorites, loading, error, refetch } = useFetch<Event[]>('/favorites');
    
    if (loading) return <p>Cargando favoritos...</p>;
    if (error) return <p role="alert">{error}</p>;
    if (!favorites || favorites.length === 0) return (
        <div className="min-h-[60vh] flex items-center justify-center px-6">
            <div className="soft-panel max-w-xl text-center p-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.682 4.318 12.682a4.5 4.5 0 010-6.364z" />
                </svg>

                <h2 className="mt-4 text-xl font-bold text-white">Todavía no tienes eventos favoritos.</h2>
                <p className="mt-2 text-sm text-slate-400">Guarda los eventos que te interesen y los verás aquí.</p>

                <Link to="/events" className="mt-6 inline-block rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 font-semibold text-slate-950">
                    Explorar eventos
                </Link>
            </div>
        </div>
    );
    
    return (
        <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-black text-white">Mis favoritos</h1>
                <p className="mt-1 text-sm text-slate-400">Eventos guardados para ti</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {favorites.map((event) => (
                    <FavoriteItem key={event.id} event={event} onRemoved={refetch} />
                ))}
            </div>
        </div>
    );
    }
    
    function FavoriteItem({ event, onRemoved }: { event: Event; onRemoved: () => void }) {
    const { mutate, loading, error } = useMutation<void>('DELETE', `/favorites/${event.id}`);
    
    async function handleRemove() {
        await mutate();
        onRemoved();
    }
    
    return (
        <article className="soft-panel flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            <div>
                <h3 className="text-lg font-bold text-white">
                    <Link to={`/favorites/${event.id}`}>{event.name}</Link>
                </h3>
                <p className="mt-2 text-sm text-slate-400">{event.description || 'Evento guardado'}</p>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-orange-300">{event.price === 0 ? 'Gratis' : `$${event.price}`}</span>
                {error && <p role="alert" className="text-rose-400">{error}</p>}
                <div className="flex items-center gap-2">
                    <Link to={`/events/${event.id}`} className="rounded-full bg-white/5 px-3 py-1 text-sm font-semibold text-white hover:bg-white/10">Ver evento</Link>
                    <button onClick={handleRemove} disabled={loading} className="rounded-full bg-rose-600/10 px-3 py-1 text-sm font-semibold text-rose-300 hover:bg-rose-600/20 disabled:opacity-60">
                        {loading ? 'Quitando...' : 'Quitar'}
                    </button>
                </div>
            </div>
        </article>
    );
}