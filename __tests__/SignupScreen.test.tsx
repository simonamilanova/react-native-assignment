import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SignupScreen from '../screens/SignupScreen';
import { handleSignUp } from '../services/authentication/authHelpers';

const mockNavigate = jest.fn();
const mockReplace = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    replace: mockReplace,
  }),
}));

jest.mock('../services/authentication/authHelpers', () => ({
  handleSignUp: jest.fn(),
}));

describe('SignupScreen', () => {
  test('renders all inputs and button', () => {
    const { getByPlaceholderText, getByTestId, getByText } = render(
      <SignupScreen />
    );

    expect(getByText('Sign Up')).toBeTruthy();
    expect(getByText('Please enter your details')).toBeTruthy();

    expect(getByPlaceholderText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
    expect(getByPlaceholderText('Confirm Password')).toBeTruthy();

    expect(getByTestId('signup-button')).toBeTruthy();
  });

  test('allows user to type in all input fields', () => {
    const { getByPlaceholderText } = render(<SignupScreen />);

    const emailInput = getByPlaceholderText('Email');
    const passwordInput = getByPlaceholderText('Password');
    const confirmInput = getByPlaceholderText('Confirm Password');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'Pass123');
    fireEvent.changeText(confirmInput, 'Pass123');

    expect(emailInput.props.onChangeText).toBeTruthy();
    expect(passwordInput.props.onChangeText).toBeTruthy();
    expect(confirmInput.props.onChangeText).toBeTruthy();
  });

  test('calls handleSignUp with correct arguments on button press', () => {
    const { getByTestId, getByPlaceholderText } = render(<SignupScreen />);

    const emailInput = getByPlaceholderText('Email');
    const passwordInput = getByPlaceholderText('Password');
    const confirmInput = getByPlaceholderText('Confirm Password');
    const signupButton = getByTestId('signup-button');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'Pass123');
    fireEvent.changeText(confirmInput, 'Pass123');

    fireEvent.press(signupButton);

    expect(handleSignUp).toHaveBeenCalledWith(
      'test@example.com',
      'Pass123',
      'Pass123',
      expect.any(Object)
    );
  });
});
