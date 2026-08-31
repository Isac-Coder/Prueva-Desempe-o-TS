import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <div className="max-w-md w-full space-y-6">
        {/* Código de error */}
        <h1 className="text-9xl font-extrabold text-indigo-600 tracking-widest drop-shadow-sm">
          404
        </h1>
        
        {/* Mensaje principal */}
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            ¡Página no encontrada!
          </h2>
          <p className="text-base text-gray-600">
            Lo sentimos, la página que estás buscando no existe o ha sido movida.
          </p>
        </div>

        {/* Botón de retorno */}
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}