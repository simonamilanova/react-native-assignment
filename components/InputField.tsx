import { StyleSheet, TextInput } from 'react-native';

interface InputFieldProps {
  placeholder: string;
  secureTextEntry?: boolean;
  onChangeText: (text: string) => void;
}

const InputField = ({
  placeholder,
  secureTextEntry = false,
  onChangeText,
}: InputFieldProps) => {
  return (
    <TextInput
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      style={styles.textInput}
      onChangeText={onChangeText}
      autoCapitalize="none"
      placeholderTextColor="black"
    />
  );
};

export default InputField;

const styles = StyleSheet.create({
  textInput: {
    borderBottomWidth: 1,
    borderColor: '#0a1b4a',
    height: 50,
    paddingLeft: 10,
    marginBottom: 25,
    backgroundColor: '#fafaff',
  },
});
