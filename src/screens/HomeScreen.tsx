import React from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import EmptyState from '../components/EmptyState';
import FloatingAddButton from '../components/FloatingAddButton';
import NoteCard from '../components/NoteCard';
import {colors} from '../theme/colors';
import {Note} from '../types/note';
import {RootStackParamList} from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'> & {
  notes: Note[];
};

function getEstimatedCardHeight(note: Note) {
  const baseHeight = 72;
  const estimatedContentHeight = Math.min(
    150,
    Math.max(45, note.content.length * 0.65),
  );

  return baseHeight + estimatedContentHeight;
}

function splitNotesIntoMasonryColumns(notes: Note[]) {
  const leftColumn: Note[] = [];
  const rightColumn: Note[] = [];

  let leftHeight = 0;
  let rightHeight = 0;

  notes.forEach(note => {
    const estimatedHeight = getEstimatedCardHeight(note);

    if (leftHeight <= rightHeight) {
      leftColumn.push(note);
      leftHeight += estimatedHeight;
    } else {
      rightColumn.push(note);
      rightHeight += estimatedHeight;
    }
  });

  return {
    leftColumn,
    rightColumn,
  };
}

export default function HomeScreen({navigation, notes}: Props) {
  const {leftColumn, rightColumn} = splitNotesIntoMasonryColumns(notes);

  const openDetail = (noteId: string) => {
    navigation.navigate('NoteDetail', {noteId});
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.contentWrapper}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>All Notes</Text>
          </View>

          {notes.length === 0 ? (
            <EmptyState />
          ) : (
            <FlatList
              data={[1]}
              keyExtractor={item => item.toString()}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
              renderItem={() => (
                <View style={styles.masonryContainer}>
                  <View style={styles.column}>
                    {leftColumn.map(note => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        onPress={() => openDetail(note.id)}
                      />
                    ))}
                  </View>

                  <View style={styles.column}>
                    {rightColumn.map(note => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        onPress={() => openDetail(note.id)}
                      />
                    ))}
                  </View>
                </View>
              )}
            />
          )}
        </View>

        <FloatingAddButton onPress={() => navigation.navigate('AddNote')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  column: {
    flex: 1,
  },
  contentWrapper: {
    alignSelf: 'center',
    flex: 1,
    maxWidth: 360,
    width: '100%',
  },
  header: {
    alignItems: 'center',
    height: 74,
    justifyContent: 'center',
    position: 'relative',
  },
  headerTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  listContent: {
    paddingBottom: 120,
    paddingTop: 8,
  },
  masonryContainer: {
    columnGap: 14,
    flexDirection: 'row',
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  screen: {
    backgroundColor: colors.background,
    flex: 1,
    paddingHorizontal: 18,
  },
  searchIcon: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '700',
    position: 'absolute',
    right: 4,
  },
});
