import { Route, Switch } from "wouter";
import { Analytics } from "@vercel/analytics/react";
import "./App.css";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import CV from "./pages/CV.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/cv" component={CV} />
          <Route path="/projects" component={Projects} />
        </Switch>
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
