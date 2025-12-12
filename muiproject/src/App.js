import React from "react";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
import "./styles.css";
import Navbar from "./Header";
import HeroSection from "./Firstpage";
import FeaturedCategories from "./Secondpage";
import NewArrivals from "./Thirdpage";
import PremiumQuality from "./Forthpage";
import Testimonials from "./Fifthpage";
import Newsletter from "./Sixthpage";
import Footer from "./Footer";
import ShopPage from "./ShopPage";
import CartPage from "./CartPage";

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Switch>
          <Route exact path="/">
            <HeroSection />
            <FeaturedCategories />
            <NewArrivals />
            <PremiumQuality />
            <Testimonials />
            <Newsletter />
          </Route>
          <Route path="/shop">
            <ShopPage />
          </Route>
          <Route path="/cart">
            <CartPage />
          </Route>
        </Switch>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
