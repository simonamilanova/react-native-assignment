import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import EventType from '../../services/store/eventContext';

type Props = {
  calendarDays: (number | null)[];
  currentDate: Date;
  events: EventType[];
};

const CalendarDay = ({ calendarDays, currentDate, events }: Props) => {
  const navigation: any = useNavigation();

  return (
    <View style={styles.daysGrid}>
      {calendarDays.map((day, index) => {
        if (!day) return <View key={index} style={styles.dayCell} />;

        const dateString = `${currentDate.getFullYear()}-${(
          currentDate.getMonth() + 1
        )
          .toString()
          .padStart(2, '0')}-${day.toString().padStart(2, '0')}`;

        const dayEvents = events.filter(ev => ev.date === dateString);

        return (
          <TouchableOpacity
            key={index}
            style={styles.dayCell}
            onPress={() =>
              navigation.navigate('Edit meeting', {
                date: dateString,
              })
            }
          >
            <Text style={styles.dayText}>{day}</Text>
            <View style={styles.eventList}>
              {dayEvents.slice(0, 3).map(ev => (
                <View key={ev.id} style={styles.eventItem}>
                  <Text
                    style={styles.eventText}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {ev.title}
                  </Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CalendarDay;

const styles = StyleSheet.create({
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    height: 60,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 12,
    marginVertical: 20,
  },

  dayText: {
    fontSize: 16,
    padding: 5,
  },
  eventList: {
    marginTop: 4,
    alignItems: 'center',
  },
  eventItem: {
    backgroundColor: '#206CBE',
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 5,
    marginBottom: 4,
  },
  eventText: {
    fontSize: 10,
    color: 'white',
  },
});
