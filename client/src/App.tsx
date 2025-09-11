import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Quizzes from "./pages/Quizzes";
import QuizPlay from "./pages/QuizPlay";
import Results from "./pages/Results";
import Profile from "./pages/Profile";
// AdminDashboard supprimé
import ProtectedRoute from "./components/ProtectedRoute";
import Chat from "./pages/Chat";
import Friends from "./pages/Friends";
import FriendProfile from "./pages/FriendProfile";
import Contact from "./pages/Contact";
import Objectives from "./pages/Objectives";
import Leaderboard from "./pages/Leaderboard";
import QuizCreator from "./pages/QuizCreator";
import Challenges from "./pages/Challenges";
import CodingGames from "./pages/CodingGames";
import LearningPath from "./pages/LearningPath";
import Achievements from "./pages/Achievements";
import Mentorship from "./pages/Mentorship";
import ProjectShowcase from "./pages/ProjectShowcase";
import MentionsLegales from "./pages/MentionsLegales";
import Confidentialite from "./pages/Confidentialite";
import Cookies from "./pages/Cookies";
import CGU from "./pages/CGU";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navbar />
      <main className="min-h-screen ml-16 sm:ml-18 md:ml-20 lg:ml-64 xl:ml-80">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/play/:id" element={<QuizPlay />} />
          <Route path="/results/:id" element={<Results />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          {/* Route admin supprimée */}
          <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/friends" element={<ProtectedRoute><Friends /></ProtectedRoute>} />
          <Route path="/friends/:id/profile" element={<ProtectedRoute><FriendProfile /></ProtectedRoute>} />
          <Route path="/objectives" element={<ProtectedRoute><Objectives /></ProtectedRoute>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/create-quiz" element={<ProtectedRoute><QuizCreator /></ProtectedRoute>} />
          <Route path="/challenges" element={<ProtectedRoute><Challenges /></ProtectedRoute>} />
          <Route path="/coding-games" element={<CodingGames />} />
          <Route path="/learning-path" element={<LearningPath />} />
          <Route path="/achievements" element={<ProtectedRoute><Achievements /></ProtectedRoute>} />
          <Route path="/mentorship" element={<Mentorship />} />
          <Route path="/projects" element={<ProjectShowcase />} />
          
          {/* Pages légales */}
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/cgu" element={<CGU />} />
          
          <Route path="*" element={<div className="container-app py-10">Page non trouvée.</div>} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}