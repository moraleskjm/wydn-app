import '../../styles/HowItWorks.css';

function HowItWorks() {
    return (
        <section className="how-it-works">
            <div className="hiw-header">
                <h2>How It Works</h2>
                <p>As easy as that.</p>
            </div>
            <div className="hiw-steps">
                <div className="hiw-step">
                    <div className="hiw-icon">1️⃣</div>
                    <h3>Post What You're Doing</h3>
                    <p>Drop the vibe, location, time, and how many can join.</p>
                </div>
                <div className="hiw-divider">→</div>
                <div className="hiw-step">
                    <div className="hiw-icon">2️⃣</div>
                    <h3>Get Pull-Up Requests</h3>
                    <p>People nearby tap in if they're down.</p>
                </div>
                <div className="hiw-divider">→</div>
                <div className="hiw-step">
                    <div className="hiw-icon">3️⃣</div>
                    <h3>Link Up</h3>
                    <p>Accept who you want and go have a good time.</p>
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;