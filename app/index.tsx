import React from 'react';
import { Redirect } from 'expo-router';

export default function Index() {
  // Always redirect to tabs since we removed authentication
  return <Redirect href="/(tabs)" />;
}