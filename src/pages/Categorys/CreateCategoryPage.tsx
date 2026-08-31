import React, { useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { useMutation } from '../../hooks/Usemulation';
import type { CreateCategoryDto, Category } from '../../types/Category'; 



export function CreateCategoryPage() {
    const navigate = useNavigate();
    const { mutate, loading, error } = useMutation<Category, CreateCategoryDto>('POST', '/categories');
    
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const created = await mutate({ name, description: description || undefined });
        if (created) navigate(`/categories/${created.id}`);
    }
    
    return (
        <div className="mx-auto max-w-2xl px-6 py-12">
            <div className="soft-panel p-6">
                <h1 className="text-2xl font-black text-white">Create category</h1>

                {error && (
                    <div role="alert" className="mt-4 rounded-md bg-rose-900/40 px-3 py-2 text-sm text-rose-300">{error}</div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                        <input
                            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Description (optional)</label>
                        <textarea
                            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-400 focus:outline-none"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={4}
                        />
                    </div>

                    <div className="mt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 font-semibold text-slate-950 shadow-md shadow-orange-500/20 disabled:opacity-60"
                        >
                            {loading ? 'Creating...' : 'Create category'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}