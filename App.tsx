import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FAB from './components/FAB';

export default function App() {

  const [count, setCount] = useState(10)

  return (
    <View style={styles.container}>
      <Text style={styles.textHuge}>{count}</Text>

      {/* <Pressable
        onPress={() => setCount(count + 1)}
        style={styles.floatBtn}
      >
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white' }}>+1</Text>
      </Pressable> */}

      <FAB
        label='+1'
        onPress={() => setCount(count + 1)}
        onLongPress={() => setCount(0)}
        position="right"
      />

      <FAB
        label='-1'
        onPress={() => setCount(count - 1)}
        onLongPress={() => setCount(0)}
        position="left"
      />

      <StatusBar style="light" />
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

  textHuge: {
    fontSize: 200,
    fontWeight: 'bold',
  },
});
