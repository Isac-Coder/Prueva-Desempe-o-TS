import { useNavigate, useParams, Link } from 'react-router-dom';
import { useMutation } from '../hooks/Usemulation';
import { useFetch } from '../hooks/Usefetch';
import { useAuth } from '../Context/AuthContext'; 
import { FavoriteButton } from './FavoriteButton'; 
import type { Event } from '../types/Event'; 


export function EventDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth();
    const navigate = useNavigate();
    
    const { data: event, loading, error } = useFetch<Event>(id ? `/events/${id}` : null);
    const {
        mutate: deleteevent,
        loading: deleting,
        error: deleteError,
    } = useMutation<void>('DELETE', `/events/${id}`);
    
    if (loading) return <p>Cargando evento...</p>;
    if (error) return <p role="alert">{error}</p>;
    if (!event) return null;
    
    async function handleDelete() {
        const confirmed = window.confirm('¿Eliminar este evento? No se puede deshacer.');
        if (!confirmed) return;
    
        await deleteevent();
        navigate('/events');
    }
    
    return (
        <div>
        <h1>{event.name}</h1>
        {event.description && <p>{event.description}</p>}
        <p>Precio: ${event.price}</p>
    
        <div>
            {event.images.map((image) => (
            <img
                key={image.id}
                src={image.url}
                alt={event.name}
                style={{ maxWidth: 150, marginRight: 8 }}
                // Una URL rota no debe romper el layout: si falla, ocultamos esa imagen puntual.
                onError={(e) => {
                e.currentTarget.style.display = 'none';
                }}
            />
            ))}
        </div>
    
        {user && (
            <div>
            <FavoriteButton EventId={event.id} />
            <Link to={`/events/${event.id}/edit`}>Editar</Link>
            {deleteError && <p role="alert">{deleteError}</p>}
            <button onClick={handleDelete} disabled={deleting}>
                {deleting ? 'Eliminando...' : 'Eliminar'}
            </button>
            </div>
        )}
        </div>
    );
}