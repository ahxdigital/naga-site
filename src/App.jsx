import { useEffect, useState } from "react";
import { fetchAllShopData } from "./api";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import FeatureStrip from "./components/FeatureStrip";
import SignatureDishes from "./components/SignatureDishes";
import FullMenu from "./components/FullMenu";
import SetMeals from "./components/SetMeals";
import FindUs from "./components/FindUs";
import Footer from "./components/Footer";
import Basket from "./components/Basket";

function App() {
  // One bundle of data ({ shop, menu, openingTimes }), plus loading + error.
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Which screen we're on: the landing page ("menu") or the basket ("basket").
  const [view, setView] = useState("menu");

  // Runs once when the page first appears: fetch shop, menu and opening times.
  useEffect(() => {
    fetchAllShopData()
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="container">Loading…</p>;
  }

  if (error) {
    return (
      <p className="container">Sorry, the shop data could not be loaded: {error}</p>
    );
  }

  // The basket is its own screen with its own header.
  if (view === "basket") {
    return (
      <Basket shop={data.shop} onBackToMenu={() => setView("menu")} />
    );
  }

  // Styled sections, built top-to-bottom to match the design.
  return (
    <>
      <TopBar onOpenBasket={() => setView("basket")} />
      <Hero shop={data.shop} />
      <FeatureStrip />
      <SignatureDishes />
      <FullMenu menu={data.menu} />
      <SetMeals />
      <FindUs shop={data.shop} openingTimes={data.openingTimes} />
      <Footer />
    </>
  );
}

export default App;
