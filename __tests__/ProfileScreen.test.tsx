import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ProfileScreen from '../screens/ProfileScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

const mockReset = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    reset: mockReset,
  }),
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
}));

describe('ProfileScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders user email from AsyncStorage', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify({ email: 'test@example.com' })
    );

    const { getByText } = render(<ProfileScreen />);

    await waitFor(() => {
      expect(getByText('test@example.com')).toBeTruthy();
    });
  });

  test('renders empty email if no user is stored', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

    const { queryByText } = render(<ProfileScreen />);

    await waitFor(() => {
      expect(queryByText('test@example.com')).toBeNull();
    });
  });

  test('calls navigation.reset when Logout button is pressed', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify({ email: 'test@example.com' })
    );

    const { getByTestId } = render(<ProfileScreen />);

    const logoutButton = getByTestId('login-button');
    fireEvent.press(logoutButton);

    expect(mockReset).toHaveBeenCalledWith({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  });
});
