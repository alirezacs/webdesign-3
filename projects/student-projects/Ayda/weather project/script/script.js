/* ================================================================
   HAVA — bilingual weather app
   Data: Open-Meteo (no API key)
   Reverse geocoding: BigDataCloud (no API key)
   ================================================================ */

/* ---------------- WEATHER CODE MAP ---------------- */
const WEATHER = {
  0: { key: 'clear', category: 'clear' },
  1: { key: 'mainlyClear', category: 'partly' },
  2: { key: 'partlyCloudy', category: 'partly' },
  3: { key: 'overcast', category: 'cloudy' },
  45: { key: 'fog', category: 'fog' },
  48: { key: 'icyFog', category: 'fog' },
  51: { key: 'lightDrizzle', category: 'drizzle' },
  53: { key: 'moderateDrizzle', category: 'drizzle' },
  55: { key: 'denseDrizzle', category: 'drizzle' },
  56: { key: 'lightFreezingDrizzle', category: 'drizzle' },
  57: { key: 'heavyFreezingDrizzle', category: 'drizzle' },
  61: { key: 'slightRain', category: 'rain' },
  63: { key: 'moderateRain', category: 'rain' },
  65: { key: 'heavyRain', category: 'rain' },
  66: { key: 'lightFreezingRain', category: 'rain' },
  67: { key: 'heavyFreezingRain', category: 'rain' },
  71: { key: 'slightSnow', category: 'snow' },
  73: { key: 'moderateSnow', category: 'snow' },
  75: { key: 'heavySnow', category: 'snow' },
  77: { key: 'snowGrains', category: 'snow' },
  80: { key: 'slightRainShowers', category: 'rain' },
  81: { key: 'moderateRainShowers', category: 'rain' },
  82: { key: 'violentRainShowers', category: 'rain' },
  85: { key: 'slightSnowShowers', category: 'snow' },
  86: { key: 'heavySnowShowers', category: 'snow' },
  95: { key: 'thunderstorm', category: 'thunder' },
  96: { key: 'thunderstormSlightHail', category: 'thunder' },
  99: { key: 'thunderstormHeavyHail', category: 'thunder' },
  default: { key: 'unknown', category: 'cloudy' }
};

function wx(code) { return WEATHER[code] || WEATHER.default; }

