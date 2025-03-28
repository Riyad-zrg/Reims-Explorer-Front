import { Route, Switch } from "wouter";
import ComponentPreview from "../views/ComponentPreview.jsx";
import HeroView from "../views/HeroView.jsx";
import { NotFound } from "../views/NotFound.jsx";
import Explorations from "../views/Explorations.jsx";

/**
 * Create a Router component
 * @returns {JSXElement} Switch
 */
function Router() {
  return (
    <Switch>
      <Route path="/" component={HeroView} />
      <Route path="/test" component={ComponentPreview} />
      <Route path="/exploration" component={Explorations} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default Router;
