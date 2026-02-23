import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import CreateEvent from './pages/CreateEvent.jsx';
import MyRequests from './pages/MyRequests.jsx';
import MyEvents from './pages/MyEvents.jsx';
import Footer from './components/Footer.jsx'

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

    return (
        <BrowserRouter>
            <Navbar setIsLoggedIn={setIsLoggedIn} />
            <div className="app-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
                    <Route path="/create-event" element={isLoggedIn ? <CreateEvent /> : <Navigate to="/login" />} />
                    <Route path="/my-requests" element={isLoggedIn ? <MyRequests /> : <Navigate to="/login" />} />
                    <Route path="/my-events" element={isLoggedIn ? <MyEvents /> : <Navigate to="/login" />} />
                </Routes>
            </div>
            <Footer />
        </BrowserRouter>
    );
}

export default App;