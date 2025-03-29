import AnimatedNumberCard from "../AnimatedNumberCard.jsx";

/**
 * View for component preview
 * @returns {JSX.Element} ComponentPreview
 */
function StatsCards() {
  return (
    <div className="flex justify-center gap-8 flex-wrap pb-10">
      <AnimatedNumberCard
        classname="card"
        number={45}
        text="Utilisateurs actifs"
        color="amber"
      />
      <AnimatedNumberCard
        classname="card"
        number={250}
        text="Lieux visités"
        color="blue"
      />
      <AnimatedNumberCard
        classname="card"
        number={1250}
        text="Parcourus"
        color="green"
        unit="km"
      />
      <AnimatedNumberCard
        classname="card"
        number={90}
        text="Expéditions réalisées"
        color="red"
      />
    </div>
  );
}

export default StatsCards;
