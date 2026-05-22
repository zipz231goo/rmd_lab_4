import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import FileManagerScreen from './screens/FileManagerScreen';
import FileEditorScreen from './screens/FileEditorScreen';
import FileInfoScreen from './screens/FileInfoScreen';

const Stack = createNativeStackNavigator();

export default function App() {

  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Manager"
          component={FileManagerScreen}
          options={{
            title: 'File Manager',
          }}
        />

        <Stack.Screen
          name="Editor"
          component={FileEditorScreen}
          options={{
            title: 'Editor',
          }}
        />

        <Stack.Screen
          name="Info"
          component={FileInfoScreen}
          options={{
            title: 'File Info',
          }}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}