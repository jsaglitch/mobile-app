import React, { useEffect } from 'react';
import {
    Image,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const SplashScreen = ({ goToLogin }: any) => {

  useEffect(() => {

    const timer = setTimeout(() => {
      goToLogin();
    }, 5000);

    return () => clearTimeout(timer);

  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.content}>

        {/* LOGO */}
        <Image
          source={require('../images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* APP NAME */}
        <Text style={styles.title}>
          NovaBank
        </Text>

        {/* SUBTITLE */}
        <Text style={styles.subtitle}>
          Secure Mobile Banking
        </Text>

        {/* LOADING */}
        <View style={styles.loaderContainer}>
          <View style={styles.loader} />
        </View>

      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  logo: {
    width: 180,
    height: 180,
    marginBottom: 30,
  },

  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 18,
    color: '#CBD5E1',
    marginTop: 12,
    marginBottom: 60,
  },

  loaderContainer: {
    width: 180,
    height: 6,
    backgroundColor: '#1E293B',
    borderRadius: 20,
    overflow: 'hidden',
  },

  loader: {
    width: '70%',
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 20,
  },

});