/* ---------------- TRANSLATIONS ---------------- */
const T = {
  en: {
    tagline: 'The sky, translated.',
    searchPlaceholder: 'Search city…',
    searchAria: 'Search for a city',
    locate: 'Use my location',
    clearSearch: 'Clear search',
    myLocation: 'My location',
    now: 'Now',
    today: 'Today',
    tomorrow: 'Tomorrow',
    next24: 'Next 24 hours',
    sevenDay: '7-day forecast',
    details: 'Details',
    sunTitle: 'Sun journey',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    daylight: 'Daylight',
    feelsLike: 'Feels like',
    humidity: 'Humidity',
    relativeHumidity: 'Relative humidity',
    wind: 'Wind',
    gusts: 'gusts',
    pressure: 'Pressure',
    pressureMsl: 'Mean sea level',
    uv: 'UV index',
    airQuality: 'Air quality',
    unavailable: 'Unavailable',
    good: 'Good',
    fair: 'Fair',
    moderate: 'Moderate',
    poor: 'Poor',
    veryPoor: 'Very poor',
    extremelyPoor: 'Extremely poor',
    low: 'Low',
    high: 'High',
    veryHigh: 'Very high',
    extreme: 'Extreme',
    skyNote: 'Sky note',
    updated: 'Updated',
    localTime: 'local time',
    dataBy: 'Weather data by Open-Meteo · Reverse geocoding by BigDataCloud',
    errorLoad: 'Could not load weather. Check your connection and try again.',
    cityNotFound: 'City not found. Try another spelling.',
    locationDenied: 'Location permission denied. Search for a city instead.',
    geoUnsupported: 'Geolocation is not supported in this browser.',
    searchHint: 'Type at least 2 characters',
    warmerYesterday: '{n} warmer than yesterday',
    colderYesterday: '{n} colder than yesterday',
    sameYesterday: 'About the same as yesterday',
    beforeSunrise: 'Before sunrise',
    afterSunset: 'After sunset',
    daylightDuration: '{h}h {m}m of daylight',
    weather: {
      clear: 'Clear sky', mainlyClear: 'Mainly clear', partlyCloudy: 'Partly cloudy',
      overcast: 'Overcast', fog: 'Fog', icyFog: 'Icy fog',
      lightDrizzle: 'Light drizzle', moderateDrizzle: 'Moderate drizzle', denseDrizzle: 'Dense drizzle',
      lightFreezingDrizzle: 'Light freezing drizzle', heavyFreezingDrizzle: 'Heavy freezing drizzle',
      slightRain: 'Slight rain', moderateRain: 'Moderate rain', heavyRain: 'Heavy rain',
      lightFreezingRain: 'Light freezing rain', heavyFreezingRain: 'Heavy freezing rain',
      slightSnow: 'Slight snow', moderateSnow: 'Moderate snow', heavySnow: 'Heavy snow', snowGrains: 'Snow grains',
      slightRainShowers: 'Slight rain showers', moderateRainShowers: 'Moderate rain showers', violentRainShowers: 'Violent rain showers',
      slightSnowShowers: 'Slight snow showers', heavySnowShowers: 'Heavy snow showers',
      thunderstorm: 'Thunderstorm', thunderstormSlightHail: 'Thunderstorm with slight hail',
      thunderstormHeavyHail: 'Thunderstorm with heavy hail', unknown: 'Unknown'
    },
    windDirs: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
    activities: {
      walk: 'A good day for a walk.',
      hydrate: 'Hot one — keep water close.',
      stayIn: 'Better to stay cozy indoors.',
      drive: 'Low visibility — take it slow on the road.',
      cozy: 'Soft skies. A slow cup of tea fits.',
      breathe: 'Fresh air and open windows.'
    },
    skyNotes: {
      clear: ['The sky is a clean page today.', 'Sunlight is doing its quiet work.', 'Clear skies make an easy invitation to step outside.'],
      partly: ['Clouds and sun are sharing the sky today.', 'A little light, a little shade — the day keeps its balance.', 'The sky cannot decide between bright and soft.'],
      cloudy: ['A soft grey blanket is stretched over the city.', 'The clouds are taking their time today.', 'The sky is calm and a little inward.'],
      fog: ['Fog has softened the edges of the world.', 'Today feels closer and more mysterious.', 'The mist is holding the streets in a quiet hush.'],
      drizzle: ['Light drizzle is brushing the city with tiny strokes.', 'Small drops are setting a slow rhythm for the day.', 'The air smells of rain and fresh pavement.'],
      rain: ['Rain is writing its own story on the windows.', 'The city has been given the sound of rain today.', 'Take an umbrella — the sky has a mood to pour.'],
      snow: ['Snow is turning the city quiet and white.', 'The silence of snow is the most beautiful sound today.', 'Flakes are settling softly on the ground.'],
      thunder: ['Thunder has a story to tell today.', 'The sky speaks up sometimes — today is one of those days.', 'The storm is letting off energy. Stay cozy inside.'],
      default: ['The sky has its own mood today.', 'Weather always has something to say.', 'Let the sky set the pace today.']
    }
  },
  fa: {
    tagline: 'آسمان، ترجمه‌شده.',
    searchPlaceholder: 'جستجوی شهر…',
    searchAria: 'جستجوی شهر',
    locate: 'موقعیت من',
    clearSearch: 'پاک کردن جستجو',
    myLocation: 'موقعیت من',
    now: 'اکنون',
    today: 'امروز',
    tomorrow: 'فردا',
    next24: '۲۴ ساعت آینده',
    sevenDay: 'پیش‌بینی ۷ روزه',
    details: 'جزئیات',
    sunTitle: 'سفر خورشید',
    sunrise: 'طلوع',
    sunset: 'غروب',
    daylight: 'روشنایی روز',
    feelsLike: 'حس واقعی',
    humidity: 'رطوبت',
    relativeHumidity: 'رطوبت نسبی',
    wind: 'باد',
    gusts: 'تندباد',
    pressure: 'فشار هوا',
    pressureMsl: 'سطح دریا',
    uv: 'شاخص UV',
    airQuality: 'کیفیت هوا',
    unavailable: 'نامشخص',
    good: 'خوب',
    fair: 'قابل قبول',
    moderate: 'متوسط',
    poor: 'ضعیف',
    veryPoor: 'خیلی ضعیف',
    extremelyPoor: 'بسیار خطرناک',
    low: 'کم',
    high: 'زیاد',
    veryHigh: 'خیلی زیاد',
    extreme: 'بحرانی',
    skyNote: 'یادداشت آسمان',
    updated: 'به‌روزرسانی',
    localTime: 'به وقت محلی',
    dataBy: 'داده‌های هوا از Open-Meteo · جغرافیای معکوس از BigDataCloud',
    errorLoad: 'هوا بارگذاری نشد. اتصال را بررسی کنید و دوباره تلاش کنید.',
    cityNotFound: 'شهر پیدا نشد. املای دیگری را امتحان کنید.',
    locationDenied: 'دسترسی به موقعیت مکانی رد شد. شهر را جستجو کنید.',
    geoUnsupported: 'مرورگر شما از موقعیت‌یابی پشتیبانی نمی‌کند.',
    searchHint: 'حداقل ۲ حرف تایپ کنید',
    warmerYesterday: '{n} گرم‌تر از دیروز',
    colderYesterday: '{n} سردتر از دیروز',
    sameYesterday: 'تقریباً مثل دیروز',
    beforeSunrise: 'پیش از طلوع',
    afterSunset: 'پس از غروب',
    daylightDuration: '{h} ساعت و {m} دقیقه روشنایی',
    weather: {
      clear: 'آسمان صاف', mainlyClear: 'تقریباً صاف', partlyCloudy: 'نیمه‌ابری',
      overcast: 'ابری', fog: 'مه‌آلود', icyFog: 'مه یخ‌زده',
      lightDrizzle: 'نم‌نم سبک', moderateDrizzle: 'نم‌نم متوسط', denseDrizzle: 'نم‌نم شدید',
      lightFreezingDrizzle: 'نم‌نم یخ‌زده سبک', heavyFreezingDrizzle: 'نم‌نم یخ‌زده شدید',
      slightRain: 'باران سبک', moderateRain: 'باران متوسط', heavyRain: 'باران شدید',
      lightFreezingRain: 'باران یخ‌زده سبک', heavyFreezingRain: 'باران یخ‌زده شدید',
      slightSnow: 'برف سبک', moderateSnow: 'برف متوسط', heavySnow: 'برف شدید', snowGrains: 'دانه‌های برف',
      slightRainShowers: 'رگبار سبک', moderateRainShowers: 'رگبار متوسط', violentRainShowers: 'رگبار شدید',
      slightSnowShowers: 'رگبار برف سبک', heavySnowShowers: 'رگبار برف شدید',
      thunderstorm: 'رعد و برق', thunderstormSlightHail: 'رعد و برق با تگرگ سبک',
      thunderstormHeavyHail: 'رعد و برق با تگرگ شدید', unknown: 'نامشخص'
    },
    windDirs: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
    activities: {
      walk: 'هوای خوبی برای پیاده‌روی است.',
      hydrate: 'گرم است — آب همراه داشته باشید.',
      stayIn: 'بهتر است داخل خانه بمانید.',
      drive: 'دید کم است — با احتیاط رانندگی کنید.',
      cozy: 'هوای آرام. یک فنجان چای می‌چسبد.',
      breathe: 'هوای تازه و پنجره‌های باز.'
    },
    skyNotes: {
      clear: ['آسمان امروز صفحه‌ای تمیز است.', 'نور خورشید بی‌صدا کار خود را می‌کند.', 'آسمان صاف دعوتی آسان برای قدم زدن است.'],
      partly: ['ابر و خورشید امروز آسمان را تقسیم کرده‌اند.', 'کمی نور، کمی سایه — روز تعادلش را حفظ می‌کند.', 'آسمان بین روشن و نرم مردد است.'],
      cloudy: ['پتوی خاکستری نرمی روی شهر کشیده شده.', 'ابرها امروز وقت می‌گذارند.', 'آسمان آرام و کمی درون‌گراست.'],
      fog: ['مه لبه‌های جهان را نرم کرده.', 'امروز نزدیک‌تر و مرموزتر حس می‌شود.', 'مه خیابان‌ها را در سکوتی آرام نگه داشته.'],
      drizzle: ['نم‌نم سبک شهر را با ضربه‌های ریز نوازش می‌دهد.', 'قطره‌های کوچک ریتمی آرام برای امروز می‌سازند.', 'هوا بوی باران و آسفالت تازه می‌دهد.'],
      rain: ['باران داستان خودش را روی پنجره‌ها می‌نویسد.', 'امروز به شهر صدای باران هدیه شده.', 'چتر بردارید — آسمان حال باریدن دارد.'],
      snow: ['برف شهر را آرام و سفید می‌کند.', 'سکوت برف زیباترین صدای امروز است.', 'دانه‌های برف نرم روی زمین می‌نشینند.'],
      thunder: ['رعد امروز داستانی برای گفتن دارد.', 'آسمان گاهی بلند حرف می‌زند — امروز یکی از آن روزهاست.', 'طوفان انرژی خالی می‌کند. داخل بمانید.'],
      default: ['آسمان امروز حال خودش را دارد.', 'هوا همیشه چیزی برای گفتن دارد.', 'بگذارید آسمان امروز ریتم را تعیین کند.']
    }
  }
};

