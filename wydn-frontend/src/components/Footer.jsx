import { useNavigate } from 'react-router-dom';
import '../styles/Footer.css';
import logo from '../assets/WYDN logo.png';

function Footer() {
    const navigate = useNavigate();

    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-brand">
                    <img src={logo} alt="WYDN" className="footer-logo" />
                    <p>Stop texting "wyd" and actually do something.</p>
                </div>
                <div className="footer-links">
                    <h4>App</h4>
                    <span onClick={() => navigate('/')}>Explore</span>
                    <span onClick={() => navigate('/register')}>Get Started</span>
                    <span onClick={() => navigate('/login')}>Login</span>
                </div>
                <div className="footer-links">
                    <h4>Account</h4>
                    <span onClick={() => navigate('/create-event')}>Post a Hangout</span>
                    <span onClick={() => navigate('/my-requests')}>My Requests</span>
                    <span onClick={() => navigate('/my-events')}>My Events</span>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 WYDN. All rights reserved.</p>
                <p>Made with 🤙 in Phoenix, AZ</p>
            </div>
        </footer>
    );
}

export default Footer;