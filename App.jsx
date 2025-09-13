import React from 'react';
import { AuthProvider } from './src/auth/AuthContext';
import RootNavigation from './src/navigation/RootNavigation';
import { Provider } from 'react-redux';
import { store } from './src/features/store/store';

export default function App() {
  return (
    <Provider store={store}>
    <AuthProvider>
      <RootNavigation />
    </AuthProvider>
    </Provider>

  );
}
