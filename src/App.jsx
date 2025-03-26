import Router from "./components/Router.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";

/**
 * Application component
 * @returns {JSX.Element} content of the Application
 */
function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Router />
      </div>
    </ThemeProvider>
  );
}

export default App;
