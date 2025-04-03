import Navbar from "../Navbar.jsx";
import ButtonHomePage from "./ButtonHomePage.jsx";

/**
 * HeroContent Component
 *
 * Displays the first section of a page, including a navigation bar and a main title.
 * @returns {JSX.Element} A section containing a navigation bar, a heading, and an exploration button.
 */
export default function HeroContent() {
  return (
    <div className="flex justify-center items-center h-screen bg-[url(../img/background.png)] bg-no-repeat bg-cover">
      <Navbar />
      <div className="flex flex-col gap-15 text-center">
        <h1 className="text-5xl md:text-8xl text-white font-bold uppercase text-center">
          Reims Explorer
        </h1>
        <ButtonHomePage text="Explorer" to="/exploration/create" />
      </div>
    </div>
  );
}
