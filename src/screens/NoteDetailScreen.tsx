import React, {useEffect, useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import PrimaryButton from '../components/PrimaryButton';
import {colors} from '../theme/colors';
import {Note} from '../types/note';
import {RootStackParamList} from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'NoteDetail'> & {
  notes: Note[];
  onDeleteNote: (noteId: string) => void;
  onUpdateNote: (noteId: string, title: string, content: string) => void;
};

export default function NoteDetailScreen({
  route,
  navigation,
  notes,
  onDeleteNote,
  onUpdateNote,
}: Props) {
  const note = notes.find(item => item.id === route.params.noteId);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  if (!note) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.notFound}>Note not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleSave = () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) {
      Alert.alert('Missing information', 'Please enter title and content.');
      return;
    }

    onUpdateNote(note.id, cleanTitle, cleanContent);
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('Delete note', 'Are you sure you want to delete this note?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          onDeleteNote(note.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.backIcon}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Edit Note</Text>

            <TouchableOpacity onPress={handleDelete}>
              <Text style={styles.trashIcon}>⌫</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            <View style={styles.contentArea}>
              <Text style={styles.label}>Title</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Enter note title"
                placeholderTextColor={colors.secondaryText}
                style={styles.titleInput}
              />

              <Text style={styles.label}>Content</Text>
              <TextInput
                value={content}
                onChangeText={setContent}
                placeholder="Write your note here..."
                placeholderTextColor={colors.secondaryText}
                multiline
                textAlignVertical="top"
                style={styles.contentInput}
              />
            </View>

            <PrimaryButton
              title="Save Changes"
              onPress={handleSave}
              style={styles.saveButton}
            />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backIcon: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '700',
  },
  container: {
    backgroundColor: colors.background,
    flex: 1,
    paddingHorizontal: 20,
  },
  contentArea: {
    paddingTop: 16,
  },
  contentInput: {
    backgroundColor: colors.card,
    borderRadius: 12,
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
    minHeight: 190,
    paddingHorizontal: 14,
    paddingTop: 14,
  },
  deleteButton: {
    marginBottom: 28,
    marginTop: 12,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 56,
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  keyboardView: {
    flex: 1,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
    marginTop: 14,
  },
  notFound: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 120,
    textAlign: 'center',
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  saveButton: {
    marginTop: 28,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  titleInput: {
    backgroundColor: colors.card,
    borderRadius: 12,
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    height: 44,
    paddingHorizontal: 14,
  },
  trashIcon: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
});
