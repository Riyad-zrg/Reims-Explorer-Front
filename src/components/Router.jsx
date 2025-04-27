import { Route, Switch } from "wouter";
import ComponentPreview from "../views/ComponentPreview.jsx";
import HeroView from "../views/HeroView.jsx";
import { NotFound } from "../views/NotFound.jsx";
import Explorations from "../views/Explorations.jsx";
import VisiteurRegister from "../views/VisiteurRegister.jsx";
import ExplorationDetailView from "../views/ExplorationDetailView.jsx";
import ExplorationCreate from "../views/ExplorationCreate.jsx";
import Swipe from "../views/Swipe.jsx";
import SwipeView from "../views/SwipeView.jsx";
import MapView from "../views/MapView.jsx";
import VisiteurUpdate from "../views/VisiteurUpdate.jsx";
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
      <Route path="/map" component={MapView} />
      <Route path="/register" component={VisiteurRegister} />
      <Route path="/profile" component={Profile} />
      <Route path="/swipe" component={SwipeView} />
      <Route path="/exploration" component={Explorations} />
      <Route path="/exploration/create" component={ExplorationCreate} />
      <Route path="/exploration/:id" component={ExplorationDetailView} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default Router;
