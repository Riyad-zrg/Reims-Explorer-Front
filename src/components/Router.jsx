import { Route, Switch } from "wouter";
import ComponentPreview from "../views/ComponentPreview.jsx";
import HeroView from "../views/HeroView.jsx";
import { NotFound } from "../views/NotFound.jsx";
import Explorations from "../views/Explorations.jsx";
import VisiteurRegister from "../views/VisiteurRegister.jsx";
import ExplorationDetailView from "../views/ExplorationDetailView.jsx";
import VisiteurUpdate from "../views/VisiteurUpdate.jsx";
import ExplorationCreate from "../views/ExplorationCreate.jsx";
import Swipe from "../views/Swipe.jsx";
import Profile from "../views/Profile.jsx";

/**
 * Create a Router component
 * @returns {JSXElement} Switch
 */
function Router() {
  return (
    <Switch>
      <Route path="/" component={HeroView} />
      <Route path="/test" component={ComponentPreview} />
      <Route path="/register" component={VisiteurRegister} />
      <Route path="/swipe" component={Swipe} />
      <Route path="/profile" component={Profile} />
      <Route path="/exploration" component={Explorations} />
      <Route path="/exploration/create" component={ExplorationCreate} />
      <Route path="/exploration/:id" component={ExplorationDetailView} />
      <Route path="/edit-profile" component={VisiteurUpdate} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default Router;
