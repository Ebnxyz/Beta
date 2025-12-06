// data_source.js for Team Beta

// The data must be generated as a JavaScript string variable 
// for the Beta Consumer to parse using JSON.parse().
const betaApiResponse = `
[
    {
        "device_id": "DEV-B-101",
        "timestamp": "2025-12-01T12:00:00Z",
        "temperature_c": 51.5,
        "humidity_percent": 75,
        "status": "OPERATIONAL"
    },
    {
        "device_id": "DEV-B-102",
        "timestamp": "2025-12-01T12:05:00Z",
        "temperature_c": 62.8,
        "humidity_percent": 90,
        "status": "CRITICAL" // CRITICAL for testing red alert
    },
    {
        "device_id": "DEV-B-103",
        "timestamp": "2025-12-01T12:10:00Z",
        "temperature_c": 49.0,
        "humidity_percent": 68,
        "status": "WARNING"
    },
    {
        "device_id": "DEV-B-104",
        "timestamp": "2025-12-01T12:15:00Z",
        "temperature_c": 75.3,
        "humidity_percent": 55,
        "status": "OPERATIONAL" // This temperature (75.3) is the highest
    },
    {
        "device_id": "DEV-B-105",
        "timestamp": "2025-12-01T12:20:00Z",
        "temperature_c": 50.1,
        "humidity_percent": 70,
        "status": "OPERATIONAL"
    },
    {
        "device_id": "DEV-B-106",
        "timestamp": "2025-12-01T12:25:00Z",
        "temperature_c": 59.9,
        "humidity_percent": 80,
        "status": "WARNING"
    },
    {
        "device_id": "DEV-B-107",
        "timestamp": "2025-12-01T12:30:00Z",
        "temperature_c": 44.5,
        "humidity_percent": 65,
        "status": "OPERATIONAL"
    },
    {
        "device_id": "DEV-B-108",
        "timestamp": "2025-12-01T12:35:00Z",
        "temperature_c": 62.1,
        "humidity_percent": 88,
        "status": "WARNING"
    }
]
`;
