import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BusSeat from './Components/BusSeat';
import Register from './Components/Register';
import Login from './Components/Login';
import BusSearch from './Components/BusSearch';
import Confirmation from './Components/Confirmation';
import PaymentPage from './Components/PaymentPage';
import PaymentSuccess from './Components/PaymentSuccess';
import PrivateRoute from './Components/PrivateRoute';
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import BlogDetail from './Components/BlogDetail';
import BlogList from './Components/BlogList';
import BlogTest from './Components/BlogTest';


function App() {
  const stripePromise = loadStripe("pk_test_51QdmlyEHa3dsJw9Vm8XjKbY34vP7gV9jFAt4lOneJAdJ8Ua4BCOWu4bnmsTI0zQD7y58UGrObo5nSlxQOLzSgYj100J2uBAlFI");

  return (
    <Router>
      <Elements stripe={stripePromise}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/busseat" element={<BusSeat />} />
          <Route path="/register" element={<Register />} />
          <Route path="/bussearch" element={<BusSearch />} />
          <Route path="/seatselection" element={<BusSeat />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/bloglist" element={ <BlogList/>} />
          <Route path="/" element={<Login />} />
          <Route path='/blogtest' element={ <BlogTest/>}/>

          {/*Private Route  only renders if token is generated*/}         
          <Route path="/confirmation" element={<PrivateRoute><Confirmation /></PrivateRoute>} />
          <Route path="/payment" element={<PrivateRoute><PaymentPage /></PrivateRoute>} />
          <Route path="/payment-success" element={<PrivateRoute><PaymentSuccess /></PrivateRoute>} />
        </Routes>
      </Elements>
    </Router>
  );
}

export default App;
