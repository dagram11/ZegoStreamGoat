// ZEGOCLOUD credentials from environment variables
export const appID = parseInt(process.env.ZEGOCLOUD_APP_ID || '0', 10);
export const appSign = process.env.ZEGOCLOUD_APP_SIGN || '';

// Validation check for credentials
if (appID === 0 || !appSign) {
  console.error('❌ ZEGOCLOUD credentials not properly configured!');
  console.error('Please check your ZEGOCLOUD_APP_ID and ZEGOCLOUD_APP_SIGN environment variables');
} else {
  console.log('✅ ZEGOCLOUD credentials loaded successfully');
}

// Generate a random user ID for testing
export const userID = String(Math.floor(Math.random() * 10000));
export const userName = `user_${userID}`;

// Generate a random live ID for testing
export const liveID = String(Math.floor(Math.random() * 10000));