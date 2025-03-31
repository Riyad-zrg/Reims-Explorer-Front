import StatsCards from "./StatsCards.jsx";

/**
 * HeroStats Component
 *
 * Displays an introduction section about Reims along with statistical cards.
 * @returns {JSX.Element} A section containing an introductory text and statistical cards.
 */
export default function HeroStats() {
  return (
    <div className="flex flex-col items-center justify-center bg-white dark:bg-state-800 dark:text-white dark:bg-slate-800 pt-15 pb-15 gap-12">
      <div className="flex flex-col items-center justify-center gap-2">
        <span className="text-indigo-500 font-extrabold text-6xl text-center">
          Découvrir Reims
        </span>
        <p className="text-2xl font-semibold text-center text-stone-800 dark:text-white">
          C&#39;est plonger au cœur d&#39;une ville riche en histoire, en
          saveurs et en découvertes inoubliables.
        </p>
      </div>
      <StatsCards />
    </div>
  );
}
