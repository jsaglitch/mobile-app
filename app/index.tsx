import React, { useState } from 'react';

import HomeScreen from '../src/screens/HomeScreen';
import LoginScreen from '../src/screens/LoginScreen';
import RegisterScreen from '../src/screens/RegisterScreen';
import SplashScreen from '../src/screens/SplashScreen';

export default function Index() {

  const [screen, setScreen] = useState('splash');

  return (
    <>
      {screen === 'splash' && (
        <SplashScreen
          goToLogin={() => setScreen('login')}
        />
      )}

      {screen === 'login' && (
        <LoginScreen
          goToRegister={() => setScreen('register')}
          goToHome={() => setScreen('home')}
        />
      )}

      {screen === 'register' && (
        <RegisterScreen
          goToLogin={() => setScreen('login')}
        />
      )}

      {screen === 'home' && (
        <HomeScreen />
      )}
    </>
  );
}