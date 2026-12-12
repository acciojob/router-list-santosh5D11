import React from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";

import ItemList from "../pages/ItemList";
import ItemDetail from "../pages/ItemDetail";

function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/" component={ItemList} />
        <Route exact path="/items/:id" component={ItemDetail} />
      </Switch>
    </BrowserRouter>
  );
}

export default App;
