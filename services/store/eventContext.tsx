import React, { createContext, useContext, useState, ReactNode } from 'react';

export default interface EventType {
  id: string;
  title: string;
  date: string; //"YYYY-MM-DD"
}

interface EventsContextType {
  events: EventType[];
  addEvent: (event: EventType) => void;
  updateEvent: (event: EventType) => void;
  deleteEvent: (id: string) => void;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export const EventsProvider = ({ children }: { children: ReactNode }) => {
  const [events, setEvents] = useState<EventType[]>([]);

  const addEvent = (event: EventType) => {
    setEvents([...events, event]);
  };

  const updateEvent = (updatedEvent: EventType) => {
    setEvents(
      events.map(ev => (ev.id === updatedEvent.id ? updatedEvent : ev)),
    );
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(ev => ev.id !== id));
  };

  return (
    <EventsContext.Provider value={{ events, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventsContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventsContext);
  if (!context) throw new Error('useEvents must be used within ev provider');
  return context;
};
