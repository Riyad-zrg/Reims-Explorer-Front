import { Route, Switch } from "wouter";
import ComponentPreview from "../views/ComponentPreview.jsx";
import Explorations from "../views/Explorations.jsx";

/**
 * Create a Router component
 * @returns {JSXElement} Switch
 */
function Router() {
  return (
    <Switch>
      <Route path="/test" component={ComponentPreview} />
      <Route path="/exploration" component={Explorations} />
    </Switch>
  );
}

export default Router;
