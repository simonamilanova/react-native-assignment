import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import DayViewScreen from '../screens/DayViewScreen';
import { useEvents } from '../services/store/eventContext';

const mockAddEvent = jest.fn();
const mockUpdateEvent = jest.fn();
const mockDeleteEvent = jest.fn();

jest.mock('../services/store/eventContext', () => ({
  useEvents: jest.fn(),
}));

describe('DayViewScreen', () => {
  const route = { params: { date: '2025-12-11' } };

  beforeEach(() => {
    jest.clearAllMocks();
    (useEvents as jest.Mock).mockReturnValue({
      events: [],
      addEvent: mockAddEvent,
      updateEvent: mockUpdateEvent,
      deleteEvent: mockDeleteEvent,
    });
  });

  test('renders date and no events message', () => {
    const { getByText } = render(<DayViewScreen route={route} />);
    expect(getByText('Events for 2025-12-11')).toBeTruthy();
    expect(getByText('No events yet')).toBeTruthy();
  });

  test('renders existing events', () => {
    (useEvents as jest.Mock).mockReturnValue({
      events: [
        { id: '1', title: 'Event 1', date: '2025-12-11' },
        { id: '2', title: 'Event 2', date: '2025-12-11' },
      ],
      addEvent: mockAddEvent,
      updateEvent: mockUpdateEvent,
      deleteEvent: mockDeleteEvent,
    });

    const { getByText } = render(<DayViewScreen route={route} />);
    expect(getByText('Event 1')).toBeTruthy();
    expect(getByText('Event 2')).toBeTruthy();
  });

  test('opens modal and adds new event', () => {
    const { getByTestId, getByPlaceholderText, getByText } = render(
      <DayViewScreen route={route} />
    );

    fireEvent.press(getByTestId('login-button'));
    const input = getByPlaceholderText('Event title');
    fireEvent.changeText(input, 'New Event');

    fireEvent.press(getByText('Add'));

    expect(mockAddEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'New Event',
        date: '2025-12-11',
      })
    );
  });

  test('opens modal for editing existing event and saves', () => {
    (useEvents as jest.Mock).mockReturnValue({
      events: [{ id: '1', title: 'Old Event', date: '2025-12-11' }],
      addEvent: mockAddEvent,
      updateEvent: mockUpdateEvent,
      deleteEvent: mockDeleteEvent,
    });

    const { getByText, getByPlaceholderText } = render(
      <DayViewScreen route={route} />
    );

    fireEvent.press(getByText('Old Event'));

    const input = getByPlaceholderText('Event title');
    fireEvent.changeText(input, 'Updated Event');

    fireEvent.press(getByText('Save'));

    expect(mockUpdateEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        id: '1',
        title: 'Updated Event',
        date: '2025-12-11',
      })
    );
  });

  test('deletes an existing event', () => {
    (useEvents as jest.Mock).mockReturnValue({
      events: [{ id: '1', title: 'Event To Delete', date: '2025-12-11' }],
      addEvent: mockAddEvent,
      updateEvent: mockUpdateEvent,
      deleteEvent: mockDeleteEvent,
    });

    const { getByText, queryByText } = render(
      <DayViewScreen route={route} />
    );

    fireEvent.press(getByText('Event To Delete'));
    fireEvent.press(getByText('Delete'));

    expect(mockDeleteEvent).toHaveBeenCalledWith('1');
    expect(queryByText('Delete')).toBeNull();
  });

  test('cancels modal without saving', () => {
    const { getByTestId, getByText, queryByText } = render(
      <DayViewScreen route={route} />
    );

    fireEvent.press(getByTestId('login-button'));
    fireEvent.press(getByText('Cancel'));

    expect(queryByText('Add')).toBeNull();
  });
});
