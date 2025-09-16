# Zegocloud Live Streaming App

## Overview

This is a React Native mobile application that enables live streaming functionality using Zegocloud's SDK. The app allows users to either host live streams or join as audience members. It features a simple three-screen interface: a home screen for role selection, a host screen for broadcasting, and an audience screen for viewing live streams.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React Native 0.73.6 with TypeScript support
- **Navigation**: React Navigation v6 with native stack navigator for seamless screen transitions
- **UI Components**: Custom styled components using React Native's StyleSheet API
- **Screen Structure**: Three-screen architecture (Home, Host, Audience) with centralized navigation

### Live Streaming Integration
- **Primary SDK**: Zegocloud UIKit Prebuilt Live Streaming for React Native v2.6.2
- **Core Engine**: Zego Express Engine React Native v3.14.5 for low-level streaming operations
- **Configuration**: Separate default configurations for host and audience roles
- **Authentication**: Environment-based app ID and app sign configuration

### State Management
- **Navigation State**: Managed by React Navigation's built-in state management
- **User Identity**: Random generation of user IDs and usernames for testing purposes
- **Live Stream Identity**: Random generation of live IDs for stream identification

### Build System
- **Bundler**: Metro bundler with default React Native configuration
- **Babel Configuration**: Custom setup with inline environment variable transformation
- **Environment Variables**: ZEGOCLOUD_APP_ID and ZEGOCLOUD_APP_SIGN injected at build time

### Development Tools
- **Linting**: ESLint with React Native configuration
- **Testing**: Jest test runner setup
- **Code Formatting**: Prettier for consistent code style
- **TypeScript**: Full TypeScript support with React Native types

## External Dependencies

### Core Streaming Services
- **Zegocloud**: Primary live streaming service provider requiring app ID and app sign credentials
- **Zego Express Engine**: Low-level WebRTC engine for real-time communication

### Navigation and UI
- **React Navigation**: Native stack navigator for iOS and Android navigation patterns
- **React Native Safe Area Context**: Safe area handling for modern device screen layouts
- **React Native Screens**: Native screen management for performance optimization

### Development Dependencies
- **Babel Ecosystem**: Core transformer with React Native preset and environment variable plugin
- **Metro**: React Native's bundler and development server
- **Testing Suite**: Jest for unit testing with React Test Renderer

### Environment Configuration
- Environment variables required:
  - `ZEGOCLOUD_APP_ID`: Numeric application identifier from Zegocloud console
  - `ZEGOCLOUD_APP_SIGN`: Authentication signature from Zegocloud console