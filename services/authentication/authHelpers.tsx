import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';
import { saveUser } from '../store/store';

//Check if email is valid
export const validateEmail = (email: string): boolean => {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
};

//Check if password contains at least 6 chars, 1 uppercase letter and 1 numeber
export const validatePassword = (password: string): boolean => {
  const re = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
  return re.test(password);
};

//Generate token with random chars and nums
export const generateToken = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

//Check if pass is empty
export const isPasswordEmpty = (pass: string) => pass.trim().length === 0;

export const handleBiometricLogin = async (
  email: string,
  password: string,
  navigation: any,
) => {
  // Normal login with credentials
  if (email && password) {
    if (!validateEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (isPasswordEmpty(password)) {
      Alert.alert('Invalid Password', 'Password cannot be empty.');
      return;
    }

    const storedUser = await AsyncStorage.getItem('user');
    if (!storedUser) {
      Alert.alert('No Account Found', 'Please sign up first.');
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.email !== email) {
      Alert.alert('Login Failed', 'Incorrect email.');
      return;
    } else if (parsedUser.password !== password) {
      Alert.alert('Login Failed', 'Incorrect password.');
      return;
    }

    await Keychain.setGenericPassword(email, password, {
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
      authenticationPrompt: {
        title: 'Enable Face ID Login?',
      },
    });

    navigation.replace('Home');
    return;
  }

  // Biometric login when no credentials entered
  try {
    const credentials = await Keychain.getGenericPassword({
      authenticationPrompt: {
        title: 'Login with Face ID',
        cancel: 'Cancel',
      },
    });

    console.log("credentials simona ", credentials);
    

    if (credentials) {
      const storedUser = await AsyncStorage.getItem('user');
      const parsedUser = storedUser ? JSON.parse(storedUser) : null;

      if (parsedUser?.email === credentials.username) {
        navigation.replace('Home');
      } else {
        Alert.alert('Login Failed', 'Stored credentials mismatch.');
      }
    } else {
       Alert.alert('Login Failed', 'No account found.');
    }
  } catch (error) {
    console.log('Biometric login error', error);
    Alert.alert('Biometric Login Failed', 'Could not authenticate.');
  }
};

  export const handleSignUp = async (email: string, password: string, confirmPassword: string, navigation: any) => {
    if (!validateEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (!validatePassword(password)) {
      Alert.alert(
        'Invalid Password',
        'Password must be at least 6 characters long, include a number and an uppercase letter.',
      );
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Passwords do not match.');
      return;
    }

    const token = generateToken();
    await saveUser(email, password, token);

    try {
      await Keychain.setGenericPassword(email, password, {
        accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
      });
      console.log('Credentials saved with Face ID / Touch ID');
    } catch (error) {
      console.log('Keychain error:', error);
    }

    navigation.navigate('Home');
  };
