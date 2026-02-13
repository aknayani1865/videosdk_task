import React, { useState } from 'react';
import { getToken, createRoom } from '../utils/api';

const JoinRoom = ({ onJoinRoom }) => {
    const [participantName, setParticipantName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleJoinRoomA = async (e) => {
        e.preventDefault();

        if (!participantName.trim()) {
            setError('Please enter your name');
            return;
        }

        try {
            setLoading(true);
            setError('');

            // Get token
            const token = await getToken();

            // Create Room A
            const roomAId = await createRoom();

            // Join the room
            onJoinRoom({
                meetingId: roomAId,
                participantName: participantName.trim(),
                token: token,
            });
        } catch (err) {
            console.error('Error joining room:', err);
            setError('Failed to join room. Please check your API credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h1>VideoSDK Room Switching Demo</h1>
                <p>Enter your name to join Room A</p>

                <form onSubmit={handleJoinRoomA}>
                    <div className="form-group">
                        <label>Your Name:</label>
                        <input
                            type="text"
                            value={participantName}
                            onChange={(e) => setParticipantName(e.target.value)}
                            placeholder="Enter your name"
                            disabled={loading}
                        />
                    </div>

                    {error && (
                        <div className="status-message status-error">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={loading}
                    >
                        {loading ? 'Joining...' : 'Join Room A'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default JoinRoom;
