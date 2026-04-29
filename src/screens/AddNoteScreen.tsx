import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import PrimaryButton from '../components/PrimaryButton';
import {RootStackParamList} from '../types/navigation';
import {colors} from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'AddNote'> & {
  onAddNote: (title: string, content: string) => void;
};

export default function AddNoteScreen({navigation, onAddNote}: Props) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const saveNote = () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) {
      Alert.alert('Missing information', 'Please enter title and content.');
      return;
    }

    onAddNote(cleanTitle, cleanContent);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}>
              <Text style={styles.backIcon}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Add Note</Text>

            <View style={styles.headerRightPlaceholder} />
          </View>

          <View style={styles.form}>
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
              style={styles.contentInput}
              multiline
              textAlignVertical="top"
            />
          </View>

          <PrimaryButton
            title="Save Note"
            onPress={saveNote}
            style={styles.saveButton}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backButton: {
    left: 0,
    position: 'absolute',
    zIndex: 2,
  },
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
  contentInput: {
    backgroundColor: colors.card,
    borderRadius: 12,
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
    minHeight: 150,
    paddingHorizontal: 14,
    paddingTop: 14,
  },
  form: {
    paddingTop: 16,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 56,
    justifyContent: 'center',
    position: 'relative',
  },
  headerRightPlaceholder: {
    position: 'absolute',
    right: 0,
    width: 34,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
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
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  saveButton: {
    marginBottom: 28,
    marginTop: 'auto',
  },
  titleInput: {
    backgroundColor: colors.card,
    borderRadius: 12,
    color: colors.text,
    fontSize: 14,
    height: 44,
    paddingHorizontal: 14,
  },
});
