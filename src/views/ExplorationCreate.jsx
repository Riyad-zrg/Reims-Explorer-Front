import ExplorationForm from "../components/exploration/ExplorationForm.jsx";

/**
 * ExplorationCreate Component
 * @returns {JSX.Element} ExplorationCreate
 */
export default function ExplorationCreate() {
  return (
    <section className="bg-white dark:bg-gray-900 min-h-screen flex flex-col items-center">
      <div className="flex flex-col mt-4">
        <h1 className="text-center text-4xl font-bold text-gray-900 dark:text-white">
          Reims Explorer
        </h1>
        <div className="trait mx-auto my-4 w-4/5 border-t border-gray-300 dark:border-gray-700"></div>
      </div>
      <ExplorationForm />
    </section>
  );
}
