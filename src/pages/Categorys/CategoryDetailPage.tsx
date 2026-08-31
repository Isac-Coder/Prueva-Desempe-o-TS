import { Link, useParams } from 'react-router-dom';

import { useAuth } from '../../Context/AuthContext';
import { useFetch } from '../../hooks/Usefetch';

import type { Category } from '../../types/Category';
import type { Event } from '../../types/Event';

export function CategoryDetailPage() {
    const { id } = useParams<{ id: string }>();

    const { user } = useAuth();

    const {
        data: category,
        loading: loadingCategory,
        error: categoryError,
    } = useFetch<Category>(
        id ? `/categories/${id}` : null
    );

    const {
        data: events,
        loading: loadingEvents,
        error: eventsError,
    } = useFetch<Event[]>('/events');

    const categoryEvents = events?.filter(
        (event) => event.categoryId === id
    );

    if (loadingCategory) {
        return <p>Cargando categoría...</p>;
    }

    if (categoryError) {
        return <p role="alert">{categoryError}</p>;
    }

    if (!category) {
        return null;
    }

    return (
        <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="mb-8 grid gap-6 sm:grid-cols-[1fr_auto] items-start">
                <div>
                    <h1 className="text-3xl font-black text-white">{category.name}</h1>
                    {category.description && (
                        <p className="mt-2 text-sm text-slate-400">{category.description}</p>
                    )}
                </div>

                {user?.role === 'admin' && (
                    <Link
                        to={`/categories/${category.id}/events/new`}
                        className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-orange-500/20"
                    >
                        Agregar evento
                    </Link>
                )}
            </div>

            <div>
                <h2 className="text-xl font-bold text-white mb-4">Eventos</h2>

                {loadingEvents && <p className="text-slate-400">Cargando eventos...</p>}
                {eventsError && <p role="alert" className="text-rose-400">{eventsError}</p>}

                {!loadingEvents && !eventsError && categoryEvents?.length === 0 && (
                    <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 text-center">
                        <p className="text-slate-400">Esta categoría todavía no tiene eventos.</p>
                    </div>
                )}

                <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {categoryEvents?.map((event) => (
                        <article key={event.id} className="soft-panel flex flex-col justify-between p-4">
                            <div>
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-xs uppercase tracking-[0.18em] text-slate-400">{event.location}</span>
                                    <span className="text-xs font-semibold text-orange-300">{event.price === 0 ? 'Gratis' : `$${event.price}`}</span>
                                </div>

                                <h3 className="text-lg font-bold text-white">
                                    <Link to={`/events/${event.id}`}>{event.name}</Link>
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-400 line-clamp-3">{event.description || 'Descripción no disponible'}</p>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <span className="text-sm text-slate-400">{event.capacity} plazas</span>
                                <Link to={`/events/${event.id}`} className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-3 py-1 text-sm font-semibold text-slate-950">
                                    Ver
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}

