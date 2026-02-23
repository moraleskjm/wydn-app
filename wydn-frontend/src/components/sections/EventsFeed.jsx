import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPublicEvents, createJoinRequest } from '../../services/api';
import EventCard from '../EventCard';
import '../../styles/EventsFeed.css';

function EventsFeed() {
    const [events, setEvents] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await getPublicEvents();
            setEvents(res.data.slice(0, 8));
        } catch (err) {
            setError('Failed to load events.');
        }
    };

    const handleJoin = async (eventId) => {
        if (!userId) {
            navigate('/register');
            return;
        }
        try {
            await createJoinRequest({ eventId, requesterId: parseInt(userId) });
            alert('Request sent!');
        } catch (err) {
            alert('Already requested or something went wrong.');
        }
    };

    return (
        <section className="events-section" id="events-section">
            <div className="events-header">
                <h2>🔥 Events Happening Now</h2>
                <p>Jump in or post your own hangout</p>
                {userId && (
                    <button className="btn-primary" onClick={() => navigate('/create-event')}>
                        + Post a Hangout
                    </button>
                )}
            </div>
            {error && <p className="error">{error}</p>}
            <div className="events-grid">
                {events.length === 0 ? (
                    <p className="no-events">No hangouts posted yet. Be the first!</p>
                ) : (
                    events.map(event => (
                        <EventCard key={event.id} event={event} onJoin={handleJoin} />
                    ))
                )}
            </div>
        </section>
    );
}

export default EventsFeed;