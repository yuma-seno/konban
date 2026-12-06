import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// テーマカラーとロゴは未確定なので、色は仮置き。決まったらここから差し替える。
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>コンバン</Text>
      <Text style={styles.lead}>今日の献立を、ここに用意します。</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  lead: {
    marginTop: 8,
    fontSize: 15,
    color: '#666',
  },
});
