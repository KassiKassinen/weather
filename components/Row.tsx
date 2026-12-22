import { View, Text, StyleSheet } from 'react-native'
import type { Weather } from '../types/weatherTypes'

type Props = {
    item: Weather
};

export default function Row({ item }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.city}>{item.name}</Text>
            <Text style={styles.temp}>
                {Math.round(item.main.temp)}°C
            </Text>
            <Text style={styles.description}>
                {item.weather[0]?.description}
            </Text>
            <Text style={styles.info}>
                Feels like: {Math.round(item.main.feels_like)}°C
            </Text>
            <Text style={styles.info}>
                Humidity: {item.main.humidity}%
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: 'center',
        backgroundColor: '#e0f2fe',
        borderRadius: 14,
        margin: 12,
    },
    city: {
        fontSize: 26,
        fontWeight: 'bold',
    },
    temp: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 18,
        marginBottom: 15,
    },
    info: {
        fontSize: 16,
        marginVertical: 4,
    },
})