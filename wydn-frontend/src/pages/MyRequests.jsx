import { useState, useEffect } from 'react';
import { getMyRequests } from '../services/api';
import '../styles/MyRequests.css';

function MyRequests() {
    const [requests, setRequests] = useState([]);
    const [error, setError] = useState('');
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const res = await getMyRequests(userId);
            setRequests(res.data);
        } catch (err) {
            setError('Failed to load requests.');
        }
    };

    return (
        <div className="requests-container">
            <h2>My Requests</h2>
            {error && <p className="error">{error}</p>}
            {requests.length === 0 ? (
                <p className="no-requests">You haven't requested to join any hangouts yet.</p>
            ) : (
                requests.map(req => (
                    <div key={req.id} className="request-card">
                        <div className="request-header">
                            <h3>{req.eventTitle}</h3>
                            <span className={`status ${req.status.toLowerCase()}`}>
                                {req.status}
                            </span>
                        </div>
                        <p>📍 Requested to join this hangout</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default MyRequests;