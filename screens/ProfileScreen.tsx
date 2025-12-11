import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import { useNavigation } from '@react-navigation/native';

const ProfileScreen = () => {
  const [userEmail, setUserEmail] = useState(null);
  const navigation: any = useNavigation();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUserEmail(parsedUser.email);
        }
      } catch (error) {
        console.log('Failed to load user:', error);
      }
    };

    loadUser();
  }, []);

  const handleLogout = async () => {
    try {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to logout');
      console.log(error);
    }
  };

  return (
    <View>
      <Image source={require('../assets/user.png')} width={150} height={150} />
      <View style={styles.helloContainer}>
        <Text style={styles.helloText}>Hello </Text>
        <Text style={styles.emailText}>{userEmail ? userEmail : ''}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <CustomButton
          buttonName="Logout"
          onPress={handleLogout}
          testID={'login-button'}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  helloContainer: {
    flexDirection: 'row',
    paddingTop: 20,
    paddingBottom: 50,
    paddingHorizontal: 20,
  },
  helloText: {
    fontSize: 22,
    fontWeight: 700,
  },
  emailText: {
    fontSize: 15,
    paddingTop: 5,
  },
  buttonContainer: {
    paddingHorizontal: 20,
  },
});

export default ProfileScreen;
