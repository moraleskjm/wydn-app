import '../styles/EventCard.css';

function EventCard({ event, onJoin }) {
    const userId = localStorage.getItem('userId');

    return (
        <div className="event-card">
            <div className="event-card-img-wrapper">
                <div className="event-card-img-placeholder"></div>
            </div>
            <div className="event-card-body">
                <div className="event-card-header">
                    <h3>{event.title}</h3>
                    <span className="event-host">@{event.hostUsername}</span>
                </div>
                <p className="event-description">{event.description}</p>
                <div className="event-details">
                    <div className="event-detail-row">
                        <span>📍 {event.location}</span>
                        <span>👥 {event.maxAttendees} spots</span>
                    </div>
                    <div className="event-detail-row">
                        <span>🕐 {new Date(event.dateTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        <span>{new Date(event.dateTime).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</span>
                    </div>
                </div>
                {userId ? (
                    <button className="join-btn" onClick={() => onJoin(event.id)}>
                        Pull Up 👊
                    </button>
                ) : (
                    <button className="join-btn locked" onClick={() => onJoin(event.id)}>
                        🔒 Sign Up to Pull Up
                    </button>
                )}
            </div>
        </div>
    );
}

export default EventCard;