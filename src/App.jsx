import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import SearchRooms from './pages/SearchRooms';
import RoomDetails from './pages/RoomDetails';
import ListProperty from './pages/ListProperty';

// Placeholder Pages
const About = () => <div className="p-8 text-center text-2xl font-bold">About Us</div>;
const Privacy = () => <div className="p-8 text-center text-2xl font-bold">Privacy Policy</div>;
const Terms = () => <div className="p-8 text-center text-2xl font-bold">Terms of Service</div>;
const Contact = () => <div className="p-8 text-center text-2xl font-bold">Contact Support</div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="list-property" element={<ListProperty />} />
          <Route path="search" element={<SearchRooms />} />
          <Route path="room/:id" element={<RoomDetails />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="about" element={<About />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
