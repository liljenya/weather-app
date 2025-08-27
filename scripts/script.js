async function getLocation(location) {
    try {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=E5QLAB8YY73V6GFT8P25BXW7F`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        const transformed = transformData(data);

        console.log(`Weather in ${location}:`);
        console.log(transformed);

        return transformed;
    } catch (error) {
        console.error('Error retrieving weather data:', error);
    }
}

function transformData(data) {
    const address = data.address;

    const temp = data.currentConditions.temp;

    const conditions = data.currentConditions.conditions;

    const description = data.description;

    return {
        address,
        conditions,
        temp,
        description
    }
}

const logo = document.querySelector('.logo');

logo.addEventListener('click', () => {
    window.location.reload();
});

const searchBtn = document.querySelector('.search-button');
const searchInput = document.querySelector('.search-input');
const container = document.querySelector('.container');

async function handleSearch() {
    container.innerHTML = '';
    let value = searchInput.value;
    if (value === '') {
        alert('Empty value');
        return;
    }

    const weatherData = await getLocation(value);
    displayWeatherData(weatherData);
    searchInput.value = '';
}

searchBtn.addEventListener('click', async () => {
    await handleSearch();
});

searchInput.addEventListener('keydown', async (event) => {
    if (event.key === 'Enter') {
        await handleSearch();
    }
});

function displayWeatherData(weatherData) {
    const containerWeatherData = document.createElement('div');
    containerWeatherData.className = 'container-weather';

    const tempContent = document.createElement('div');
    tempContent.className = 'temp-content';

    const tempImage = document.createElement('div');
    tempImage.className = 'temp-image';
    const img = document.createElement('img');
    img.src = getWeatherIcon(weatherData.conditions || weatherData.description);
    img.alt = weatherData.conditions || 'Weather icon';
    tempImage.appendChild(img);

    const tempText = document.createElement('div');
    tempText.className = 'temp-text';
    const heading = document.createElement('p');
    heading.textContent = weatherData.address;
    const temperature = document.createElement('h2');
    temperature.textContent = weatherData.temp + '°F';
    const description = document.createElement('p');
    description.textContent = weatherData.description;

    tempText.appendChild(heading);
    tempText.appendChild(temperature);
    tempText.appendChild(description);

    tempContent.appendChild(tempImage);
    tempContent.appendChild(tempText);
    containerWeatherData.appendChild(tempContent);

    document.body.appendChild(containerWeatherData);
}

function getWeatherIcon(condition) {
    condition = condition.toLowerCase();
    if (condition.includes('sun') || condition.includes('clear')) return 'styles/icons/sunny.png';
    if (condition.includes('cloud')) return 'styles/icons/clouds.png';
    if (condition.includes('rain')) return 'styles/icons/heavy-rain.png';
    if (condition.includes('snow')) return 'styles/icons/snowy.png';
    if (condition.includes('thunder')) return 'styles/icons/thunder.png';
}
