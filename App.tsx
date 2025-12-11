import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import BottomTabs from './components/navigation/BottomTabs';
import DayViewScreen from './screens/DayViewScreen';
import { EventsProvider } from './services/store/eventContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <EventsProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SignUp"
            component={SignupScreen}
            options={{ title: 'Sign Up', animation: 'fade' }}
          />
          <Stack.Screen
            name="Home"
            component={BottomTabs}
            options={{ headerShown: false, animation: 'fade' }}
          />
          <Stack.Screen
            name="Edit meeting"
            component={DayViewScreen}
            options={{ animation: 'fade' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </EventsProvider>
  );
}
