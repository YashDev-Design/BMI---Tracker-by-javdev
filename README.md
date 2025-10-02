# BMI Tracker App

A simple and intuitive BMI (Body Mass Index) Tracker application built with React Native and Expo. This app allows users to calculate their BMI, track their progress over time, and maintain a healthy lifestyle.

## Features

- Calculate BMI based on height and weight inputs.
- View BMI category and health advice.
- Track BMI history with date and time.
- User-friendly and responsive design.
- Data persistence using local storage.

## Tech Stack

- React Native
- Expo
- React Navigation
- AsyncStorage for data persistence

## Project Structure

```
/app
  /components      # Reusable UI components
  /screens        # App screens (Home, History, etc.)
  /utils          # Utility functions (BMI calculation, storage helpers)
  App.js          # Entry point
```

## Getting Started

### Prerequisites

- Node.js and npm installed
- Expo CLI installed globally (`npm install -g expo-cli`)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/bmi-tracker.git
   cd bmi-tracker
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npx expo start
   ```

4. Run on your device or simulator using the Expo Go app or emulator.

## Screenshots

![Home Screen](./screenshots/home.png)  
_Home screen with BMI input and result_

![History Screen](./screenshots/history.png)  
_BMI history tracking screen_

## Flow

1. User inputs height and weight.
2. App calculates BMI and displays category.
3. User saves the result to history.
4. User can review past BMI records in the history screen.

## Author

Javeed quadri
[GitHub](https://github.com/javeedkhan) | [LinkedIn](https://linkedin.com/in/javeedkhan)
