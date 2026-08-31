import { useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '../hooks/Usemulation'; 
import { EventForm } from './EventForm'; 
import type { CreateEventDto, Event } from '../types/Event';

export function EventCreatePage() {
    const { categoryId } = useParams<{ categoryId?: string }>();
    const navigate = useNavigate();
    const { mutate, loading, error } = useMutation<Event, CreateEventDto>('POST', '/Events');
    
    async function handleSubmit(data: CreateEventDto) {
        const created = await mutate(data);
        if (created) navigate(`/Events/${created.id}`);
    }
    
    return (
        <div className="mx-auto max-w-3xl px-6 py-12">
            <div className="soft-panel p-6">
                <h1 className="text-2xl font-black text-white">Crear evento</h1>
                <p className="mt-2 text-sm text-slate-400">Publica una actividad para tu comunidad</p>

                <div className="mt-6">
                    <EventForm
                        fixedCategoryId={categoryId}
                        submitLabel="Crear Evento"
                        loading={loading}
                        error={error}
                        onSubmit={handleSubmit}
                    />
                </div>
            </div>
        </div>
    );
}