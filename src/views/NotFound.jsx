import { Link } from "wouter";

/**
 * Not Found page
 * @returns {JSX.Element} 404 page
 */
export function NotFound() {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen flex items-center justify-center">
      <section className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
        <div className="mx-auto max-w-screen-sm text-center">
          <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600 dark:text-primary-500 text-indigo-500 dark:text-white">
            404
          </h1>
          <p className="mb-4 text-3xl tracking-tight font-bold text-indigo-500 md:text-4xl dark:text-white">
            Vous êtes perdu...
          </p>
          <p className="mb-4 text-lg font-light text-gray-500 dark:text-gray-400">
            Désolé, nous ne pouvons pas trouver cette page. Essayez de revenir à
            la page d&#39;accueil pour continuer votre navigation.
          </p>
          <Link
            to="/"
            className="inline-flex dark:text-white bg-primary-600 hover:bg-primary-800 hover:text-indigo-500 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900 my-4 transition duration-200"
          >
            Retour à la page d&#39;accueil
          </Link>
        </div>
      </section>
    </div>
  );
}
