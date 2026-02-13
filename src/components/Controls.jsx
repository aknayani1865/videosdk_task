import React, { useState } from 'react';
import { useMeeting } from '@videosdk.live/react-sdk';
import { createRoom, getToken } from '../utils/api';

const Controls = ({ roomBId, setRoomBId }) => {
    const {
        leave,
        toggleMic,
        toggleWebcam,
        switchTo,
        requestMediaRelay,
        stopMediaRelay,
    } = useMeeting();

    const [micOn, setMicOn] = useState(true);
    const [webcamOn, setWebcamOn] = useState(true);
    const [isRelaying, setIsRelaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    const showMessage = (msg) => {
        setStatusMessage(msg);
        setTimeout(() => setStatusMessage(''), 3000);
    };

    // Toggle mic
    const handleMicToggle = () => {
        toggleMic();
        setMicOn(prev => !prev);
    };

    // Toggle webcam
    const handleWebcamToggle = () => {
        toggleWebcam();
        setWebcamOn(prev => !prev);
    };

    // Switch to Room B using native switchTo method
    const handleSwitchRoom = async () => {
        try {
            setLoading(true);
            let targetRoomId = roomBId;

            // Create Room B if it doesn't exist
            if (!targetRoomId) {
                showMessage('Creating Room B...');
                targetRoomId = await createRoom();
                setRoomBId(targetRoomId);
            }

            showMessage('Switching to Room B...');
            const token = await getToken();

            // Use native switchTo method
            await switchTo({
                meetingId: targetRoomId,
                token: token
            });

            showMessage('Switched to Room B!');
        } catch (error) {
            console.error('Error switching room:', error);
            showMessage('Failed to switch room');
        } finally {
            setLoading(false);
        }
    };

    // Start Media Relay
    const handleStartRelay = async () => {
        try {
            setLoading(true);
            let targetRoomId = roomBId;

            // Create Room B if it doesn't exist
            if (!targetRoomId) {
                showMessage('Creating Room B...');
                targetRoomId = await createRoom();
                setRoomBId(targetRoomId);
            }

            showMessage('Starting Media Relay...');
            const token = await getToken();

            await requestMediaRelay({
                destinationMeetingId: targetRoomId,
                token: token,
                kinds: ['video', 'audio']
            });

            setIsRelaying(true);
            showMessage('Media Relay started to Room B');
        } catch (error) {
            console.error('Error starting media relay:', error);
            showMessage('Failed to start media relay');
        } finally {
            setLoading(false);
        }
    };

    // Stop Media Relay
    const handleStopRelay = async () => {
        try {
            setLoading(true);

            if (roomBId) {
                await stopMediaRelay({
                    destinationMeetingId: roomBId
                });
            }

            setIsRelaying(false);
            showMessage('Media Relay stopped');
        } catch (error) {
            console.error('Error stopping media relay:', error);
            showMessage('Failed to stop media relay');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {statusMessage && (
                <div className="status-message status-info">
                    {statusMessage}
                </div>
            )}

            <div className="controls">
                <button
                    className={`btn-primary ${!micOn ? 'btn-danger' : ''}`}
                    onClick={handleMicToggle}
                    disabled={loading}
                >
                    {micOn ? 'Mute Mic' : 'Unmute Mic'}
                </button>

                <button
                    className={`btn-primary ${!webcamOn ? 'btn-danger' : ''}`}
                    onClick={handleWebcamToggle}
                    disabled={loading}
                >
                    {webcamOn ? 'Stop Camera' : 'Start Camera'}
                </button>

                <button
                    className="btn-success"
                    onClick={handleSwitchRoom}
                    disabled={loading}
                >
                    Switch to Room B
                </button>

                {!isRelaying ? (
                    <button
                        className="btn-secondary"
                        onClick={handleStartRelay}
                        disabled={loading}
                    >
                        Start Media Relay
                    </button>
                ) : (
                    <button
                        className="btn-danger"
                        onClick={handleStopRelay}
                        disabled={loading}
                    >
                        Stop Media Relay
                    </button>
                )}

                <button
                    className="btn-danger"
                    onClick={leave}
                    disabled={loading}
                >
                    Leave Room
                </button>
            </div>

            {isRelaying && (
                <div className="status-message status-success">
                    ✓ Media Relay Active - Your stream is visible in Room B
                </div>
            )}
        </div>
    );
};

export default Controls;
