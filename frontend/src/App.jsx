import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import About from '../Pages/About Page/About';
import Contact from '../Pages/Contact Page/Contact';
import Home from '../Pages/Home Page/Index';
import Login from '../Pages/Login/Login';
import CreateAccount from '../Pages/CreateAccount/CreateAccount';
import ReservationDetailsForm from '../Pages/Reserve Page/ReservationDetails';
import RoomSelectionPage from '../Pages/RoomSelectionPage/RoomSelectionPage';
import PaymentPage from '../Pages/PaymentPage/PaymentPage';
import Rooms from '../Pages/Rooms/Rooms';
import Confirmation from '../Pages/confirmation/confirmation';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/reservation-details"
          element={<ReservationDetailsForm />}
        />
        <Route path="/select-room" element={<RoomSelectionPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/login" element={<Login />} />
        <Route path="/createAccount" element={<CreateAccount />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </Router>
  );
}

export default App;
