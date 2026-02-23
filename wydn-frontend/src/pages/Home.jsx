import Hero from '../components/sections/Hero.jsx';
import EventsFeed from '../components/sections/EventsFeed.jsx';
import '../styles/Home.css';
import HowItWorks from "../components/sections/HowItWorks.jsx";
import Testimonials from "../components/sections/Testimonials.jsx";

function Home() {
    return (
        <div className="home-wrapper">
            <Hero />
            <HowItWorks />
            <EventsFeed />
            <Testimonials />
        </div>
    );
}

export default Home;