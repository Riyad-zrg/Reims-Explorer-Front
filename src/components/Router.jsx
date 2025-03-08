import { Route, Switch } from "wouter";
import ComponentPreview from "../views/ComponentPreview.jsx";

/**
 * Create a Router component
 * @returns {JSXElement} Switch
 */
function Router() {
  return (
    <Switch>
      <Route path="/test" component={ComponentPreview} />
    </Switch>
  );
}

export default Router;
