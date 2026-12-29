# Expo CLI connection troubleshooting

- For LAN mode, keep the phone and development PC on the same Wi-Fi network. Start Metro with `npx --no-install expo start -c`.
- If LAN mode cannot connect, try tunnel mode with `npx --no-install expo start --tunnel`.
- Make sure Windows Firewall allows Node.js to accept connections on private networks.
- If Expo Go shows “Cannot connect to Expo CLI,” reload Expo Go (shake the device and choose **Reload**) or restart the development server.
