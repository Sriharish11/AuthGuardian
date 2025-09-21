# AuthGuardian - 2FA Manager

A secure and user-friendly React Native/Expo 2FA authenticator app that generates Time-based One-Time Passwords (TOTP) for your online accounts.

## Features

- ✅ **TOTP Code Generation**: RFC 6238 compliant 2FA authentication codes
- ✅ **QR Code Scanner**: Easy account setup by scanning QR codes
- ✅ **Account Management**: Add, edit, and delete 2FA accounts
- ✅ **Real-time Countdown**: 30-second countdown timers for code validity
- ✅ **Secure Storage**: Local encrypted storage of account data
- ✅ **Professional UI**: Clean, modern design with green shield branding
- ✅ **Cross-platform**: Works on both Android and iOS

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation 6
- **State Management**: React Context
- **Crypto**: RFC-compliant TOTP implementation
- **Storage**: Expo SecureStore
- **Camera**: Expo Camera for QR scanning

## Project Structure

```
AuthGuardian/
├── src/
│   ├── components/     # Reusable UI components
│   ├── screens/        # App screens
│   ├── navigation/     # Navigation configuration
│   ├── utils/          # TOTP utilities and helpers
│   └── types/          # TypeScript type definitions
├── assets/             # App icons and images
├── android/            # Android native code
└── ios/                # iOS native code (when needed)
```

## Key Components

- **HomeScreen**: Main dashboard with account list
- **AddAccountScreen**: Manual account addition
- **QRScannerScreen**: QR code scanning for account setup
- **AccountCard**: Individual account display with TOTP codes
- **TOTP Generator**: RFC 6238 compliant algorithm implementation

## Development

This project uses:
- Expo SDK 52
- React Native with TypeScript
- EAS Build for deployment

## Deployment

- **Development**: Use Expo Go for instant testing
- **Production**: EAS Build generates native APK/IPA files
- **Export**: Web-compatible bundle available for online APK builders

## Security

- TOTP algorithm follows RFC 6238 specification
- Account data stored securely using Expo SecureStore
- No network communication for code generation
- Local-only processing for maximum security

## License

Private project - All rights reserved

---

Built with ❤️ using React Native and Expo