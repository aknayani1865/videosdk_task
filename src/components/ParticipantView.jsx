import React, { useEffect, useRef } from 'react';
import { useParticipant } from '@videosdk.live/react-sdk';

const ParticipantView = ({ participantId }) => {
    const {
        webcamStream,
        micStream,
        webcamOn,
        micOn,
        isLocal,
        displayName
    } = useParticipant(participantId);

    const videoRef = useRef(null);
    const audioRef = useRef(null);

    // Set up webcam stream
    useEffect(() => {
        if (videoRef.current && webcamStream) {
            const mediaStream = new MediaStream();
            mediaStream.addTrack(webcamStream.track);
            videoRef.current.srcObject = mediaStream;
            videoRef.current.play().catch(err => console.error('Error playing video:', err));
        }
    }, [webcamStream]);

    // Set up audio stream (only for remote participants)
    useEffect(() => {
        if (audioRef.current && micStream && !isLocal) {
            const mediaStream = new MediaStream();
            mediaStream.addTrack(micStream.track);
            audioRef.current.srcObject = mediaStream;
            audioRef.current.play().catch(err => console.error('Error playing audio:', err));
        }
    }, [micStream, isLocal]);

    return (
        <div className="participant-video">
            {webcamOn ? (
                <video ref={videoRef} autoPlay muted={isLocal} />
            ) : (
                <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%)',
                    fontSize: '4rem',
                    color: 'white'
                }}>
                    {displayName?.charAt(0)?.toUpperCase() || 'P'}
                </div>
            )}

            {!isLocal && <audio ref={audioRef} autoPlay />}

            <div className="participant-info">
                <span className="participant-name">
                    {displayName || participantId} {isLocal && '(You)'}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {micOn ? '🎤' : '🔇'}
                    {webcamOn ? '📹' : '📷'}
                </div>
            </div>
        </div>
    );
};

export default ParticipantView;
