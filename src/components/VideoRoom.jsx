import React, { useEffect, useMemo } from 'react';
import { useMeeting } from '@videosdk.live/react-sdk';
import ParticipantView from './ParticipantView';
import Controls from './Controls';

const VideoRoom = ({ meetingId, onLeave, roomBId, setRoomBId }) => {
    const { participants, join } = useMeeting({
        onMeetingLeft: () => {
            onLeave();
        },
    });

    useEffect(() => {
        join();
    }, []);

    const participantArray = useMemo(() => {
        return [...participants.keys()];
    }, [participants]);

    return (
        <div className="container">
            <div className="card">
                <h1>VideoSDK Room Switching</h1>

                <div className="room-info">
                    <p>Current Room: {meetingId}</p>
                    <p>Participants: {participantArray.length}</p>
                </div>

                {participantArray.length > 0 ? (
                    <div className="video-grid">
                        {participantArray.map((participantId) => (
                            <ParticipantView
                                key={participantId}
                                participantId={participantId}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="loading">
                        <div className="loader"></div>
                        <p>Connecting...</p>
                    </div>
                )}

                <Controls
                    roomBId={roomBId}
                    setRoomBId={setRoomBId}
                />

                <div className="card" style={{ marginTop: '20px', background: '#f5f5f5' }}>
                    <h2>How to Test:</h2>
                    <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
                        <li><strong>Normal Room Switching:</strong> Click "Switch to Room B" to move from Room A to Room B</li>
                        <li><strong>Media Relay:</strong> Click "Start Media Relay" to broadcast your stream to Room B while staying in Room A</li>
                        <li>Open multiple browser tabs to test with different participants</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default VideoRoom;
