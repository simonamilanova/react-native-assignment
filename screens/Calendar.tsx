import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useEvents } from '../services/store/eventContext';
import CalendarDay from '../components/calendar/CalendarDay';
import CalendarArrow from '../components/calendar/CalendarArrow';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { events } = useEvents();

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // first day of the month
  const firstDay = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  ).getDay();

  // num of days in the month
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
  ).getDate();

  // calendar days array
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i);

  const goToPreviousMonth = () =>
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  const goToNextMonth = () =>
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );

  return (
    <View style={styles.container}>
      {/* months */}
      <View style={styles.header}>
        <CalendarArrow arrowSign="<" moveToMonth={goToPreviousMonth} />
        <Text style={styles.monthText}>
          {currentDate.toLocaleString('default', {
            month: 'long',
            year: 'numeric',
          })}
        </Text>
        <CalendarArrow arrowSign=">" moveToMonth={goToNextMonth} />
      </View>

      {/* days of week */}
      <View style={styles.weekRow}>
        {daysOfWeek.map(day => (
          <Text key={day} style={styles.weekDay}>
            {day}
          </Text>
        ))}
      </View>

      {/* calendar days */}
      <CalendarDay
        calendarDays={calendarDays}
        currentDate={currentDate}
        events={events}
      />
    </View>
  );
};

export default Calendar;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  monthText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  weekDay: {
    fontWeight: 'bold',
    width: `${100 / 7}%`,
    textAlign: 'center',
  },
});
