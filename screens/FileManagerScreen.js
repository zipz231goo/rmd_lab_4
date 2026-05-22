import { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  Alert,
  TextInput,
} from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

export default function FileManagerScreen({
  navigation,
}) {

  const [files, setFiles] = useState([]);

  const appFolder =
   FileSystem.documentDirectory + 'lab4/';

  const [currentPath, setCurrentPath] =
    useState(appFolder);

  const [folderName, setFolderName] =
    useState('');

  const [fileName, setFileName] =
    useState('');

  useEffect(() => {
    createAppFolder();
  }, []);

  useEffect(() => {
    loadFiles();
  }, [currentPath]);

  const createAppFolder = async () => {

    const dirInfo =
      await FileSystem.getInfoAsync(
        appFolder
      );

    if (!dirInfo.exists) {

      await FileSystem.makeDirectoryAsync(
        appFolder
      );

    }

    loadFiles();

  };

  const loadFiles = async () => {

    try {

      const result =
        await FileSystem.readDirectoryAsync(
          currentPath
        );

      setFiles(result);

      const free = await FileSystem.getFreeDiskStorageAsync();

      const total = await FileSystem.getTotalDiskCapacityAsync();

      setFreeStorage(free);
      setTotalStorage(total);

    } catch (error) {

      console.log(error);

    }
  };

  const createFile = async () => {

    try {

      const fileUri =
        currentPath + fileName + '.txt';

      await FileSystem.writeAsStringAsync(
        fileUri,
        'Hello from Lab 4!'
      );

      loadFiles();

    } catch (error) {

      Alert.alert(
        'Error',
        'Cannot create file'
      );

    }
  };

  const [freeStorage, setFreeStorage] =
    useState(0);

  const [totalStorage, setTotalStorage] =
    useState(0);

  const createFolder = async () => {

    try {

      const folderUri =
        currentPath + folderName + '/';

      await FileSystem.makeDirectoryAsync(
        folderUri
      );

      loadFiles();

    } catch (error) {

      Alert.alert(
        'Error',
        'Cannot create folder'
      );

    }
  };

  const deleteItem = async (name) => {

    Alert.alert(
      'Delete',
      `Delete ${name}?`,
      [
        {
          text: 'Cancel',
        },

        {
          text: 'Delete',

          onPress: async () => {

            try {

              const itemUri =
                currentPath + name;

              await FileSystem.deleteAsync(
                itemUri
              );

              loadFiles();

            } catch (error) {

              Alert.alert(
                'Error',
                'Cannot delete item'
              );

            }

          },
        },
      ]
    );

  };

  const goBackFolder = () => {

    if (currentPath === appFolder) {
      return;
    }

    const folders =
      currentPath.split('/');

    folders.pop();
    folders.pop();

    const newPath =
      folders.join('/') + '/';

    setCurrentPath(newPath);

  };

  const renderItem = ({ item }) => {

    const itemPath =
      currentPath + item;

    const isFolder =
      !item.includes('.');

    return (

      <Pressable
        style={styles.fileItem}
        onPress={() => {

          if (isFolder) {

            setCurrentPath(
              itemPath + '/'
            );

          } else {

            navigation.navigate(
              'Editor',
              {
                fileName: item,
                currentPath,
              }
            );

          }

        }}
      >

        <Text style={styles.fileText}>
          {item}
        </Text>

        <View style={styles.actionsRow}>
          <Pressable
            onPress={() =>
              navigation.navigate(
                'Info',
                {
                  fileName: item,
                  currentPath,
                }
              )
            }
          >

            <Text style={styles.infoButton}>
              Info
            </Text>

          </Pressable>

          <Pressable
            onPress={() =>
              deleteItem(item)
            }
          >

            <Text style={styles.delete}>
              Delete
            </Text>

          </Pressable>
        </View>
      </Pressable>
    
    )
  };

  return (

    <View style={styles.container}>

      <Text style={styles.path}>
        {currentPath}
      </Text>

      <Pressable
        style={styles.backButton}
        onPress={goBackFolder}
      >

        <Text style={styles.buttonText}>
          Go Back
        </Text>

      </Pressable>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {(totalStorage / 1024 / 1024 / 1024)
              .toFixed(1)}
          </Text>

          <Text style={styles.statLabel}>
            Total GB
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {(freeStorage / 1024 / 1024 / 1024)
              .toFixed(1)}
          </Text>

          <Text style={styles.statLabel}>
            Free GB
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {(
              (totalStorage - freeStorage)
              / 1024 / 1024 / 1024
            ).toFixed(1)}
          </Text>

          <Text style={styles.statLabel}>
            Used GB
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {files.length}
          </Text>

          <Text style={styles.statLabel}>
            Files
          </Text>
        </View>

      </View>

      <FlatList
        data={files}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Folder is empty
          </Text>
        }
      />

      <View style={styles.buttonsGrid}>

        <Text style={[styles.sectionTitle, {width: '48%'}]}>
          Create Folder
        </Text>

        <Text style={[styles.sectionTitle, {width: '48%'}]}>
          Create File
        </Text>

        <TextInput
          style={[styles.input, {width: '48%'}]}
          placeholder="Folder name"
          value={folderName}
          onChangeText={setFolderName}
        />

        <TextInput
          style={[styles.input, {width: '48%'}]}
          placeholder="File name"
          value={fileName}
          onChangeText={setFileName}
        />

        <Pressable
          style={[styles.button, {width: '48%'}]}
          onPress={createFolder}
        >

          <Text style={styles.buttonText}>
            Create Folder
          </Text>

        </Pressable>

        <Pressable
          style={[styles.button, {width: '48%'}]}
          onPress={createFile}
        >

          <Text style={styles.buttonText}>
            Create TXT File
          </Text>

        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#e8f5e9',
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 50,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1b5e20',
    marginBottom: 12,
  },

  path: {
    fontSize: 12,
    color: '#2e7d32',
    marginBottom: 20,
  },

  fileItem: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },

  fileText: {
    fontSize: 18,
    color: '#1b5e20',
  },

  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 18,
    color: 'gray',
  },

  button: {
    backgroundColor: '#43a047',
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 10,
    alignItems: 'center',
    width: '48%',
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  delete: {
    color: 'red',
    marginTop: 10,
    fontWeight: 'bold',
  },

  infoButton: {
    color: '#1976d2',
    marginTop: 8,
    fontWeight: 'bold',
  },

  backButton: {
    backgroundColor: '#757575',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginBottom: 14,
    alignSelf: 'flex-start',
  },

  input: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 6,
    fontSize: 16,
  },

  storage: {
    fontSize: 16,
    marginBottom: 6,
    color: '#2e7d32',
    fontWeight: 'bold',
  },

  actionsRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 20,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1b5e20',
    marginTop: 12,
    marginBottom: 6,
  },

  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  statCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 6,
  },

  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1b5e20',
  },

  statLabel: {
    color: '#666',
    marginTop: 4,
  },

  buttonsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  
});