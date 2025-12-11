import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface CustomButtonProps {
    buttonName: string;
    onPress: () => void;
    testID?: string;
}

const CustomButton = ({buttonName, onPress, testID} : CustomButtonProps) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} testID={testID}>
      <Text style={styles.textButtonColor}>{buttonName}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#206CBE',
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8
  },
  textButtonColor: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    letterSpacing: 1.5,
  },
});
