import React from "react";
import { BrowserRouter as Router, Route, Switch, Link } from "react-router-dom";
import BarChart from "./barchart/BarChart";
import TreeDemoPage from "./tree/TreeDemoPage";
import "./App.css";

function Home() {
  return (
    <div className="home-page">
      <h1>In-Class Demo</h1>
      <p>Practice Redux Animation</p>

      <div className="home-links">
        <Link to="/barchart" className="demo-link">
          Bar Chart Demo
        </Link>
        <Link to="/tree" className="demo-link">
          Tree Demo
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div>
        <nav className="navbar">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/barchart" className="nav-link">
            Bar Chart
          </Link>
          <Link to="/tree" className="nav-link">
            Tree
          </Link>
        </nav>

        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/barchart" component={BarChart} />
          <Route path="/tree" component={TreeDemoPage} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;