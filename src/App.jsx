import Router from "./components/Router.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import { VisiteurProvider } from "./contexts/VisiteurContext.jsx";

/**
 * Application component
 * @returns {JSX.Element} content of the Application
 */
function App() {
  return (
    <VisiteurProvider>
      <ThemeProvider>
        <div className="app">
          <Router />
        </div>
      </ThemeProvider>
    </VisiteurProvider>
  );
}

export default App;
