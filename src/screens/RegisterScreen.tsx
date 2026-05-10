import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const RegisterScreen = ({ goToLogin }: any) => {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobilePhone, setMobilePhone] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    console.log('Sign Up pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.bankName}>NovaBank</Text>

        <Text style={styles.subtitle}>
          Create your account
        </Text>
      </View>

      {/* CARD */}
      <View style={styles.card}>

        <ScrollView showsVerticalScrollIndicator={false}>

          <Text style={styles.title}>Register</Text>

          {/* FIRSTNAME */}
          <Text style={styles.label}>Firstname</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your firstname"
            placeholderTextColor="#94A3B8"
            value={firstName}
            onChangeText={setFirstName}
          />

          {/* LASTNAME */}
          <Text style={styles.label}>Lastname</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your lastname"
            placeholderTextColor="#94A3B8"
            value={lastName}
            onChangeText={setLastName}
          />

          {/* MOBILE PHONE */}
          <Text style={styles.label}>Mobile Phone</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your mobile phone"
            placeholderTextColor="#94A3B8"
            keyboardType="phone-pad"
            value={mobilePhone}
            onChangeText={setMobilePhone}
          />

          {/* ADDRESS */}
          <Text style={styles.label}>Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your address"
            placeholderTextColor="#94A3B8"
            value={address}
            onChangeText={setAddress}
          />

          {/* COUNTRY */}
          <Text style={styles.label}>Country</Text>

          <TextInput
            style={styles.input}
            placeholder="Select your country"
            placeholderTextColor="#94A3B8"
            value={country}
            onChangeText={setCountry}
          />

          {/* EMAIL */}
          <Text style={styles.label}>Email</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          {/* PASSWORD */}
          <Text style={styles.label}>Password</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#94A3B8"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {/* SIGN UP BUTTON */}
          <TouchableOpacity
            style={styles.signUpButton}
            onPress={handleSignUp}
          >
            <Text style={styles.signUpButtonText}>
              Sign Up
            </Text>
          </TouchableOpacity>

          {/* GO TO LOGIN */}
          <TouchableOpacity onPress={goToLogin}>
            <Text style={styles.loginText}>
              I already have an account
            </Text>
          </TouchableOpacity>

        </ScrollView>

      </View>
    </SafeAreaView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  header: {
    paddingHorizontal: 30,
    marginTop: 60,
    marginBottom: 30,
  },

  bankName: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  subtitle: {
    color: '#CBD5E1',
    marginTop: 10,
    fontSize: 16,
  },

  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 35,
  },

  label: {
    color: '#334155',
    fontSize: 15,
    marginBottom: 10,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    fontSize: 16,
    marginBottom: 22,
    color: '#0F172A',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  signUpButton: {
    backgroundColor: '#0F172A',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },

  signUpButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  loginText: {
    textAlign: 'center',
    marginTop: 28,
    marginBottom: 30,
    color: '#2563EB',
    fontSize: 15,
    fontWeight: '600',
  },

});