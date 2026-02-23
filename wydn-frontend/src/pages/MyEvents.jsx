import { useState, useEffect } from 'react';
import { getMyEvents, getRequestsForEvent, updateRequestStatus } from '../services/api';
import '../styles/MyEvents.css';

function MyEvents() {
    const [events, setEvents] = useState([]);
    const [requests, setRequests] = useState({});
    const [expanded, setExpanded] = useState(null);
    const [error, setError] = useState('');
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        fetchMyEvents();
    }, []);

    const fetchMyEvents = async () => {
        try {
            const res = await getMyEvents(userId);
            setEvents(res.data);
        } catch (err) {
            setError('Failed to load your events.');
        }
    };

    const toggleRequests = async (eventId) => {
        if (expanded === eventId) {
            setExpanded(null);
            return;
        }
        setExpanded(eventId);
        if (!requests[eventId]) {
            try {
                const res = await getRequestsForEvent(eventId);
                setRequests(prev => ({ ...prev, [eventId]: res.data }));
            } catch (err) {
                setError('Failed to load requests.');
            }
        }
    };

    const handleStatus = async (requestId, status, eventId) => {
        try {
            await updateRequestStatus(requestId, status);
            const res = await getRequestsForEvent(eventId);
            setRequests(prev => ({ ...prev, [eventId]: res.data }));
        } catch (err) {
            setError('Failed to update request.');
        }
    };

    return (
        <div className="my-events-container">
            <h2>My Hangouts 🎉</h2>
            {error && <p className="error">{error}</p>}
            {events.length === 0 ? (
                <p className="no-events">You haven't posted any hangouts yet.</p>
            ) : (
                events.map(event => (
                    <div key={event.id} className="my-event-card">
                        <div className="my-event-header">
                            <div>
                                <h3>{event.title}</h3>
                                <span>📍 {event.location} · 🕐 {new Date(event.dateTime).toLocaleString()}</span>
                            </div>
                            <button onClick={() => toggleRequests(event.id)}>
                                {expanded === event.id ? 'Hide Requests' : 'View Requests'}
                            </button>
                        </div>
                        {expanded === event.id && (
                            <div className="requests-list">
                                {requests[event.id]?.length === 0 ? (
                                    <p className="no-requests">No requests yet.</p>
                                ) : (
                                    requests[event.id]?.map(req => (
                                        <div key={req.id} className="request-row">
                                            <span>@{req.requesterUsername}</span>
                                            <span className={`status ${req.status.toLowerCase()}`}>
                                                {req.status}
                                            </span>
                                            {req.status === 'PENDING' && (
                                                <div className="request-actions">
                                                    <button className="accept-btn" onClick={() => handleStatus(req.id, 'ACCEPTED', event.id)}>
                                                        Accept
                                                    </button>
                                                    <button className="deny-btn" onClick={() => handleStatus(req.id, 'DENIED', event.id)}>
                                                        Deny
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

export default MyEvents;