/* ---------------- STATE ---------------- */
const state = {
  lang: localStorage.getItem('hava-lang') || 'en',
  unit: localStorage.getItem('hava-unit') || 'c',
  place: { name: 'Tehran', country: 'Iran', admin1: '', lat: 35.6892, lon: 51.3890, timezone: 'Asia/Tehran' },
  data: null,
  air: null,
  clockTimer: null,
  sky: { raf: null, set: null, start: null, stop: null }
};

const $ = id => document.getElementById(id);

/* ---------------- HELPERS ---------------- */
function t(key) { return (T[state.lang] && T[state.lang][key]) || key; }
function wxText(code) { return T[state.lang].weather[wx(code).key] || T[state.lang].weather.unknown; }

function toFa(s) { return String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]); }

function fmtTemp(c) {
  if (c == null || isNaN(c)) return '—';
  const v = state.unit === 'f' ? c * 9 / 5 + 32 : c;
  return Math.round(v) + '°';
}
function fmtTempFull(c) {
  if (c == null || isNaN(c)) return '—';
  const v = state.unit === 'f' ? c * 9 / 5 + 32 : c;
  return Math.round(v) + (state.unit === 'f' ? '°F' : '°C');
}
function fmtNum(n) {
  if (n == null) return '—';
  return state.lang === 'fa' ? toFa(n) : String(n);
}

function windDir(deg) {
  if (deg == null) return '';
  const dirs = T[state.lang].windDirs;
  const i = Math.round(deg / 45) % 8;
  return dirs[i];
}

/* Parse an Open-Meteo ISO string like "2024-01-15T06:00" that is
   already in the location's local time. Returns real UTC ms. */
function parseLocalIso(iso, offsetSec) {
  let s = iso;
  if (s.length === 16) s += ':00';
  return Date.parse(s + 'Z') - offsetSec * 1000;
}

/* "Now" at location expressed as UTC-ms (Date.now() + offset). */
function localNow(offsetSec) {
  return new Date(Date.now() + offsetSec * 1000);
}

function formatLocalTime(iso, lang) {
  const h = parseInt(iso.slice(11, 13), 10);
  const m = parseInt(iso.slice(14, 16), 10);
  if (lang === 'fa') return toFa(String(h).padStart(2, '0')) + ':' + toFa(String(m).padStart(2, '0'));
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

function fmtHour(iso, lang) { return formatLocalTime(iso, lang); }

function dayName(iso, lang, index) {
  if (index === 0) return t('today');
  if (index === 1) return t('tomorrow');
  const d = new Date(iso + 'T12:00:00Z');
  return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-US',
    { weekday: 'long', timeZone: 'UTC' }).format(d);
}

