import { Link, Outlet, Route, Routes } from "react-router-dom";
import { LoginPage } from "./pages/Loginpage";
import { useAuth } from './Context/AuthContext';
import { RegisterPage } from "./pages/Registerpage"; 
import { CategoriesPage } from "./pages/Categorys/CategoriesPage"; 
import { CategoryDetailPage } from "./pages/Categorys/CategoryDetailPage"; 
import { EventsPage } from "./pages/Events/Eventpage"; 
import { EventDetailPage } from "./pages/Events/Eventdetailpage";
import { ProtectedRoute } from "./router/ProtecdRoute"; 
import { FavoritesPage } from "./pages/FavoritePage"; 
import { FavoriteDetailPage } from "./pages/FavoriteDetailPage";
import { RoleRoute } from "./router/RoleRoute"; 
import { EventCreatePage } from "./components/Productcreatepage"; 
import { CreateCategoryPage } from "./pages/Categorys/CreateCategoryPage"; 
import { NotFoundPage } from "./pages/NotFoundPage";


const highlights = [
  { label: "Conciertos", value: "120+" },
  { label: "Talleres", value: "48" },
  { label: "Deportes", value: "36" },
];

const featureCards = [
  { title: "Conciertos en vivo", description: "Descubre artistas locales, sesiones acústicas y noches con buena energía.", emoji: "🎵" },
  { title: "Talleres creativos", description: "Encuentra cursos, workshops y experiencias para aprender algo nuevo.", emoji: "🎨" },
  { title: "Deporte y comunidad", description: "Eventos deportivos, rutas, partidos y actividades al aire libre.", emoji: "⚽" },
];

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-white">
          <span className="rounded-xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-300 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-950 shadow-lg shadow-orange-500/30">
            Local
          </span>
          <span className="text-slate-100">Scene</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/Events" className="text-sm font-medium text-slate-300 hover:text-white">
            Explorar
          </Link>
          <Link to="/categories" className="text-sm font-medium text-slate-300 hover:text-white">
            Categorías
          </Link>
          <Link to="/favorites" className="text-sm font-medium text-slate-300 hover:text-white">
            Favoritos
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden md:inline text-sm text-slate-300">Hello, {user.name}</span>
              <button
                onClick={async () => { await logout(); }}
                className="rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 hover:text-white">
                Iniciar sesión
              </Link>
              <Link to="/register" className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/20 hover:brightness-110">
                Registrarme
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}

function HomePage() {
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden px-6 py-16 sm:py-20">
      <div className="absolute inset-0 -z-10 hero-glow" />
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="event-chip mb-6">Descubre lo que pasa cerca de ti</span>
            <h1 className="max-w-xl text-4xl font-black tracking-tight text-white sm:text-6xl">
              Vive la mejor vida local.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Encuentra conciertos, talleres, ferias, actividades deportivas y experiencias únicas en tu ciudad.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/Events" className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/25 hover:brightness-110">
                Explorar agenda
              </Link>
              {user?.role === 'admin' && (
                <Link to="/Events/new" className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
                  Publicar evento
                </Link>
              )}
            </div>

            <div className="mt-10 grid max-w-lg gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label} className="soft-panel p-4 text-left">
                  <div className="text-2xl font-black text-white">{item.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="soft-panel relative overflow-hidden p-5">
            <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-orange-950/70 p-6">
              <div className="flex items-center justify-between">
                <span className="event-chip">Esta semana</span>
                <span className="text-sm font-medium text-amber-300">+18 eventos</span>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  { title: "Festival de Jazz Local", meta: "Viernes · 20:00h", color: "from-orange-500/30 to-amber-300/10" },
                  { title: "Taller de Fotografía", meta: "Sábado · 11:00h", color: "from-sky-500/30 to-cyan-300/10" },
                  { title: "Partido Solidario", meta: "Domingo · 18:30h", color: "from-emerald-500/30 to-lime-300/10" },
                ].map((event) => (
                  <div key={event.title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                    <div className={`mb-3 h-20 rounded-xl bg-gradient-to-r ${event.color}`} />
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h2 className="text-base font-bold text-white">{event.title}</h2>
                        <p className="mt-1 text-sm text-slate-400">{event.meta}</p>
                      </div>
                      <button className="rounded-full bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-200">
                        Ver
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-7xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">Qué encontrarás</p>
          <h2 className="mt-3 text-3xl font-black text-white">Actividades para todas las pasiones</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featureCards.map((card) => (
            <article key={card.title} className="soft-panel p-6 text-left">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-300/10 text-2xl">
                {card.emoji}
              </div>
              <h3 className="text-xl font-bold text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:id" element={<CategoryDetailPage />} />
        <Route path="/Events" element={<EventsPage />} />
        <Route path="/Events/:id" element={<EventDetailPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route path="/Events/new" element={<EventDetailPage />} />
            <Route path="/categories/:categoryId/Events/new" element={<EventCreatePage />} />
          </Route>

          <Route path="/Events/:id/edit" element={<EventDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/favorites/:id" element={<FavoriteDetailPage />} />
        </Route>

        <Route element={<RoleRoute allowedRoles={['admin']} />}>
          <Route path="/categories/new" element={<CreateCategoryPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}