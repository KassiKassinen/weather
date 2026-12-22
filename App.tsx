import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native'
import Search from './components/Search'
import WeatherRow from './components/Row'
import type { WeatherResponse } from './types/weatherTypes'

const API_KEY = //Api avain  tähän

export default function App() {
  const [weather, setWeather] = useState<WeatherResponse | null>(null)
  const [query, setQuery] = useState<string>('Helsinki')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric&lang=fi`

    const controller = new AbortController()

    async function fetchWeather(): Promise<void> {
      try {
        setLoading(true)

        const res = await fetch(url, { signal: controller.signal, })

        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`)
        }

        const data: WeatherResponse = await res.json()

        if (!controller.signal.aborted) {
          setWeather(data)
        }
      } catch (err) {
        if (controller.signal.aborted)
          return

        setWeather(null)
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    const timer = setTimeout(() => {
      fetchWeather()
    }, 300)

    return () => {
      controller.abort()
    }
  }, [query])

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <Text style={styles.title}>Weather</Text>

      <Search value={query} setValue={setQuery} />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : weather ? (
        <WeatherRow item={weather} />
      ) : (
        <View style={styles.centered}>
          <Text>Weather not found.</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 8,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    paddingBottom: 2,
    paddingTop: 20,
    paddingLeft: 6
  }
})