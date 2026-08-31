import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '../hooks/Usemulation';
import { useFetch } from '../hooks/Usefetch';
import type { Event } from '../types/Event';

export function FavoriteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: event, loading, error } = useFetch<Event>(id ? `/events/${id}` : null);
  const { mutate: removeFavorite, loading: removing, error: removeError } = useMutation<void>(
    'DELETE',
    `/favorites/${id}`,
  );

  if (loading) return <p className="text-slate-400">Cargando favorito...</p>;
  if (error) return <p role="alert" className="text-rose-400">{error}</p>;
  if (!event) return null;

  async function handleRemove() {
    await removeFavorite();
    navigate('/favorites');
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <article className="soft-panel p-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">{event.name}</h1>
          <span className="text-sm font-semibold text-orange-300">{event.price === 0 ? 'Gratis' : `$${event.price}`}</span>
        </div>

        <p className="text-sm text-slate-300">{event.description || 'Descripción no disponible'}</p>

        <div className="mt-6 flex items-center gap-3">
          <Link to={`/events/${event.id}`} className="rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
            Ver evento
          </Link>

          <button
            onClick={handleRemove}
            disabled={removing}
            className="rounded-full bg-rose-600/10 px-4 py-2 text-sm font-semibold text-rose-300 hover:bg-rose-600/20 disabled:opacity-60"
          >
            {removing ? 'Quitando...' : 'Quitar de favoritos'}
          </button>
        </div>
        {removeError && <p className="mt-4 text-rose-400">{removeError}</p>}
      </article>
    </div>
  );
}
