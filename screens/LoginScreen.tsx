import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { handleBiometricLogin } from '../services/authentication/authHelpers';

const LoginScreen = () => {
  const navigation: any = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Image
          source={require('../assets/meetings_logo.jpg')}
          style={{ width: 350, height: 150 }}
        />
        <View>
          <Text style={styles.title}>Log in</Text>
          <Text style={styles.description}>
            Login to your account to access your meetings
          </Text>
        </View>
        <InputField
          placeholder="Email"
          onChangeText={email => setEmail(email)}
        />
        <InputField
          placeholder="Password"
          secureTextEntry={true}
          onChangeText={password => setPassword(password)}
        />

        <CustomButton
          testID={'login-button'}
          buttonName="Log in"
          onPress={() => handleBiometricLogin(email, password, navigation)}
        />

        <View style={styles.inlineTextContainer}>
          <Text>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signUpText}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    paddingBottom: 5,
  },
  description: {
    fontSize: 14,
    paddingBottom: 15,
  },
  button: {
    backgroundColor: '#206CBE',
    height: 40,
  },
  textButtonColor: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    letterSpacing: 2,
  },
  inlineTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  signUpText: {
    color: '#206CBE',
    fontWeight: 'bold',
  },
});

export default LoginScreen;
