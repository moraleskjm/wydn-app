import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../services/api';
import '../styles/CreateEvent.css';

function CreateEvent() {
    const [form, setForm] = useState({
        title: '',
        description: '',
        location: '',
        dateTime: '',
        maxAttendees: '',
        isPublic: true,
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setForm({ ...form, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createEvent({
                ...form,
                hostId: parseInt(userId),
                maxAttendees: parseInt(form.maxAttendees),
            });
            navigate('/');
        } catch (err) {
            setError('Failed to create event. Try again.');
        }
    };

    return (
        <div className="create-event-container">
            <h2>Post a Hangout 👊</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <input
                    name="title"
                    placeholder="What are you doing?"
                    onChange={handleChange}
                    required
                />
                <textarea
                    name="description"
                    placeholder="Give some details..."
                    onChange={handleChange}
                    rows={3}
                />
                <input
                    name="location"
                    placeholder="Where at?"
                    onChange={handleChange}
                    required
                />
                <input
                    name="dateTime"
                    type="datetime-local"
                    onChange={handleChange}
                    required
                />
                <input
                    name="maxAttendees"
                    type="number"
                    placeholder="Max people?"
                    onChange={handleChange}
                    required
                />
                <label className="checkbox-label">
                    <input
                        name="isPublic"
                        type="checkbox"
                        checked={form.isPublic}
                        onChange={handleChange}
                    />
                    Make this public
                </label>
                <button type="submit">Post It 🚀</button>
            </form>
        </div>
    );
}

export default CreateEvent;