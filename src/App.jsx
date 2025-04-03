import Router from "./components/Router.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import { VisiteurProvider } from "./contexts/VisiteurContext.jsx";
import { ExplorationProvider } from "./contexts/ExplorationContext.jsx";

/**
 * Application component
 * @returns {JSX.Element} content of the Application
 */
function App() {
  return (
    <VisiteurProvider>
      <ThemeProvider>
        <ExplorationProvider>
          <div className="app">
            <Router />
          </div>
        </ExplorationProvider>
      </ThemeProvider>
    </VisiteurProvider>
  );
}

export default App;
