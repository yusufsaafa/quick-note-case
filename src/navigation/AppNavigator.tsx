import React, {useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import AddNoteScreen from '../screens/AddNoteScreen';
import HomeScreen from '../screens/HomeScreen';
import NoteDetailScreen from '../screens/NoteDetailScreen';
import {Note} from '../types/note';
import {RootStackParamList} from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const [notes, setNotes] = useState<Note[]>([]);

  const addNote = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
    };

    setNotes(prevNotes => [newNote, ...prevNotes]);
  };

  const deleteNote = (noteId: string) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
  };

  const updateNote = (noteId: string, title: string, content: string) => {
    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === noteId
          ? {
              ...note,
              title,
              content,
            }
          : note,
      ),
    );
  };
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Home">
          {props => <HomeScreen {...props} notes={notes} />}
        </Stack.Screen>

        <Stack.Screen name="AddNote">
          {props => <AddNoteScreen {...props} onAddNote={addNote} />}
        </Stack.Screen>

        <Stack.Screen name="NoteDetail">
          {props => (
            <NoteDetailScreen
              {...props}
              notes={notes}
              onDeleteNote={deleteNote}
              onUpdateNote={updateNote}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
