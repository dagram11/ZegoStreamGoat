module.exports = {
  presets: ['@react-native/babel-preset'],
  plugins: [
    ['babel-plugin-transform-inline-environment-variables', {
      include: ['ZEGOCLOUD_APP_ID', 'ZEGOCLOUD_APP_SIGN']
    }]
  ],
};