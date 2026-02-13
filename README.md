# VideoSDK Room Switching Demo

A React application demonstrating room switching functionality using VideoSDK.

## Objective

Implement the ability to switch a participant from Room A to Room B seamlessly, maintaining audio/video continuity using VideoSDK's existing methods and Media Relay feature.

## Features

### 1. Normal Room Switching
- Switch participant from Room A to Room B
- Maintains audio/video continuity
- Uses leave and rejoin approach

### 2. Media Relay
- Relay audio and video from one room to another
- Participant stays in original room while media is broadcast to destination room
- Control to start/stop relay

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- VideoSDK API credentials from [https://app.videosdk.live/api-keys](https://app.videosdk.live/api-keys)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   
   Create `.env` file:
   ```bash
   cp .env.example .env
   ```

   Add your credentials to `.env`:
   ```env
   VITE_VIDEOSDK_API_KEY=your_api_key_here
   VITE_VIDEOSDK_API_SECRET=your_api_secret_here
   ```

3. **Run the application:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## How Room Switching is Implemented

### Method 1: Normal Room Switching

**Implementation:**
```javascript
const handleSwitchRoom = async () => {
  // Create Room B if doesn't exist
  const targetRoomId = await createRoom();
  
  // Get fresh token
  const token = await getToken();
  
  // Update app state with new room config
  onSwitchRoom({
    meetingId: targetRoomId,
    token: token
  });
  
  // Leave current room
  leave();
};
```

**Flow:**
1. User clicks "Switch to Room B" button
2. Application creates Room B if it doesn't exist
3. Generates new JWT authentication token
4. Leaves current meeting (Room A)
5. Application re-renders with new room ID
6. User automatically joins Room B

**Note:** Since `switchTo()` method is not available in VideoSDK React SDK v0.1.93, this implementation uses a fallback approach with leave and rejoin.

### Method 2: Media Relay

**Implementation:**
```javascript
const handleStartRelay = async () => {
  // Create Room B if doesn't exist
  const targetRoomId = await createRoom();
  
  // Get token
  const token = await getToken();
  
  // Request media relay
  await requestMediaRelay({
    destinationMeetingId: targetRoomId,
    token: token,
    kinds: ['video', 'audio']
  });
};

const handleStopRelay = async () => {
  await stopMediaRelay({
    destinationMeetingId: roomBId
  });
};
```

**Flow:**
1. User clicks "Start Media Relay"
2. Application creates Room B if needed
3. Calls `requestMediaRelay()` with destination room ID
4. User's audio and video streams to Room B
5. User remains in Room A
6. User can stop relay anytime with "Stop Media Relay"

## Media Relay Usage

**What is Media Relay?**
Media Relay allows a participant to broadcast their audio/video to another room while staying in their current room.

**When to use it:**
- Guest appearances in another meeting
- Broadcasting to multiple rooms simultaneously
- Cross-room presentations

**Difference from Normal Switching:**
- Normal Switching: Participant moves from Room A to Room B (leaves A completely)
- Media Relay: Participant stays in Room A, but their media also appears in Room B

## Limitations and Challenges

### Normal Room Switching

**Limitations:**
- Brief disconnection during room transition
- Cannot be in multiple rooms simultaneously
- Requires state management for room transition

**Challenges:**
- **SDK Method Availability:** `switchTo()` method not available in SDK v0.1.93
  - **Solution:** Implemented fallback using leave + rejoin pattern
- **Token Management:** Tokens need to be fresh for each room
  - **Solution:** Generate new JWT token before switching
- **Room Creation:** Destination room must exist
  - **Solution:** Create Room B automatically if it doesn't exist

### Media Relay

**Limitations:**
- Higher bandwidth consumption (streaming to multiple rooms)
- One-way communication only
- Cannot interact with destination room participants

**Challenges:**
- **Bandwidth:** Requires stable connection for multiple streams
  - **Solution:** Relay only necessary media kinds (video/audio)
- **Room Requirement:** Destination room must exist before relay
  - **Solution:** Automatically create Room B before starting relay
- **State Tracking:** Need to track active relay status
  - **Solution:** Use React state to manage relay status

## Differences Between Methods

| Aspect | Normal Switching | Media Relay |
|--------|------------------|-------------|
| **Participant Location** | Moves to new room | Stays in current room |
| **Visibility** | Only in new room | In both rooms |
| **Bandwidth** | Single connection | Multiple connections |
| **Interaction** | Full interaction in new room | No interaction with destination |
| **Use Case** | Permanent move | Temporary broadcast |

## Technologies Used

- React 18.3.1
- Vite 6.0.5  
- VideoSDK React SDK 0.1.93

## VideoSDK APIs Used

- `useMeeting()` - Meeting controls and state
- `useParticipant()` - Participant streams and info
- `join()` - Join meeting
- `leave()` - Leave meeting
- `toggleMic()` - Toggle microphone
- `toggleWebcam()` - Toggle camera
- `requestMediaRelay()` - Start media relay
- `stopMediaRelay()` - Stop media relay

## Testing

### Test Normal Room Switching:
1. Open Tab 1, enter name, click "Join Room A"
2. Open Tab 2 with different name, join Room A
3. In Tab 1, click "Switch to Room B"
4. Tab 1 participant moves to Room B
5. Open Tab 3 and note Room B ID to verify

### Test Media Relay:
1. Open Tab 1, join Room A
2. Open Tab 2, join Room A  
3. In Tab 1, click "Start Media Relay"
4. Open Tab 3, manually join Room B (use Room B ID shown)
5. Tab 3 should see Tab 1's video/audio
6. Tab 1 still sees Tab 2 in Room A

## License

MIT
