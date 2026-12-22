import { View, TextInput, StyleSheet } from 'react-native'

type Props = {
  value: string
  setValue: (value: string) => void
};

export default function Search({ value, setValue }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search city..."
        value={value}
        onChangeText={setValue}
        returnKeyType="search"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  input: {
    backgroundColor: '#eee',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
  },
})