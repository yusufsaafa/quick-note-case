# QuickNote

QuickNote is a small React Native mobile application developed as a mini sprint case study.  
The app allows users to quickly create, view, edit, and delete shopping notes.

## Case Scope

This project was developed according to the following requirements:

- React Native CLI
- Figma-based UI design
- React Navigation for screen transitions
- useState for note list management
- FlatList / custom masonry-style note listing
- Empty state support
- Add note screen
- Note detail / edit screen
- Delete note functionality

## Features

- View all notes
- Create a new note
- View note details
- Edit an existing note
- Delete a note
- Empty state when there are no notes
- Component-based UI structure
- Warm minimal design based on the Figma layout

## Tech Stack

- React Native CLI
- TypeScript
- React Navigation
- React Native Screens
- React Native Safe Area Context
- useState
- FlatList

## Project Structure

QuickNote
├── App.tsx
├── src
│   ├── components
│   │   ├── EmptyState.tsx
│   │   ├── FloatingAddButton.tsx
│   │   ├── NoteCard.tsx
│   │   └── PrimaryButton.tsx
│   ├── navigation
│   │   └── AppNavigator.tsx
│   ├── screens
│   │   ├── AddNoteScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   └── NoteDetailScreen.tsx
│   ├── theme
│   │   └── colors.ts
│   └── types
│       ├── navigation.ts
│       └── note.ts

## Screens

### Home Screen

Displays the note list.  
If there are no notes, an empty state is shown.

### Add Note Screen

Allows the user to create a new note with a title and content.

### Note Detail / Edit Screen

Allows the user to view, edit, save changes, or delete a note.

## Installation

Clone the repository and install dependencies:

npm install

Install iOS pods:

cd ios
pod install
cd ..

## Run on iOS

npx react-native run-ios

To run on a specific simulator:

npx react-native run-ios --simulator="Yusuf Safa'nın Iphone"(Its for my real device , You need to list your emulator or real devices and select ones)

## Run Metro Manually

If needed, start Metro manually:

npm start

To reset Metro cache:

npm start -- --reset-cache

## Figma Design

Figma design link:  
https://www.figma.com/design/p7OeHwjLhzfjlgKjimxoWZ/Quick-Note?node-id=0-1&t=PHykdJirUAOrEMzD-1

## Notes

AsyncStorage or backend integration was not required for this case().  
The note list is managed locally with React useState.

## Author

Name: Yusuf Safa Kılıç  
Email: yusufsafakilic@gmail.com