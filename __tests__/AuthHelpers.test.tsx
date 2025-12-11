import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';
import { Alert } from 'react-native';
import {
  validateEmail,
  validatePassword,
  isPasswordEmpty,
  generateToken,
  handleBiometricLogin,
  handleSignUp,
} from '../services/authentication/authHelpers';

jest.mock('@react-native-async-storage/async-storage');
jest.mock('react-native-keychain');
jest.mock('../services/store/store', () => ({
  saveUser: jest.fn(),
}));

jest.spyOn(Alert, 'alert').mockImplementation(() => {});
const mockNavigation = { replace: jest.fn(), navigate: jest.fn() };

describe('Auth functions', () => {
  test('validateEmail returns true for valid email', () => {
    expect(validateEmail('test@example.com')).toBe(true);
  });

  test('validateEmail returns false for invalid email', () => {
    expect(validateEmail('invalidemail')).toBe(false);
  });

  test('validatePassword validates correct format', () => {
    expect(validatePassword('Pass123')).toBe(true);
  });

  test('validatePassword rejects invalid password', () => {
    expect(validatePassword('abc')).toBe(false);
  });


  test('isPasswordEmpty correctly detects empty', () => {
    expect(isPasswordEmpty('   ')).toBe(true);
  });

  test('isPasswordEmpty returns false for non-empty', () => {
    expect(isPasswordEmpty('hello')).toBe(false);
  });


  test('generateToken returns a non-empty string', () => {
    const token = generateToken();
    expect(typeof token).toBe('string');
    expect(token.length).toBeGreaterThan(5);
  });


  test('handleBiometricLogin shows alert for invalid email', async () => {
    await handleBiometricLogin('bademail', 'Pass123', mockNavigation);
    expect(Alert.alert).toHaveBeenCalledWith(
      'Invalid Email',
      expect.any(String),
    );
  });

  test('handleBiometricLogin shows alert when user not found', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

    await handleBiometricLogin('test@test.com', 'Pass123', mockNavigation);
    expect(Alert.alert).toHaveBeenCalledWith(
      'No Account Found',
      expect.any(String),
    );
  });

  test('handleBiometricLogin logs in and navigates to Home', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify({ email: 'test@test.com', password: 'Pass123' }),
    );
    (Keychain.setGenericPassword as jest.Mock).mockResolvedValue(true);

    await handleBiometricLogin('test@test.com', 'Pass123', mockNavigation);
    expect(mockNavigation.replace).toHaveBeenCalledWith('Home');
  });

  test('handleSignUp rejects invalid email', async () => {
    await handleSignUp('bademail', 'Pass123', 'Pass123', mockNavigation);
    expect(Alert.alert).toHaveBeenCalledWith(
      'Invalid Email',
      expect.any(String),
    );
  });
});
