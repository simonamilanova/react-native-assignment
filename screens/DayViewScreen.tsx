import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  Pressable,
} from 'react-native';
import CustomButton from '../components/CustomButton';
import { useEvents } from '../services/store/eventContext';

const DayViewScreen = ({ route }: any) => {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [editingEvent, setEditingEvent] = useState<any>(null);

  const dateString: string = route.params.date;
  const dayEvents = events.filter(ev => ev.date === dateString);


  const handleSave = () => {
    if (newTitle.trim() === '') return;

    if (editingEvent) {
      updateEvent({ ...editingEvent, title: newTitle });
      setEditingEvent(null);
    } else {
      addEvent({
        id: Date.now().toString(),
        title: newTitle,
        date: dateString,
      });
    }

    setNewTitle('');
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.dateText}>Events for {dateString}</Text>

      <FlatList
        data={dayEvents}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.eventItem}
            onPress={() => {
              setEditingEvent(item);
              setNewTitle(item.title);
              setModalVisible(true);
            }}
          >
            <Text>{item.title}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            No events yet
          </Text>
        }
      />

      <CustomButton
        testID={'login-button'}
        buttonName="Add Event"
        onPress={() => setModalVisible(true)}
      />

      <Modal transparent visible={modalVisible} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TextInput
              placeholder="Event title"
              value={newTitle}
              onChangeText={setNewTitle}
              style={styles.input}
            />

            <Pressable style={styles.saveButton} onPress={handleSave}>
              <Text style={{ color: 'white' }}>
                {editingEvent ? 'Save' : 'Add'}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={() => {
                setModalVisible(false);
                setEditingEvent(null);
                setNewTitle('');
              }}
            >
              <Text>Cancel</Text>
            </Pressable>

            {editingEvent && (
              <Pressable
                style={[styles.cancelButton, { marginTop: 10 }]}
                onPress={() => {
                  deleteEvent(editingEvent.id);
                  setModalVisible(false);
                  setEditingEvent(null);
                  setNewTitle('');
                }}
              >
                <Text style={{ color: 'red' }}>Delete</Text>
              </Pressable>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default DayViewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
  },
  dateText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  eventItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    marginVertical: 5,
    borderRadius: 5,
  },
  addButton: {
    backgroundColor: '#206CBE',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: 300,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  saveButton: {
    backgroundColor: '#206CBE',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 5,
  },
  cancelButton: { padding: 12, alignItems: 'center' },
});