function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s == null ? '' : String(s);
  return div.innerHTML;
}

function countryFlag(code) {
  if (!code || code.length !== 2) return '🌍';
  const A = 0x1F1E6;
  return String.fromCodePoint(
    A + code.charCodeAt(0) - 65,
    A + code.charCodeAt(1) - 65
  );
}

function uvLabel(v) {
  if (v == null || isNaN(v)) return t('unavailable');
  if (v < 3) return t('low');
  if (v < 6) return t('moderate');
  if (v < 8) return t('high');
  if (v < 11) return t('veryHigh');
  return t('extreme');
}

function aqiLabel(v) {
  if (v == null || isNaN(v)) return t('unavailable');
  if (v <= 20) return t('good');
  if (v <= 40) return t('fair');
  if (v <= 60) return t('moderate');
  if (v <= 80) return t('poor');
  if (v <= 100) return t('veryPoor');
  return t('extremelyPoor');
}

/* ---------------- ICONS ---------------- */
function icon(code, isDay = true, size = 'md') {
  const cat = wx(code).category;
  const cls = size === 'lg' ? 'lg' : size === 'sm' ? 'sm' : '';
  const wrap = inner => `<svg class="wi ${cls}" viewBox="0 0 64 64" aria-hidden="true">${inner}</svg>`;

  const sunRays = Array.from({ length: 8 }, (_, i) => {
    const a = i * Math.PI / 4;
    const x1 = 32 + Math.cos(a) * 14, y1 = 32 + Math.sin(a) * 14;
    const x2 = 32 + Math.cos(a) * 19, y2 = 32 + Math.sin(a) * 19;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }).join('');

  const sun = `<g class="wi-sun">
    <circle cx="32" cy="32" r="10" fill="#FDB813"/>
    <g stroke="#FDB813" stroke-width="2.5" stroke-linecap="round">${sunRays}</g>
  </g>`;

  const moon = `<g class="wi-moon">
    <path d="M42 34a14 14 0 0 1-17-17 15 15 0 1 0 17 17Z" fill="#E5E7EB"/>
    <circle cx="46" cy="18" r="1.2" fill="#fff"/>
    <circle cx="50" cy="26" r="0.9" fill="#fff"/>
    <circle cx="40" cy="14" r="0.8" fill="#fff"/>
  </g>`;

  const cloud = `<g class="wi-cloud" fill="#E5E7EB">
    <circle cx="20" cy="38" r="9"/>
    <circle cx="32" cy="30" r="14"/>
    <circle cx="46" cy="36" r="10"/>
    <rect x="11" y="38" width="45" height="8" rx="4"/>
  </g>`;

  const smallCloud = `<g class="wi-cloud" fill="#E5E7EB" opacity="0.95">
    <circle cx="26" cy="42" r="7"/>
    <circle cx="36" cy="36" r="10"/>
    <circle cx="46" cy="42" r="7"/>
    <rect x="19" y="42" width="34" height="6" rx="3"/>
  </g>`;

  switch (cat) {
    case 'clear':
      return wrap(isDay ? sun : moon);
    case 'partly':
      return wrap(isDay
        ? `<g transform="translate(8 -2)">${sun}</g>${smallCloud}`
        : `<g transform="translate(8 -2)">${moon}</g>${smallCloud}`);
    case 'cloudy':
      return wrap(`<g transform="translate(-4 2)" opacity="0.55">${cloud}</g>${cloud}`);
    case 'fog':
      return wrap(`${cloud}<g class="wi-fog" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round">
        <line x1="18" y1="50" x2="46" y2="50"/>
        <line x1="22" y1="56" x2="42" y2="56"/>
      </g>`);
    case 'drizzle':
      return wrap(`${cloud}<g fill="#7DD3FC">
        <circle class="wi-drop" cx="24" cy="52" r="1.6"/>
        <circle class="wi-drop" cx="34" cy="52" r="1.6"/>
        <circle class="wi-drop" cx="44" cy="52" r="1.6"/>
      </g>`);
    case 'rain':
      return wrap(`${cloud}<g fill="#38BDF8">
        <rect class="wi-drop" x="22" y="50" width="2.4" height="8" rx="1.2"/>
        <rect class="wi-drop" x="31" y="50" width="2.4" height="10" rx="1.2"/>
        <rect class="wi-drop" x="40" y="50" width="2.4" height="8" rx="1.2"/>
      </g>`);
    case 'snow':
      return wrap(`${cloud}<g fill="#E0F2FE">
        <circle class="wi-snow" cx="24" cy="54" r="2"/>
        <circle class="wi-snow" cx="34" cy="54" r="2"/>
        <circle class="wi-snow" cx="44" cy="54" r="2"/>
      </g>`);
    case 'thunder':
      return wrap(`${cloud}<g class="wi-bolt">
        <path d="M34 44l-8 12h5l-2 8 9-12h-5z" fill="#FACC15"/>
      </g>`);
    default:
      return wrap(cloud);
  }
}

