import { Route, Switch } from "wouter";
import ComponentPreview from "../views/ComponentPreview.jsx";
import { NotFound } from "../views/NotFound.jsx";

/**
 * Create a Router component
 * @returns {JSXElement} Switch
 */
function Router() {
  return (
    <Switch>
      <Route path="/test" component={ComponentPreview} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default Router;
