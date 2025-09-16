import React from "react";
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import ExplorePage from "./pages/ExplorePage";
import AboutPage from "./pages/AboutPage";

import BrowseArtistPage from "./pages/BrowseArtistPage";
import RequestPage from "./pages/Requestpage";
import MessagePopup from "./components/MessagePopup";
import LoginCard from "./components/loginCard";
import CoursesPage from "./pages/CoursesPage";
import HirePage from "./pages/HirePage";
import PaymentPage from "./pages/RequestPayment";
import HomePage from "./pages/HomePAge";
import CartPage from "./pages/CartPAge";
import { ArtistDashboard } from "./pages/ArtistDashboard";
function App() {
  const [isMsgupOpen, setIsMsgupOpen] = useState(false);
  const [isOpenLoginModel, setisOpenLoginModel] = useState(false);

  return (
    <Router>
      <Navbar
        onMessageClick={() => setIsMsgupOpen(true)}
        onLoginClick={() => setisOpenLoginModel(true)}
      />

      {isMsgupOpen && <MessagePopup onClose={() => setIsMsgupOpen(false)} />}
      {isOpenLoginModel && (
        <LoginCard onClose={() => setisOpenLoginModel(false)} />
      )}

      <Routes>
        <Route path="/" element={<ExplorePage />} />
        <Route path="/browse" element={<BrowseArtistPage />} />
        <Route path="/artists/:id" element={<AboutPage />} />
        <Route path="/requestPage" element={<RequestPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/hire" element={<HirePage />} />
        <Route path="/request" element={<PaymentPage />} />
        <Route path="/frontpage" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        {/* <Route path="/cart" element={<CartPage />} /> */}
        <Route path="/artistDashboard" element={<ArtistDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
