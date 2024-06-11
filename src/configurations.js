import React, { useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Redirect, Switch, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { ConfigurationsStore } from "./AppReducer";
import "./App.scss";

const ConfigurationsContent = React.lazy(() => import("./components/ConfigurationsContent"));
const ConfigurationsDetails = React.lazy(() => import("./components/ConfigurationsDetails"));

const Configurations = ({ t, store }) => {
  useEffect(() => {
    store.injectReducer("ConfigurationsStore", ConfigurationsStore);
  }, []);

  return (
    <Provider store={store}>
        <Router basename={process.env.NODE_ENV === "production" ? "/mq" : ""}>
        <Switch>
          <Route exact path={"/configurations"} render={() => <ConfigurationsContent t={t} />} />
          <Route exact path={"/configurations/:id"} render={() => <ConfigurationsDetails t={t} />} />
          <Route exact path={"*"} render={() => <ConfigurationsContent t={t} />} />
          <Redirect to={`/`} />
        </Switch>
        </Router>
    </Provider>
  );
};

export default Configurations;
