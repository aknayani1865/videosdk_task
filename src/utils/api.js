const API_BASE_URL = 'https://api.videosdk.live/v2';

// Helper function to generate JWT token from API key and secret
const generateJWTToken = async () => {
  const apiKey = import.meta.env.VITE_VIDEOSDK_API_KEY;
  const apiSecret = import.meta.env.VITE_VIDEOSDK_API_SECRET;

  if (!apiKey || !apiSecret) {
    throw new Error('VideoSDK API credentials not found. Please set VITE_VIDEOSDK_API_KEY and VITE_VIDEOSDK_API_SECRET in .env file');
  }

  // For production, generate JWT on backend
  // This is a client-side approach using browser crypto API
  try {
    const encoder = new TextEncoder();
    
    // Create JWT header and payload
    const header = {
      alg: 'HS256',
      typ: 'JWT'
    };
    
    const payload = {
      apikey: apiKey,
      permissions: ['allow_join', 'allow_mod'],
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 24 * 3600 // 24 hours
    };
    
    // Encode header and payload
    const base64UrlEncode = (str) => {
      return btoa(str)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
    };
    
    const headerEncoded = base64UrlEncode(JSON.stringify(header));
    const payloadEncoded = base64UrlEncode(JSON.stringify(payload));
    
    // Create signature using Web Crypto API
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(apiSecret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    
    const signature = await crypto.subtle.sign(
      'HMAC',
      key,
      encoder.encode(`${headerEncoded}.${payloadEncoded}`)
    );
    
    const signatureEncoded = base64UrlEncode(
      String.fromCharCode(...new Uint8Array(signature))
    );
    
    return `${headerEncoded}.${payloadEncoded}.${signatureEncoded}`;
  } catch (error) {
    console.error('Error generating JWT token:', error);
    // Fallback: just use API key
    return apiKey;
  }
};

// Create a new room
export const createRoom = async () => {
  try {
    const token = await generateJWTToken();
    
    const response = await fetch(`${API_BASE_URL}/rooms`, {
      method: 'POST',
      headers: {
        'authorization': token,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('API Error:', errorData);
      throw new Error(`Failed to create room: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.roomId;
  } catch (error) {
    console.error('Error creating room:', error);
    throw error;
  }
};

// Validate if a room exists
export const validateRoom = async (roomId) => {
  try {
    const token = await generateJWTToken();
    
    const response = await fetch(`${API_BASE_URL}/rooms/validate/${roomId}`, {
      method: 'GET',
      headers: {
        'authorization': token,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    return data.roomId === roomId;
  } catch (error) {
    console.error('Error validating room:', error);
    return true; // Assume valid for demo
  }
};

// Get authentication token for VideoSDK MeetingProvider
export const getToken = async () => {
  return await generateJWTToken();
};
