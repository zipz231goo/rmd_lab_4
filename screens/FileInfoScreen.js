import {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

export default function FileInfoScreen({
  route,
}) {

  const {
    fileName,
    currentPath,
  } = route.params || {};

  const [info, setInfo] = useState(null);

  const fileType =
    fileName.includes('.')
      ? 'File'
      : 'Folder';

  const modifiedDate =
    info?.modificationTime
      ? new Date(
          info.modificationTime * 1000
        ).toLocaleString()
      : 'Unknown';

  useEffect(() => {
    loadInfo();
  }, []);

  const loadInfo = async () => {

    const fileUri =
      currentPath + fileName;

    const result =
      await FileSystem.getInfoAsync(
        fileUri
      );

    setInfo(result);

  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        File Info
      </Text>

      <Text style={styles.text}>
        Name: {fileName}
      </Text>

      <Text style={styles.text}>
        Exists: {info?.exists ? 'Yes' : 'No'}
      </Text>

      <Text style={styles.text}>
        Size: {info?.size || 0} bytes
      </Text>

      <Text style={styles.info}>
        Type: {fileType}
      </Text>

      <Text style={styles.info}>
        Modified: {modifiedDate}
      </Text>

      <Text style={styles.text}>
        URI:
      </Text>

      <Text style={styles.uri}>
        {info?.uri}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f9fbe7',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#827717',
    marginTop: 40,
    marginBottom: 30,
  },

  text: {
    fontSize: 18,
    marginBottom: 16,
    color: '#333',
  },

  uri: {
    fontSize: 12,
    color: 'gray',
  },

  info: {
    fontSize: 18,
    marginBottom: 16,
    color: '#333',
  },

});