export type Weather = {
    name: string
    main: {
        temp: number
        feels_like: number
        humidity: number
    }
    weather: {
        description: string
    }[]
}

export type WeatherResponse = Weather