import { useFetch } from '../hooks/Usefetch';
import { useMutation } from '../hooks/Usemulation';
import type { Event } from '../types/Event'; 

interface FavoriteButtonProps {
    EventId: string;
}
    
    export function FavoriteButton({ EventId }: FavoriteButtonProps) {
    const { data: favorites, refetch } = useFetch<Event[]>('/favorites');
    
    const { mutate: addFavorite, loading: adding, error: addError } = useMutation<Event>(
        'POST',
        `/favorites/${EventId}`,
    );
    const { mutate: removeFavorite, loading: removing, error: removeError } = useMutation<void>(
        'DELETE',
        `/favorites/${EventId}`,
    );
    
    const isFavorite = favorites?.some((event) => event.id === EventId) ?? false;
    const loading = adding || removing;
    const error = addError ?? removeError;
    
    async function toggle() {
        if (isFavorite) {
        await removeFavorite();
        } else {
        await addFavorite();
        }
        refetch(); // vuelve a pedir /favorites para reflejar el nuevo estado
    }
    
    return (
        <div>
        {error && <p role="alert">{error}</p>}
        <button onClick={toggle} disabled={loading}>
            {isFavorite ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
        </button>
        </div>
    );
}
