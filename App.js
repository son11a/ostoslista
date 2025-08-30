import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Button, FlatList} from 'react-native';
import { useState } from 'react';

export default function App() {

const [text, setText] = useState("");
const [list, setList] = useState([]);

const buttonPressed1 = () => {

setList([...list, {key: text}])
setText("");
};
const buttonPressed2 = () => {
setList([]);
setText("");
};
  return (
    <View style={styles.container}>
<View style={{flex: 2, alignItems: 'flex-end', justifyContent: 'flex-end'}}>
      <TextInput
      style={{ width: 250,borderBlockColor: 'black', borderStyle: 'solid', borderWidth: 2}}
      onChangeText={text => setText(text)} 
  value={text} 
      /></View>
      <View style={{ flexDirection: 'row', marginTop: 20, height: 40}}>
<Button onPress={buttonPressed1} title="Add" />
<Button onPress={buttonPressed2} title="Clear" />
      </View>
<View style={{flex: 2}}>
      <Text style={{marginTop: 20, fontSize: 20}}>Shopping list</Text>
    <FlatList
    data={list}
    renderItem={({item}) => <Text>{item.key}</Text>}
    />
    </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
