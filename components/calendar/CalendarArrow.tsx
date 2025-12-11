import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface CalendarArrowProps {
  arrowSign: string;
  moveToMonth: () => void;
}

const CalendarArrow = ({ arrowSign, moveToMonth }: CalendarArrowProps) => {
  return (
    <TouchableOpacity onPress={moveToMonth}>
      <Text style={styles.navButton}>{arrowSign}</Text>
    </TouchableOpacity>
  );
};

export default CalendarArrow;

const styles = StyleSheet.create({
  navButton: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#206CBE',
  },
});
