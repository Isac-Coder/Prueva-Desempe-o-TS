import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '../../hooks/Usemulation';
import { useAuth } from '../../Context/AuthContext'; 
import { useFetch } from '../../hooks/Usefetch'; 
import { FavoriteButton } from '../../components/FavoriteButton';
import type { Event } from '../../types/Event'; 

export function EventDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth();
    const navigate = useNavigate();
    
    const { data: event, loading, error } = useFetch<Event>(id ? `/events/${id}` : null);
    const {
        mutate: deleteEvent,
        loading: deleting,
        error: deleteError,
    } = useMutation<void>('DELETE', `/events/${id}`);
    
    if (loading) return <p className="text-slate-400">Cargando evento...</p>;
    if (error) return <p role="alert" className="text-rose-400">{error}</p>;
    if (!event) return null;
    
    async function handleDelete() {
        const confirmed = window.confirm('¿Eliminar este evento? No se puede deshacer.');
        if (!confirmed) return;

        await deleteEvent();
        navigate('/Events');
    }
    
    return (
        <div className="mx-auto max-w-6xl px-6 py-12">
            <article className="soft-panel grid gap-6 lg:grid-cols-[1fr_1fr] p-6">
                <div>
                    <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
                        {event.images[0] ? (
                            <img src={event.images[0].url} alt={event.name} className="w-full object-cover" style={{ height: 360 }} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        ) : (
                            <div className="flex h-80 items-center justify-center text-slate-500">Sin imagen</div>
                        )}
                    </div>

                    <div className="mt-4 grid grid-cols-4 gap-2">
                        {event.images.slice(0,4).map((img) => (
                            <div key={img.id} className="h-20 w-full overflow-hidden rounded-xl bg-slate-900/40">
                                <img src={img.url} alt={event.name} className="h-full w-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col justify-between">
                    <div>
                        <div className="mb-2 flex items-center justify-between gap-4">
                            <h1 className="text-2xl font-black text-white">{event.name}</h1>
                            <span className="text-sm font-semibold text-orange-300">{event.price === 0 ? 'Gratis' : `$${event.price}`}</span>
                        </div>

                        <div className="mb-4 flex items-center gap-4">
                            <span className="text-sm text-slate-400">{new Date(event.date).toLocaleString('es-ES')}</span>
                            <span className="text-sm text-slate-400">•</span>
                            <span className="text-sm text-slate-400">{event.location}</span>
                            <span className="text-sm text-slate-400">•</span>
                            <span className="text-sm text-slate-400">{event.capacity} plazas</span>
                        </div>

                        <p className="text-sm leading-6 text-slate-300">{event.description}</p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <FavoriteButton EventId={event.id} />
                            <Link to={`/categories/${event.categoryId}`} className="rounded-full bg-white/5 px-3 py-1 text-sm font-semibold text-white hover:bg-white/10">Ver categoría</Link>
                        </div>
                    </div>

                    {user && (
                        <div className="mt-6 flex items-center gap-3">
                            <Link to={`/Events/${event.id}/edit`} className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950">Editar</Link>
                            {deleteError && <p role="alert" className="text-rose-400">{deleteError}</p>}
                            <button onClick={handleDelete} disabled={deleting} className="rounded-full bg-rose-600/10 px-4 py-2 text-sm font-semibold text-rose-300 hover:bg-rose-600/20 disabled:opacity-60">
                                {deleting ? 'Eliminando...' : 'Eliminar'}
                            </button>
                        </div>
                    )}
                </div>
            </article>
        </div>
    );
    }