import { useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import logo from '../assets/WYDN logo.png';

function Navbar({ setIsLoggedIn }) {
    const navigate = useNavigate();
    const username = localStorage.getItem('username');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        setIsLoggedIn(false);
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <img src={logo} alt="wydn-logo" className="navbar-logo" onClick={() => navigate('/')} />
                <div className="navbar-links">
                    {username ? (
                        <>
                            <span className="navbar-user">Hey, {username} 👋</span>
                            <button onClick={() => navigate('/')}>Explore</button>
                            <button onClick={() => navigate('/create-event')}>Post Hangout</button>
                            <button onClick={() => navigate('/my-requests')}>My Requests</button>
                            <button onClick={() => navigate('/my-events')}>My Events</button>
                            <button className="logout-btn" onClick={handleLogout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => navigate('/')}>Explore</button>
                            <button onClick={() => navigate('/login')}>Login</button>
                            <button onClick={() => navigate('/register')}>Register</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;