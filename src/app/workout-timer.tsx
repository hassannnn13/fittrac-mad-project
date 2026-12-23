import { StyleSheet, Text, View } from 'react-native';

export default function Screen() {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>Workout Timer</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', fontSize: 22 },
});