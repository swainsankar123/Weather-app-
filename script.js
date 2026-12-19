async function getWeather() {

    try {

        // Step 1: Get city coordinates

        const geoResponse = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search?name=Seattle&count=1"
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const { latitude, longitude } = geoData.results[0];

        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);


        // Step 2: Get weather data

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m1`;

        const response = await fetch(url);

        const result = await response.json();

        console.log("Weather Data:", result);

    } catch (error) {

        console.error("Error:", error);

    }

}

getWeather();