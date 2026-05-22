import {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Alert,
} from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

export default function FileEditorScreen({
  route,
  navigation,
}) {

  const {
    fileName,
    currentPath,
  } = route.params || {};

  const [text, setText] = useState('');

  const [editMode, setEditMode] = useState(false);

  useEffect(() => {

    if (fileName) {
      loadFile();
    }

  }, []);

  const loadFile = async () => {

    try {

      const fileUri =
        currentPath + fileName;

      const content =
        await FileSystem.readAsStringAsync(
          fileUri
        );

      setText(content);

    } catch (error) {

      Alert.alert(
        'Error',
        'Cannot open file'
      );

    }
  };

  const saveFile = async () => {

    try {

      const fileUri =
        currentPath + fileName;

      await FileSystem.writeAsStringAsync(
        fileUri,
        text
      );

      Alert.alert(
        'Success',
        'File saved'
      );

      navigation.goBack();

    } catch (error) {

      Alert.alert(
        'Error',
        'Cannot save file'
      );

    }
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Text Editor
      </Text>

      <TextInput
        editable={editMode}
        style={styles.input}
        multiline
        value={text}
        onChangeText={setText}
        placeholder="Write text..."
      />

      <Pressable
        style={styles.button}
        onPress={() =>
          setEditMode(!editMode)
        }
      >

        <Text style={styles.buttonText}>
          {editMode
            ? 'Disable Edit'
            : 'Enable Edit'}
        </Text>

      </Pressable>

      <Pressable
        style={styles.button}
        onPress={saveFile}
      >

        <Text style={styles.buttonText}>
          Save File
        </Text>

      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f1f8e9',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#33691e',
    marginTop: 40,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 20,
    fontSize: 18,
    textAlignVertical: 'top',
  },

  button: {
    backgroundColor: '#43a047',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 20,
    alignItems: 'center',
    marginBottom: 40,
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

});