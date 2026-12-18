import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";

import ProductDetails from "./pages/ProductDetails";
import Collections from "./pages/Collections";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import Tracking from "./pages/Tracking";
import Checkout from "./pages/Checkout";
import PaymentCallback from "./pages/PaymentCallback";
import RefundPolicy from "./pages/RefundPolicy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Shipping from "./pages/Shipping";
import Terms from "./pages/Terms";

import Hero from "./components/Hero";
import Favorites from "./components/Favorites";
import CustomerReviews from "./components/CustomerReviews";
import ConfidenceBanner from "./components/ConfidenceBanner";
import Footer from "./components/Footer";

import CurrencyProvider from "./context/CurrencyContext";

function Home() {
  return (
    <main className="home-page">
      <Hero />
      <Favorites />
      <CustomerReviews />
      <ConfidenceBanner />
    </main>
  );
}

function App() {
  return (
    <CurrencyProvider>
      <BrowserRouter>
        <ScrollToTop />

        <Header />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/shop" element={<Collections />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />

          <Route path="/payment/callback" element={<PaymentCallback />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/track-order" element={<Tracking />} />

          <Route path="/products/:slug" element={<ProductDetails />} />

          <Route path="/refund-policy" element={<RefundPolicy />} />

          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          <Route path="/shipping" element={<Shipping />} />

          <Route path="/terms" element={<Terms />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </CurrencyProvider>
  );
}

export default App;
