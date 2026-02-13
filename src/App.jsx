import React, { useState, useEffect } from 'react';
import { MeetingProvider } from '@videosdk.live/react-sdk';
import JoinRoom from './components/JoinRoom';
import VideoRoom from './components/VideoRoom';

function App() {
    const [meetingConfig, setMeetingConfig] = useState(null);
    const [roomBId, setRoomBId] = useState(null);

    const handleJoinRoom = (config) => {
        setMeetingConfig(config);
    };

    const handleLeaveRoom = () => {
        setMeetingConfig(null);
        setRoomBId(null);
    };

    return (
        <div className="App">
            {!meetingConfig ? (
                <JoinRoom onJoinRoom={handleJoinRoom} />
            ) : (
                <MeetingProvider
                    config={{
                        meetingId: meetingConfig.meetingId,
                        micEnabled: true,
                        webcamEnabled: true,
                        name: meetingConfig.participantName,
                    }}
                    token={meetingConfig.token}
                    joinWithoutUserInteraction={false}
                >
                    <VideoRoom
                        meetingId={meetingConfig.meetingId}
                        onLeave={handleLeaveRoom}
                        roomBId={roomBId}
                        setRoomBId={setRoomBId}
                    />
                </MeetingProvider>
            )}
        </div>
    );
}

export default App;
