import React from 'react';
import renderer from 'react-test-renderer';
import LoginScreen from '../screens/LoginScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { render, fireEvent } from '@testing-library/react-native';
import { handleBiometricLogin } from '../services/authentication/authHelpers';

const mockNavigate = jest.fn();
const mockReplace = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    replace: mockReplace,
  }),
}));

jest.mock('../services/authentication/authHelpers', () => ({
  handleBiometricLogin: jest.fn(),
}));

describe('LoginScreen', () => {
  test('renders login screen correctly', () => {
    const { getAllByText, getByPlaceholderText } = render(<LoginScreen />);

    expect(getAllByText('Log in').length).toBeGreaterThan(0);

    expect(
      getAllByText('Login to your account to access your meetings'),
    ).toBeTruthy();

    expect(getByPlaceholderText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
  });

  test('allows user to type email and password', () => {
    const { getByPlaceholderText } = render(<LoginScreen />);

    const emailInput = getByPlaceholderText('Email');
    const passwordInput = getByPlaceholderText('Password');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'Pass123');

    expect(emailInput.props.onChangeText).toBeTruthy();
    expect(passwordInput.props.onChangeText).toBeTruthy();
  });

  test('calls handleBiometricLogin when Log in button is pressed', () => {
    const { getByTestId, getByPlaceholderText } = render(<LoginScreen />);

    const emailInput = getByPlaceholderText('Email');
    const passwordInput = getByPlaceholderText('Password');

    const loginButton = getByTestId('login-button');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'Pass123');

    fireEvent.press(loginButton);

    expect(handleBiometricLogin).toHaveBeenCalledWith(
      'test@example.com',
      'Pass123',
      expect.any(Object),
    );
  });
});
