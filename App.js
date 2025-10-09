import { PaperProvider, Appbar } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import Shopping from './Shopping';

export default function App() {
  return (
    <PaperProvider>
      <Appbar.Header elevated>
        <Appbar.Content title="SHOPPING LIST" />
      </Appbar.Header>
      <Shopping />
      <StatusBar style="auto" />
    </PaperProvider>
  );
}