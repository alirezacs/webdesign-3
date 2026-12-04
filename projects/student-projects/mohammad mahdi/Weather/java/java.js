// عناصر HTML

const cityInput = document.getElementById('city');
const form = document.getElementById('form');
const searchBtn = document.getElementById('searchBtn');

// جست‌وجوی شهر

form.addEventListener('submit', async e => {

    e.preventDefault();

    const city = cityInput.value.trim();

    if (city === '') {
        alert('لطفاً نام شهر را وارد کنید');
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = 'در حال جست‌وجو...';

    try {

        const latlng = await getLatLng(city);

        if (latlng === null) {
            alert('شهر مورد نظر پیدا نشد!');
            return;
        }

        await getWeatherInfoFromApi(latlng);

        localStorage.setItem('lastCity', latlng[2]);

    } catch (error) {

        console.error(error);

        alert('دریافت اطلاعات آب‌وهوا با مشکل مواجه شد. لطفاً دوباره تلاش کنید.');

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = 'جستجو';

    }

});

// دریافت مختصات شهر

const getLatLng = async city => {

    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const result = await fetch(url);

    if (!result.ok) {
        throw new Error('خطا در دریافت مختصات شهر');
    }

    const response = await result.json();

    if (!response.results || response.results.length === 0) {
        return null;
    }

    const {
        latitude,
        longitude,
        name,
        country
    } = response.results[0];

    const cityInfo = [
        latitude,
        longitude,
        name,
        country
    ];

    return cityInfo;

};

// دریافت اطلاعات آب‌وهوا

const getWeatherInfoFromApi = async latlng => {

    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latlng[0]}&longitude=${latlng[1]}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,cloud_cover,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=auto&forecast_days=7`;

    const result = await fetch(url);

    if (!result.ok) {
        throw new Error('خطا در دریافت اطلاعات آب‌وهوا');
    }

    const response = await result.json();

    if (!response.current || !response.daily) {
        throw new Error('اطلاعات آب‌وهوا دریافت نشد');
    }

    // اطلاعات آب‌وهوای فعلی

    const current = response.current;

    document.getElementById('cityName').textContent =
        `${latlng[2]}, ${latlng[3]}`;

    document.getElementById('coordinates').textContent =
        `Lat: ${latlng[0]} | Long: ${latlng[1]}`;

    document.getElementById('temperature').textContent =
        Math.round(current.temperature_2m);

    document.getElementById('feelsLike').textContent =
        Math.round(current.apparent_temperature) + '°C';

    document.getElementById('humidity').textContent =
        current.relative_humidity_2m + '%';

    document.getElementById('windSpeed').textContent =
        current.wind_speed_10m + ' km/h';

    document.getElementById('cloudCover').textContent =
        current.cloud_cover + '%';


    // احتمال بارندگی

    const rainChance =
        response.daily.precipitation_probability_max[0];

    document.getElementById('rainChance').textContent =
        rainChance + '%';

    document.getElementById('rainFill').style.width =
        rainChance + '%';


    // شدت وزش باد

    document.getElementById('windChance').textContent =
        current.wind_speed_10m + ' km/h';

    document.querySelector('.wind-fill').style.width =
        Math.min(current.wind_speed_10m, 100) + '%';


    // میزان ابرناکی

    document.getElementById('cloudChance').textContent =
        current.cloud_cover + '%';

    document.getElementById('cloudFill').style.width =
        current.cloud_cover + '%';


    // تشخیص وضعیت آب‌وهوا

    const weatherInfo = getWeatherDescription(current.weather_code);

    document.getElementById('weatherDescription').textContent =
        weatherInfo.description;

    document.getElementById('weatherStatus').textContent =
        weatherInfo.description;

    document.getElementById('weatherIcon').textContent =
        weatherInfo.icon;


    // تغییر تم سایت

    document.body.classList.remove(
        'theme-sunny',
        'theme-cloudy',
        'theme-rainy',
        'theme-sunset'
    );

    document.body.classList.add(weatherInfo.theme);

    // پیش‌بینی 7 روز آینده

    const forecast = response.daily;

    let forecastHTML = '';

    for (let i = 0; i < forecast.time.length; i++) {

        let dayName = '';

        if (i === 0) {

            dayName = 'امروز';

        } else if (i === 1) {

            dayName = 'فردا';

        } else {

            dayName = new Date(forecast.time[i] + 'T12:00:00')
                .toLocaleDateString('fa-IR', {
                    weekday: 'long'
                });

        }


        // وضعیت آب‌وهوای هر روز

        const dayWeather = getWeatherDescription(
            forecast.weather_code[i]
        );


        // ساخت کارت پیش‌بینی

        forecastHTML += `
            <div class="forecast-card glass-card">

                <span class="forecast-day">
                    ${dayName}
                </span>

                <span class="forecast-icon">
                    ${dayWeather.icon}
                </span>

                <strong>
                    ${Math.round(forecast.temperature_2m_max[i])}°
                </strong>

                <span class="forecast-condition">
                    ${dayWeather.description}
                </span>

                <div class="forecast-rain">
                    🌧 ${forecast.precipitation_probability_max[i]}%
                </div>

            </div>
        `;

    }


    // نمایش کارت‌ها در HTML

    document.getElementById('forecastGrid').innerHTML =
        forecastHTML;


    // زمان آخرین به‌روزرسانی

    document.getElementById('lastUpdate').textContent =
        new Date().toLocaleTimeString('fa-IR', {
            hour: '2-digit',
            minute: '2-digit'
        });

};

// تشخیص وضعیت آب‌وهوا

const getWeatherDescription = code => {

    let description = '';
    let icon = '';
    let theme = '';

    if (code === 0) {

        description = 'آسمان صاف و آفتابی';
        icon = '☀️';
        theme = 'theme-sunny';

    } else if (code === 1) {

        description = 'عمدتاً صاف';
        icon = '🌤️';
        theme = 'theme-sunny';

    } else if (code === 2) {

        description = 'نیمه ابری';
        icon = '⛅';
        theme = 'theme-sunny';

    } else if (code === 3) {

        description = 'هوای ابری';
        icon = '☁️';
        theme = 'theme-cloudy';

    } else if (code === 45 || code === 48) {

        description = 'هوای مه‌آلود';
        icon = '🌫️';
        theme = 'theme-cloudy';

    } else if (code >= 51 && code <= 67) {

        description = 'هوای بارانی';
        icon = '🌧️';
        theme = 'theme-rainy';

    } else if (code >= 71 && code <= 77) {

        description = 'هوای برفی';
        icon = '❄️';
        theme = 'theme-cloudy';

    } else if (code >= 80 && code <= 82) {

        description = 'رگبار باران';
        icon = '🌦️';
        theme = 'theme-rainy';

    } else if (code === 85 || code === 86) {

        description = 'رگبار برف';
        icon = '🌨️';
        theme = 'theme-cloudy';

    } else if (code >= 95 && code <= 99) {

        description = 'هوای طوفانی';
        icon = '⛈️';
        theme = 'theme-rainy';

    } else {

        description = 'وضعیت جوی نامشخص';
        icon = '🌤️';
        theme = 'theme-cloudy';

    }

    return {
        description,
        icon,
        theme
    };

};

// بارگذاری آخرین شهر ذخیره‌شده

window.addEventListener('DOMContentLoaded', async () => {

    const lastCity = localStorage.getItem('lastCity');

    if (lastCity) {

        cityInput.value = lastCity;

        searchBtn.disabled = true;
        searchBtn.textContent = 'در حال بارگذاری...';

        try {

            const latlng = await getLatLng(lastCity);

            if (latlng !== null) {
                await getWeatherInfoFromApi(latlng);
            }

        } catch (error) {

            console.error(error);

        } finally {

            searchBtn.disabled = false;
            searchBtn.textContent = 'جستجو';

        }

    }

});

