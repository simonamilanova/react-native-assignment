import { StyleSheet, Text, View } from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { useState } from 'react';
import { handleSignUp } from '../services/authentication/authHelpers';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignupScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigation: any = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
    <View>
      <Text style={styles.signupTitle}>Sign Up</Text>
      <Text style={styles.detailsDescr}>Please enter your details</Text>
      <InputField placeholder="Email" onChangeText={email => setEmail(email)} />
      <InputField
        placeholder="Password"
        secureTextEntry={true}
        onChangeText={password => setPassword(password)}
      />
      <InputField
        placeholder="Confirm Password"
        secureTextEntry={true}
        onChangeText={confirmPass => setConfirmPassword(confirmPass)}
      />
      <CustomButton
        buttonName="Sign up"
        onPress={() =>
          handleSignUp(email, password, confirmPassword, navigation)
        }
        testID={'signup-button'}
      />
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
  signupTitle: {
    fontSize: 24,
    fontWeight: 700,
    paddingBottom: 5,
  },
  detailsDescr: {
    paddingBottom: 10,
  },
});

export default SignupScreen;
