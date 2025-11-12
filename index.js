const address = document.querySelector('.location');
const temperature = document.querySelector('.temperature');
const weatherConditions = document.querySelector('.weather-conditions');
const time = document.querySelector('.time');
const description = document.querySelector('.description');
const feelsLike = document.querySelector('.feels-like');
const humidity = document.querySelector('.humidity');
const timezone = document.querySelector('.timezone');
const searchBar = document.querySelector('.search-bar');
const submitBtn = document.querySelector('button');

const getWeather = async (searchParams) => {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchParams}?key=J49AZHL66A6UKRMCU655GZARY`);
        const weatherdData = await response.json();
        const data = {
            temperature: weatherdData.currentConditions.temp,
            conditions: weatherdData.currentConditions.conditions,
            feelsLike: weatherdData.currentConditions.feelslike,
            humidity: weatherdData.currentConditions.humidity,
            dateTime: weatherdData.currentConditions.datetime,
            description: weatherdData.description,
            address: weatherdData.address,
            timezone: weatherdData.timezone,
        };
        return data;
    } catch (error) {
        console.log('An error occured: ', error);
        alert('Unable to fetch weather data. Please check that you enetred a valid location.');
    }
}

const displayWeather = async () => {
    const query = searchBar.value.trim();
    if (!query) {
        alert('Please enter a valid location');
        return;
    }

    const result = await getWeather(query);
    if (!result) { return; }

    address.textContent = result.address;
    temperature.textContent = result.temperature;
    weatherConditions.textContent = result.conditions;
    time.textContent = result.dateTime;
    description.textContent = result.description;
    feelsLike.textContent = result.feelsLike;
    humidity.textContent = result.humidity;
    timezone.textContent = result.timezone;
}

submitBtn.addEventListener('click', displayWeather);