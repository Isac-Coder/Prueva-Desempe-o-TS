import { useState } from 'react';
import type { FormEvent } from 'react';

import { useFetch } from '../hooks/Usefetch';

import type { CreateEventDto, Event } from '../types/Event';
import type { Category } from '../types/Category';

interface EventFormProps {
    initialValues?: Event;
    fixedCategoryId?: string;
    submitLabel: string;
    loading: boolean;
    error: string | null;
    onSubmit: (data: CreateEventDto) => void;
    }

    export function EventForm({
    initialValues,
    fixedCategoryId,
    submitLabel,
    loading,
    error,
    onSubmit,
    }: EventFormProps) {
    const [name, setName] = useState(initialValues?.name ?? '');

    const [description, setDescription] = useState(
        initialValues?.description ?? ''
    );

    const [price, setPrice] = useState(
        initialValues ? String(initialValues.price) : ''
    );

    const [capacity, setCapacity] = useState(
        initialValues ? String(initialValues.capacity) : ''
    );

    const [dateLocal, setDateLocal] = useState(
        initialValues && initialValues.date ? new Date(initialValues.date).toISOString().slice(0,16) : ''
    );

    const [location, setLocation] = useState(initialValues?.location ?? '');

    const [categoryId, setCategoryId] = useState(
        initialValues?.categoryId ?? fixedCategoryId ?? ''
    );

    const [imagesText, setImagesText] = useState(
        initialValues
        ? [...initialValues.images]
            .sort((a, b) => a.order - b.order)
            .map((image) => image.url)
            .join('\n')
        : ''
    );

    const { data: categories } = useFetch<Category[]>(
        fixedCategoryId ? null : '/categories'
    );

    function handleSubmit(e: FormEvent) {
    e.preventDefault();

        onSubmit({
        name,
        description: description || undefined,
        price: Number(price),
        capacity: Number(capacity),
        categoryId,
        date: new Date(dateLocal).toISOString(),
        location: location,
        images: imagesText
        .split('\n')
        .map((url) => url.trim())
        .filter(Boolean),
    });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p role="alert" className="rounded-md bg-rose-900/40 px-3 py-2 text-sm text-rose-300">{error}</p>}

        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Nombre</label>
            <input
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Descripción</label>
            <textarea
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Precio</label>
                <input
                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-orange-400 focus:outline-none"
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Capacidad (plazas)</label>
                <input
                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-orange-400 focus:outline-none"
                type="number"
                min="1"
                step="1"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                required
                />
            </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Fecha y hora</label>
                <input
                    type="datetime-local"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-orange-400 focus:outline-none"
                    value={dateLocal}
                    onChange={(e) => setDateLocal(e.target.value)}
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Ubicación</label>
                <input
                    type="text"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-orange-400 focus:outline-none"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    minLength={2}
                    required
                />
            </div>
        </div>

        {fixedCategoryId ? (
            <p className="text-sm text-slate-400">Se creará dentro de esta categoría.</p>
        ) : (
            <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Categoría</label>

            <select
                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-orange-400 focus:outline-none"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
            >
                <option value="" disabled>
                Selecciona una categoría
                </option>

                {categories?.map((category) => (
                <option key={category.id} value={category.id}>
                    {category.name}
                </option>
                ))}
            </select>
            </div>
        )}

        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">URLs de imágenes (una por línea, opcional)</label>

            <textarea
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
            value={imagesText}
            onChange={(e) => setImagesText(e.target.value)}
            />
        </div>

        <div>
            <button type="submit" disabled={loading} className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 font-semibold text-slate-950 shadow-md shadow-orange-500/20 disabled:opacity-60">
            {loading ? 'Guardando...' : submitLabel}
            </button>
        </div>
        </form>
    );
}