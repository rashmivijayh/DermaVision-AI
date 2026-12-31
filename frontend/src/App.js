
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PrivateRoute from "./components/PrivateRoute";
import PredictPage from "./components/PredictPage";
import ChatAssistant from "./components/ChatAssistant";

import "./styles/GlobalStyle.css";

import Home from "./pages/Home";
import QuickCheck from "./pages/QuickCheck";
import About from "./pages/About";
import Contact from "./pages/Contact";
import TermsOfService from "./pages/TermsOfService";
import UserProfile from "./pages/UserProfile";
import Login from "./auth/Login";
import Register from "./auth/Register";
import History from "./pages/History";
import FAQ from "./pages/FAQ";
import Notifications from "./pages/Notifications";
import PrivacyPolicy from "./pages/PrivacyPolicy";

import AppointmentPage from "./pages/AppointmentPage";
import ClinicDetailsPage from "./pages/ClinicDetailsPage";
import AppointmentHistory from "./pages/AppointmentHistory";

import AwarenessPage from "./pages/AwarenessPage";
import SkinPassport from "./pages/SkinPassport";

import Cellulitis from "./pages/DiseaseDetails/Cellulitis";
import Acne from "./pages/DiseaseDetails/Acne";
import Impetigo from "./pages/DiseaseDetails/Impetigo";
import AthletesFoot from "./pages/DiseaseDetails/AthletesFoot";
import Ringworm from "./pages/DiseaseDetails/Ringworm";
import Eczema from "./pages/DiseaseDetails/Eczema";
import Psoriasis from "./pages/DiseaseDetails/Psoriasis";
import Folliculitis from "./pages/DiseaseDetails/Folliculitis";
import Scabies from "./pages/DiseaseDetails/Scabies";
import Shingles from "./pages/DiseaseDetails/Shingles";
import TineaVersicolor from "./pages/DiseaseDetails/TineaVersicolor";
import Rosacea from "./pages/DiseaseDetails/Rosacea";
import Vitiligo from "./pages/DiseaseDetails/Vitiligo";
import Urticaria from "./pages/DiseaseDetails/Urticaria";
import SeborrheicDermatitis from "./pages/DiseaseDetails/SeborrheicDermatitis";
import Chickenpox from "./pages/DiseaseDetails/Chickenpox";
import ContactDermatitis from "./pages/DiseaseDetails/ContactDermatitis";

function App() {
  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <Router>
      <div className="app">
        <Header />
        <Navbar />

        <ScrollToTop />

        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Authentication */}
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />

          {/* User Pages */}
          <Route
            path="/QuickCheck"
            element={
              <PrivateRoute>
                <QuickCheck />
              </PrivateRoute>
            }
          />

          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Terms" element={<TermsOfService />} />
          <Route path="/UserProfile" element={<UserProfile />} />
          <Route path="/History" element={<History />} />
          <Route path="/FAQ" element={<FAQ />} />
          <Route path="/Notifications" element={<Notifications />} />
          <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />

          {/* AI Skin Prediction */}
          <Route path="/skin-check" element={<PredictPage />} />

          {/* Appointments */}
          <Route
            path="/AppointmentPage"
            element={<AppointmentPage />}
          />

          <Route
            path="/clinics/:id"
            element={<ClinicDetailsPage />}
          />

          <Route
            path="/appointmenthistory"
            element={
              <PrivateRoute>
                <AppointmentHistory />
              </PrivateRoute>
            }
          />

          {/* Awareness */}
          <Route path="/awareness" element={<AwarenessPage />} />
          {/* Skin Health Passport */}
          <Route
            path="/passport"
            element={
              <PrivateRoute>
                <SkinPassport />
              </PrivateRoute>
            }
          />

          {/* Disease Information */}
          <Route
            path="/disease/cellulitis"
            element={<Cellulitis />}
          />

          <Route
            path="/disease/acne"
            element={<Acne />}
          />

          <Route
            path="/disease/impetigo"
            element={<Impetigo />}
          />

          <Route
            path="/disease/athletes-foot"
            element={<AthletesFoot />}
          />

          <Route
            path="/disease/ringworm"
            element={<Ringworm />}
          />

          <Route path="/disease/eczema" element={<Eczema />} />
          <Route path="/disease/psoriasis" element={<Psoriasis />} />
          <Route path="/disease/folliculitis" element={<Folliculitis />} />
          <Route path="/disease/scabies" element={<Scabies />} />
          <Route path="/disease/shingles" element={<Shingles />} />
          <Route path="/disease/tinea-versicolor" element={<TineaVersicolor />} />

          <Route path="/disease/rosacea" element={<Rosacea />} />
          <Route path="/disease/vitiligo" element={<Vitiligo />} />
          <Route path="/disease/urticaria" element={<Urticaria />} />
          <Route path="/disease/seborrheic-dermatitis" element={<SeborrheicDermatitis />} />
          <Route path="/disease/chickenpox" element={<Chickenpox />} />
          <Route path="/disease/contact-dermatitis" element={<ContactDermatitis />} />
        </Routes>

        <Footer />

        {/* Floating Customer Support Chat */}
        <ChatAssistant />
      </div>
    </Router>
  );
}

export default App;