/* ---------------- SKY CANVAS ---------------- */
function initSky() {
  const canvas = $('skyCanvas');
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  let particles = [];
  let mode = 'clear';
  let isDay = true;
  let lastLightning = 0;
  let lightningFlash = 0;
  let t = 0;
  let running = false;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    dpr = window.devicePixelRatio || 1;
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    particles = [];
    if (mode === 'clear' && !isDay) {
      const n = Math.round((w * h) / 22000);
      for (let i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.8,
          r: Math.random() * 1.4 + 0.4,
          tw: Math.random() * Math.PI * 2,
          ts: 0.5 + Math.random() * 2
        });
      }
    } else if (mode === 'partly') {
      const n = 6;
      for (let i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.7 + h * 0.1,
          r: 40 + Math.random() * 70,
          vx: (Math.random() - 0.5) * 0.15,
          alpha: 0.04 + Math.random() * 0.05
        });
      }
    } else if (mode === 'cloudy' || mode === 'fog') {
      const n = mode === 'fog' ? 5 : 7;
      for (let i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.7 + h * 0.1,
          r: 50 + Math.random() * 80,
          vx: (Math.random() - 0.5) * (mode === 'fog' ? 0.08 : 0.15),
          alpha: 0.05 + Math.random() * 0.05
        });
      }
    } else if (mode === 'rain' || mode === 'drizzle') {
      const n = mode === 'rain' ? 120 : 60;
      for (let i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          len: mode === 'rain' ? 12 + Math.random() * 14 : 6 + Math.random() * 6,
          v: mode === 'rain' ? 8 + Math.random() * 6 : 3 + Math.random() * 2,
          a: 0.25 + Math.random() * 0.4
        });
      }
    } else if (mode === 'snow') {
      for (let i = 0; i < 80; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 2.5,
          vx: (Math.random() - 0.5) * 0.4,
          vy: 0.3 + Math.random() * 0.8,
          a: 0.5 + Math.random() * 0.4,
          ph: Math.random() * Math.PI * 2
        });
      }
    } else if (mode === 'thunder') {
      for (let i = 0; i < 120; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          len: 10 + Math.random() * 12,
          v: 9 + Math.random() * 5,
          a: 0.15 + Math.random() * 0.35
        });
      }
    }
  }

  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    t += 0.016;

    if (mode === 'clear') {
      if (!isDay) {
        for (const p of particles) {
          const a = 0.5 + 0.5 * Math.sin(t * p.ts + p.tw);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${a * 0.9})`;
          ctx.fill();
        }
      } else {
        const grad = ctx.createRadialGradient(w * 0.82, h * 0.18, 0, w * 0.82, h * 0.18, w * 0.5);
        grad.addColorStop(0, 'rgba(253,184,19,0.16)');
        grad.addColorStop(1, 'rgba(253,184,19,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
    } else if (mode === 'partly' || mode === 'cloudy' || mode === 'fog') {
      for (const p of particles) {
        p.x += p.vx;
        if (p.x > w + p.r) p.x = -p.r;
        if (p.x < -p.r) p.x = w + p.r;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        const extra = mode === 'fog' ? 0.06 : 0;
        g.addColorStop(0, `rgba(220,230,245,${p.alpha + extra})`);
        g.addColorStop(1, 'rgba(220,230,245,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (mode === 'rain' || mode === 'drizzle' || mode === 'thunder') {
      ctx.strokeStyle = 'rgba(180,220,255,0.55)';
      ctx.lineWidth = mode === 'drizzle' ? 1 : 1.3;
      ctx.lineCap = 'round';
      for (const p of particles) {
        p.y += p.v;
        p.x -= p.v * 0.18;
        if (p.y > h) { p.y = -p.len; p.x = Math.random() * w; }
        if (p.x < -5) p.x = w + 5;
        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.len * 0.18, p.y - p.len);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (mode === 'thunder') {
        const now = performance.now();
        if (now - lastLightning > 2500 + Math.random() * 3000) {
          lastLightning = now;
          lightningFlash = 1;
        }
        if (lightningFlash > 0) {
          ctx.fillStyle = `rgba(250,204,21,${lightningFlash * 0.1})`;
          ctx.fillRect(0, 0, w, h);
          lightningFlash -= 0.04;
        }
      }
    } else if (mode === 'snow') {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      for (const p of particles) {
        p.ph += 0.02;
        p.x += Math.sin(p.ph) * 0.5 + p.vx;
        p.y += p.vy;
        if (p.y > h) { p.y = -p.r; p.x = Math.random() * w; }
        if (p.x < -5) p.x = w + 5;
        if (p.x > w + 5) p.x = -5;
        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    state.sky.raf = requestAnimationFrame(draw);
  }

  function set(m, day) {
    mode = m;
    isDay = day;
    resize();
    seed();
  }

  window.addEventListener('resize', () => { resize(); seed(); });

  state.sky.set = set;
  state.sky.start = () => {
    if (running) return;
    running = true;
    resize();
    seed();
    draw();
  };
  state.sky.stop = () => {
    running = false;
    if (state.sky.raf) {
      cancelAnimationFrame(state.sky.raf);
      state.sky.raf = null;
    }
  };
}

/* ---------------- API ---------------- */
async function fetchWeather(place) {
  const params = new URLSearchParams({
    latitude: place.lat,
    longitude: place.lon,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,pressure_msl',
    hourly: 'temperature_2m,weather_code,precipitation_probability,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max',
    timezone: 'auto',
    past_days: 1,
    forecast_days: 8,
    wind_speed_unit: 'kmh'
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!res.ok) throw new Error('forecast failed');
  return res.json();
}

async function fetchAir(place) {
  try {
    const params = new URLSearchParams({
      latitude: place.lat,
      longitude: place.lon,
      current: 'european_aqi,us_aqi'
    });
    const res = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${params}`);
    if (!res.ok) return null;
    return res.json();
  } catch { return null; }
}

