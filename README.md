# Hospital Management System

A modern, cross-platform hospital management system built with React Native and Expo. This application streamlines hospital operations, including patient management, appointments, billing, emergency alerts, prescriptions, room assignments, and more.

## Features

- **Patient Management:** Add, view, and manage patient records.
- **Appointments:** Schedule and track appointments for patients and doctors.
- **Billing:** Manage billing and payment records efficiently.
- **Emergency Alerts:** Handle emergency cases and send alerts.
- **Prescriptions:** Create and manage patient prescriptions.
- **Room Management:** Assign and manage hospital rooms.
- **Settings:** Configure system preferences and user settings.

## Project Structure

```
app/
  (tabs)/           # Main app tabs (appointments, billing, emergency, etc.)
  _layout.tsx       # App layout
  index.tsx         # App entry point
components/         # Reusable UI components
contexts/           # React context providers (Auth, Data)
hooks/              # Custom React hooks
types/              # TypeScript type definitions
assets/             # Images and static assets
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/usmanali804/Hospital-Managment-System.git
   cd Hospital-Managment-System
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npx expo start
   ```

### Running on Device/Emulator
- Use the Expo Go app on your mobile device or an emulator to preview the app.

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License
This project is licensed under the MIT License.
