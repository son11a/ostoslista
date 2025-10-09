import { StatusBar } from 'expo-status-bar';
import { StyleSheet, FlatList, View} from 'react-native';
import { useState } from 'react';
import { Button, TextInput, Card, Text, IconButton } from 'react-native-paper'; 

export default function Shopping() {

const [text, setText] = useState("");
const [text2, setText2] = useState("");
const [list, setList] = useState([]);

const buttonPressed1 = () => {

setList([...list, {key: text, amount: text2}])
setText("");
setText2("");
};
const buttonPressed2 = (id) => {
setList(list => list.filter((item) => item.key !== id));

};
  return (
    <View style={styles.container}>
<View style={{flex: 1, alignItems: 'flex-end', justifyContent: 'flex-end'}}>
      <TextInput
      label='Product'
      style={{ width: 250,borderBlockColor: 'black', borderStyle: 'solid', borderWidth: 2}}
      onChangeText={text => setText(text)} 
  value={text} 
      />
      <TextInput
      label='Amount'
      style={{ width: 250,borderBlockColor: 'black', borderStyle: 'solid', borderWidth: 2}}
      onChangeText={text2 => setText2(text2)} 
  value={text2} 
      /></View>
      <View style={{ flexDirection: 'row', marginTop: 20, height: 40}}>
<Button onPress={buttonPressed1} mode="contained" icon='content-save'>
    SAVE
    </Button>

      </View>
<View style={{flex: 2}}>
      
    <FlatList
    data={list}
    renderItem={({item}) =>
    <Card style={{ marginBottom: 10,  width: 200}}>
    
      <Card.Title title={item.key}/>
      <Card.Content>
      <Text variant="bodyMedium">{item.amount}</Text>
      </Card.Content>
    <Card.Actions>
      <IconButton icon="delete" onPress={() => buttonPressed2(item.key)} />
       </Card.Actions>
  </Card>
}
   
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