async function searchCities(q, lang) {
  const params = new URLSearchParams({
    name: q,
    count: 8,
    language: lang === 'fa' ? 'fa' : 'en',
    format: 'json'
  });
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
  if (!res.ok) return [];
  const data = await res.json();
  return data.results || [];
}

async function reverseGeocode(lat, lon, lang) {
  try {
    const params = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      localityLanguage: lang === 'fa' ? 'fa' : 'en'
    });
    const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?${params}`);
    if (!res.ok) return null;
    return res.json();
  } catch { return null; }
}

/* ---------------- RENDER ---------------- */
function render() {
  const d = state.data;
  if (!d) return;
  const cur = d.current;
  const daily = d.daily;
  const cw = wx(cur.weather_code);
  const isDay = cur.is_day === 1;
  const offset = d.utc_offset_seconds;

  document.body.dataset.theme = cw.category;
  document.body.dataset.day = isDay ? 'day' : 'night';
  state.sky.set && state.sky.set(cw.category, isDay);

  $('locationName').textContent = state.place.name || '';
  const sub = [state.place.admin1, state.place.country].filter(Boolean).join(' · ');
  $('locationSub').textContent = sub || state.place.country || '';

  $('currentTemp').textContent = fmtTemp(cur.temperature_2m);
  $('currentCondition').textContent = wxText(cur.weather_code);
  $('feelsLine').textContent = `${t('feelsLike')} ${fmtTempFull(cur.apparent_temperature)}`;
  $('currentIcon').innerHTML = icon(cur.weather_code, isDay, 'lg');

  // With past_days=1, daily index 0 = yesterday, index 1 = today
  const todayIdx = 1;
  $('highTemp').textContent = fmtTempFull(daily.temperature_2m_max[todayIdx]);
  $('lowTemp').textContent = fmtTempFull(daily.temperature_2m_min[todayIdx]);

  const yesterdayMax = daily.temperature_2m_max[0];
  const todayMax = daily.temperature_2m_max[todayIdx];
  let diffC = todayMax - yesterdayMax;
  let diffShow = state.unit === 'f' ? diffC * 9 / 5 : diffC;
  diffShow = Math.round(diffShow);
  const diffEl = $('yesterdayDiff');
  if (Math.abs(diffShow) < 1) {
    diffEl.textContent = t('sameYesterday');
    diffEl.className = 'diff-pill';
  } else {
    const tmpl = diffShow > 0 ? t('warmerYesterday') : t('colderYesterday');
    const numStr = (state.lang === 'fa' ? toFa(Math.abs(diffShow)) : Math.abs(diffShow)) + '°';
    diffEl.textContent = tmpl.replace('{n}', numStr);
    diffEl.className = 'diff-pill ' + (diffShow > 0 ? 'warmer' : 'colder');
  }
  diffEl.hidden = false;

  // Date
  const nowLocal = localNow(offset);
  const dateFmt = new Intl.DateTimeFormat(state.lang === 'fa' ? 'fa-IR' : 'en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
  });
  $('localDate').textContent = dateFmt.format(nowLocal);

  // Updated
  if (state.clockTimer) clearInterval(state.clockTimer);
  updateClock();
  state.clockTimer = setInterval(updateClock, 1000);

  renderMetrics(cur, daily, todayIdx);
  renderSun(daily, todayIdx);
  renderHourly(d);
  renderDaily(daily);
  renderNote(cw, cur);
}

function updateClock() {
  if (!state.data) return;
  const offset = state.data.utc_offset_seconds;
  const now = localNow(offset);
  const h = now.getUTCHours();
  const m = now.getUTCMinutes();
  const s = now.getUTCSeconds();
  let str;
  if (state.lang === 'fa') {
    str = toFa(String(h).padStart(2, '0')) + ':' + toFa(String(m).padStart(2, '0')) + ':' + toFa(String(s).padStart(2, '0'));
  } else {
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    str = `${h12}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} ${ampm}`;
  }
  const updatedEl = $('updatedLine');
  if (updatedEl) updatedEl.textContent = `${t('updated')} ${str} ${t('localTime')}`;
}

function renderMetrics(cur, daily, todayIdx) {
  const uv = daily.uv_index_max[todayIdx];
  const aqi = state.air && state.air.current ? state.air.current.european_aqi : null;

  const cards = [
    { icon: '🌡️', label: t('feelsLike'), value: fmtTempFull(cur.apparent_temperature), sub: '' },
    { icon: '💧', label: t('humidity'), value: fmtNum(cur.relative_humidity_2m) + '%', sub: t('relativeHumidity') },
    {
      icon: '💨', label: t('wind'), value: fmtNum(Math.round(cur.wind_speed_10m)) + ' km/h',
      sub: `${windDir(cur.wind_direction_10m)} · ${t('gusts')} ${fmtNum(Math.round(cur.wind_gusts_10m))}`
    },
    { icon: '🌊', label: t('pressure'), value: fmtNum(Math.round(cur.pressure_msl)) + ' hPa', sub: t('pressureMsl') },
    { icon: '☀️', label: t('uv'), value: uv != null ? fmtNum(Math.round(uv)) : '—', sub: uvLabel(uv) },
    { icon: '🍃', label: t('airQuality'), value: aqi != null ? fmtNum(Math.round(aqi)) : '—', sub: aqiLabel(aqi) }
  ];

  $('metricsGrid').innerHTML = cards.map(c => `
    <div class="metric-card">
      <div class="metric-icon">${c.icon}</div>
      <div class="metric-label">${escapeHtml(c.label)}</div>
      <div class="metric-value">${escapeHtml(c.value)}</div>
      <div class="metric-sub">${escapeHtml(c.sub)}</div>
    </div>
  `).join('');
}

function renderSun(daily, todayIdx) {
  const offset = state.data.utc_offset_seconds;
  const sunrise = daily.sunrise[todayIdx];
  const sunset = daily.sunset[todayIdx];

  const sunriseMs = parseLocalIso(sunrise, offset);
  const sunsetMs = parseLocalIso(sunset, offset);
  const nowMs = Date.now();

  let pct = 0;
  if (nowMs < sunriseMs) pct = 0;
  else if (nowMs > sunsetMs) pct = 100;
  else pct = ((nowMs - sunriseMs) / (sunsetMs - sunriseMs)) * 100;

  $('sunProgress').style.setProperty('--sun-progress', pct.toFixed(2));
  $('sunDot').style.setProperty('--sun-progress', pct.toFixed(2));

  $('sunriseTime').textContent = formatLocalTime(sunrise, state.lang);
  $('sunsetTime').textContent = formatLocalTime(sunset, state.lang);

  const dayMs = sunsetMs - sunriseMs;
  const dh = Math.floor(dayMs / 3600000);
  const dm = Math.floor((dayMs % 3600000) / 60000);
  $('daylightLabel').textContent = t('daylightDuration')
    .replace('{h}', state.lang === 'fa' ? toFa(dh) : dh)
    .replace('{m}', state.lang === 'fa' ? toFa(dm) : dm);
}

function renderHourly(d) {
  const times = d.hourly.time;
  const offset = d.utc_offset_seconds;
  const nowMs = Date.now();

  let startIdx = 0;
  for (let i = 0; i < times.length; i++) {
    if (parseLocalIso(times[i], offset) >= nowMs - 30 * 60000) {
      startIdx = i;
      break;
    }
  }

  const end = Math.min(startIdx + 24, times.length);
  const nowLocal = localNow(offset);
  const nowH = nowLocal.getUTCHours();
  const nowD = nowLocal.getUTCDate();
  const nowM = nowLocal.getUTCMonth();

  let html = '';
  for (let i = startIdx; i < end; i++) {
    const iso = times[i];
    const h = parseInt(iso.slice(11, 13), 10);
    const day = parseInt(iso.slice(8, 10), 10);
    const month = parseInt(iso.slice(5, 7), 10) - 1;
    const isNow = h === nowH && day === nowD && month === nowM;
    const isDayH = d.hourly.is_day[i] === 1;
    const temp = d.hourly.temperature_2m[i];
    const pop = d.hourly.precipitation_probability[i];

    html += `
      <div class="hour-card${isNow ? ' now' : ''}">
        <div class="hour-label">${isNow ? t('now') : fmtHour(iso, state.lang)}</div>
        <div class="hour-icon">${icon(d.hourly.weather_code[i], isDayH, 'sm')}</div>
        <div class="hour-temp">${fmtTemp(temp)}</div>
        <div class="hour-precip${pop > 5 ? '' : ' empty'}">${pop > 5 ? fmtNum(pop) + '%' : ''}</div>
      </div>
    `;
  }
  $('hourlyStrip').innerHTML = html;
}

function renderDaily(daily) {
  const mins = [], maxs = [];
  for (let i = 1; i <= 7 && i < daily.time.length; i++) {
    mins.push(daily.temperature_2m_min[i]);
    maxs.push(daily.temperature_2m_max[i]);
  }
  const globalMin = Math.min(...mins);
  const globalMax = Math.max(...maxs);
  const span = globalMax - globalMin || 1;

  let html = '';
  for (let i = 1; i <= 7 && i < daily.time.length; i++) {
    const name = dayName(daily.time[i], state.lang, i - 1);
    const code = daily.weather_code[i];
    const min = daily.temperature_2m_min[i];
    const max = daily.temperature_2m_max[i];
    const pop = daily.precipitation_probability_max[i];
    const startPct = ((min - globalMin) / span) * 100;
    const endPct = ((max - globalMin) / span) * 100;

    html += `
      <div class="day-row${i === 1 ? ' today' : ''}">
        <div class="day-name">${escapeHtml(name)}</div>
        <div class="day-icon">${icon(code, true, 'sm')}</div>
        <div class="day-precip">${pop > 5 ? fmtNum(pop) + '%' : ''}</div>
        <div class="day-range" style="--start:${startPct.toFixed(1)};--end:${endPct.toFixed(1)}">
          <div class="range-fill"></div>
        </div>
        <div class="day-temps">
          <span class="low">${fmtTemp(min)}</span>
          <span class="high">${fmtTemp(max)}</span>
        </div>
      </div>
    `;
  }
  $('dailyList').innerHTML = html;
}

function renderNote(cw, cur) {
  const list = T[state.lang].skyNotes[cw.category] || T[state.lang].skyNotes.default;
  const note = list[Math.floor(Math.random() * list.length)];
  $('skyNote').textContent = note;

  let act = '';
  const temp = cur.temperature_2m;
  if (cw.category === 'clear' && temp > 12 && temp < 30) act = t('activities').walk;
  else if (temp > 33) act = t('activities').hydrate;
  else if (cw.category === 'rain' || cw.category === 'thunder') act = t('activities').stayIn;
  else if (cw.category === 'fog') act = t('activities').drive;
  else if (cw.category === 'snow') act = t('activities').cozy;
  else if (cw.category === 'clear' && temp < 10) act = t('activities').cozy;
  else if (cw.category === 'clear') act = t('activities').breathe;
  $('activityNote').textContent = act;
}

/* ---------------- ACTIONS ---------------- */
async function selectPlace(place) {
  state.place = place;
  localStorage.setItem('hava-place', JSON.stringify(place));
  await loadWeather();
}

async function loadWeather() {
  $('loadingBar').classList.add('active');
  document.body.classList.add('loading');
  try {
    const [data, air] = await Promise.all([
      fetchWeather(state.place),
      fetchAir(state.place)
    ]);
    state.data = data;
    state.air = air;
    render();
  } catch (err) {
    console.error(err);
    showToast(t('errorLoad'));
  } finally {
    $('loadingBar').classList.remove('active');
    document.body.classList.remove('loading');
  }
}

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem('hava-lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  $('langLabel').textContent = lang === 'fa' ? 'EN' : 'فا';
  updateStatic();
  if (state.data) render();
}

function updateStatic() {
  $('sunTitle').textContent = t('sunTitle');
  $('sunriseLabel').textContent = t('sunrise');
  $('sunsetLabel').textContent = t('sunset');
  $('hourlyTitle').textContent = t('next24');
  $('hourlyHint').textContent = t('localTime');
  $('dailyTitle').textContent = t('sevenDay');
  $('skyNoteEyebrow').textContent = t('skyNote');
  $('footerText').textContent = t('dataBy');
  $('searchInput').placeholder = t('searchPlaceholder');
  $('searchInput').setAttribute('aria-label', t('searchAria'));
  $('geoBtn').setAttribute('aria-label', t('locate'));
  $('clearSearch').setAttribute('aria-label', t('clearSearch'));
}

function setUnit(u) {
  state.unit = u;
  localStorage.setItem('hava-unit', u);
  $('unitLabel').textContent = u === 'f' ? '°F' : '°C';
  if (state.data) render();
}

let toastTimer;
function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
}

let searchTimer;
async function doSearch(q) {
  const results = await searchCities(q, state.lang);
  const el = $('suggestions');
  if (!results.length) {
    el.innerHTML = `<div class="suggestion-empty">${escapeHtml(t('cityNotFound'))}</div>`;
    el.classList.add('open');
    return;
  }
  el.innerHTML = results.map((r, i) => {
    const flag = countryFlag(r.country_code);
    const sub = [r.admin1, r.country].filter(Boolean).join(' · ');
    return `
      <button class="suggestion" type="button" data-idx="${i}" role="option">
        <span class="suggestion-flag">${flag}</span>
        <span class="suggestion-main">
          <strong>${escapeHtml(r.name)}</strong>
          <small>${escapeHtml(sub)}</small>
        </span>
        <span class="suggestion-arrow">›</span>
      </button>
    `;
  }).join('');
  el.classList.add('open');

  el.querySelectorAll('.suggestion').forEach(btn => {
    btn.addEventListener('click', () => {
      const r = results[parseInt(btn.dataset.idx, 10)];
      selectPlace({
        name: r.name,
        country: r.country || '',
        admin1: r.admin1 || '',
        lat: r.latitude,
        lon: r.longitude,
        timezone: r.timezone
      });
      $('suggestions').classList.remove('open');
      $('searchInput').value = '';
      $('searchBox').classList.remove('has-value');
    });
  });
}

async function useGeo() {
  if (!navigator.geolocation) {
    showToast(t('geoUnsupported'));
    return;
  }
  $('loadingBar').classList.add('active');
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    const rev = await reverseGeocode(lat, lon, state.lang);
    let name = t('myLocation');
    let country = '';
    let admin1 = '';
    if (rev) {
      name = rev.city || rev.locality || rev.principalSubdivision || t('myLocation');
      country = rev.countryName || '';
      admin1 = rev.principalSubdivision || '';
    }
    await selectPlace({ name, country, admin1, lat, lon });
  }, (err) => {
    $('loadingBar').classList.remove('active');
    showToast(err && err.code === 1 ? t('locationDenied') : t('errorLoad'));
  }, { timeout: 12000, enableHighAccuracy: false });
}

/* ---------------- EVENT WIRING ---------------- */
function wireEvents() {
  $('langBtn').addEventListener('click', () => setLang(state.lang === 'fa' ? 'en' : 'fa'));
  $('unitBtn').addEventListener('click', () => setUnit(state.unit === 'f' ? 'c' : 'f'));
  $('geoBtn').addEventListener('click', useGeo);

  const searchInput = $('searchInput');
  const searchBox = $('searchBox');
  const suggestions = $('suggestions');

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim();
    searchBox.classList.toggle('has-value', q.length > 0);
    clearTimeout(searchTimer);
    if (q.length < 2) {
      suggestions.classList.remove('open');
      return;
    }
    searchTimer = setTimeout(() => doSearch(q), 260);
  });

  $('clearSearch').addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    searchBox.classList.remove('has-value');
    suggestions.classList.remove('open');
  });

  document.addEventListener('click', (e) => {
    if (!searchBox.contains(e.target)) suggestions.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') suggestions.classList.remove('open');
  });
}

/* ---------------- INIT ---------------- */
async function init() {
  initSky();
  state.sky.start();

  setLang(state.lang);
  setUnit(state.unit);
  wireEvents();

  const saved = localStorage.getItem('hava-place');
  if (saved) {
    try { state.place = JSON.parse(saved); } catch { }
  }

  await loadWeather();
}

document.addEventListener('DOMContentLoaded', init);


