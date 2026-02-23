import { useNavigate } from 'react-router-dom';
import '../../styles/Hero.css';
import pizza_party from '../../assets/pizza_party.png';
import ufc_fight from '../../assets/ufc_fight.png';
import party_girls from '../../assets/party_girls.png';

function Hero() {
    const navigate = useNavigate();

    return (
        <section className="hero">
            <div className="hero-left">
                <div className="floating-cards">
                    <div className="mock-card card-1">
                        <img className="mock-card-img" src={pizza_party} alt="pizza" />
                        <div className="mock-card-info">
                            <span className="mock-title">Late Night Pizza Run 🍕</span>
                            <span className="mock-sub">3 spots left</span>
                        </div>
                        <button className="mock-join">Pull Up</button>
                    </div>
                    <div className="mock-card card-2">
                        <img className="mock-card-img" src={party_girls} alt="drinks" />
                        <div className="mock-card-info">
                            <span className="mock-title">Downtown Drinks 🍸</span>
                            <span className="mock-sub">5 spots left</span>
                        </div>
                        <button className="mock-join">Pull Up</button>
                    </div>
                    <div className="mock-card card-3">
                        <img className="mock-card-img" src={ufc_fight} alt="ufc" />
                        <div className="mock-card-info">
                            <span className="mock-title">UFC Watch Party 🥊</span>
                            <span className="mock-sub">2 spots left</span>
                        </div>
                        <button className="mock-join">Pull Up</button>
                    </div>
                </div>
                <div className="hero-glow"></div>
            </div>

            <div className="hero-right">
                <div className="hero-badge">🔥 Live Hangouts Near You</div>
                <h1 className="hero-title">
                    What You<br />
                    <span className="gradient-text">Doing Now?</span>
                </h1>
                <p className="hero-sub">
                    Drinks. Pizza. Fight nights.<br />Who's in?
                </p>
                <div className="hero-actions">
                    <button className="btn-primary" onClick={() => navigate('/register')}>
                        Get Started →
                    </button>
                    <button className="btn-secondary" onClick={() => {
                        document.getElementById('events-section').scrollIntoView({ behavior: 'smooth' });
                    }}>
                        Explore Events
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Hero;