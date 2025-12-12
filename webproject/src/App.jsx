import './App.css';
import Webheader from './Webheader';
import HeroSection from './Page1';
import SecondHero from './Page2';
import ThirdHero from './Page3';
import About from './About';
import Footer from './Footer';
import Menu from './Menu';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";

function App() {
  return (
    <>
    {/* <Router>
        <Header />
        <Switch>

          <Route exact path="/">
            <Home />
          </Route>

          <Route path="/about">
            <About />
          </Route>

          <Route path="/blog">
            <Blog />
          </Route>

        </Switch>
        <Footer />
      </Router> */}
    
    <div className="restaurant-theme">
      <Webheader />
      <main>
        <HeroSection />
        <div className="section-spacer"></div>
        <SecondHero />
        <div className="section-spacer"></div>
        <Menu></Menu>
        <div className="section-spacer"></div>
        <ThirdHero />
        <div className="section-spacer"></div>
        <About />
      </main>
      <Footer />
    </div>
    </>
  );
}

export default App;