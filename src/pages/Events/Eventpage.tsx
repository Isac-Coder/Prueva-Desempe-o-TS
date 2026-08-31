import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import { useFetch } from '../../hooks/Usefetch';
import type { Category } from '../../types/Category';
import type { Event } from '../../types/Event';

const categoryStyles: Record<string, string> = {
  music: 'from-orange-500/25 to-amber-300/10 text-orange-200',
  sport: 'from-emerald-500/25 to-lime-300/10 text-emerald-200',
  art: 'from-sky-500/25 to-cyan-300/10 text-sky-200',
  default: 'from-violet-500/25 to-fuchsia-300/10 text-violet-200',
};

export function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const categoryId = searchParams.get('categoryId') ?? '';

  const { data: events, loading, error } = useFetch<Event[]>('/events');
  const { data: categories } = useFetch<Category[]>('/categories');
  const { user } = useAuth();

  function updateParam(key: string, value: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    });
  }

  const filteredEvents = events?.filter((event) => {
    const matchesSearch = event.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !categoryId || event.categoryId === categoryId;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="event-chip">Cartelera local</span>
          <h1 className="mt-4 text-3xl font-black text-white md:text-5xl">Eventos y actividades</h1>
          <p className="mt-2 text-sm text-slate-400 md:text-base">Explora las mejores propuestas culturales, deportivas y recreativas de tu ciudad</p>
        </div>

        {user?.role === 'admin' && (
          <Link
            to="/Events/new"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/20 hover:brightness-110"
          >
            + Crear evento
          </Link>
        )}
      </div>

      <div className="mb-8 grid gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-4 shadow-[0_25px_60px_rgba(15,23,42,0.25)] sm:grid-cols-[1.4fr_0.6fr]">
        <input
          type="search"
          placeholder="Buscar conciertos, talleres, partidos..."
          value={search}
          onChange={(e) => updateParam('search', e.target.value)}
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
        />

        <select
          value={categoryId}
          onChange={(e) => updateParam('categoryId', e.target.value)}
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white focus:border-orange-400 focus:outline-none"
        >
          <option value="">Todas las categorías</option>
          {categories?.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="text-slate-400">Cargando cartelera...</p>}
      {error && <p role="alert" className="text-rose-400">{error}</p>}

      {!loading && !error && filteredEvents?.length === 0 && (
        <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-12 text-center">
          <p className="text-slate-400">No hay actividades que coincidan con tu búsqueda.</p>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredEvents?.map((event) => {
          const palette = categoryStyles[event.categoryId] ?? categoryStyles.default;

          return (
            <article
              key={event.id}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/70 shadow-[0_20px_60px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:shadow-[0_20px_60px_rgba(251,146,60,0.12)]"
            >
              <div className={`h-40 bg-gradient-to-br ${palette} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-slate-950/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                    Evento
                  </span>
                  <span className="rounded-full bg-slate-950/40 px-2 py-1 text-[10px] font-semibold text-white">
                    {event.date ? new Date(event.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) : 'Próximamente'}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-slate-400">{event.location}</span>
                  <span className="text-xs font-semibold text-orange-300">{event.price === 0 ? 'Gratis' : `$${event.price}`}</span>
                </div>

                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-orange-300">
                  <Link to={`/Events/${event.id}`}>{event.name}</Link>
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                  {event.description || 'Descubre una experiencia única y comparte momentos con tu comunidad.'}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-sm text-slate-400">{event.capacity} plazas</span>
                  <Link
                    to={`/Events/${event.id}`}
                    className="text-sm font-semibold text-orange-300 hover:text-orange-200"
                  >
                    Ver detalles →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}