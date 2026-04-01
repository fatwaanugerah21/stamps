function getDate(dt) {
  const dateObj = new Date(dt * 1000);
  const dd = String(dateObj.getDate()).padStart(2, "0");
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const day = dayNames[(dateObj.getDay() + 6) % 7];

  const mmm = dateObj.toLocaleString("en-US", { month: "short" });
  const yyyy = dateObj.getFullYear();
  return `${day}, ${dd} ${mmm} ${yyyy}`;
}

async function main() {
  const API_KEY = "3a452cd87c82041ef13ea63382d1bf1d";
  const CITY = "Jakarta";
  const UNITS = "metric";

  const url = new URL(`https://api.openweathermap.org/data/2.5/forecast?q=${CITY}&units=${UNITS}&appid=${API_KEY}`);
  const response = await fetch(url);
  const data = await response.json();

  const list = data.list;
  const dateMap = {};
  for (const item of list) {
    const dt = item.dt;
    const temp = item.main.temp;
    const dateStr = getDate(dt);

    if (!dateMap[dateStr]) dateMap[dateStr] = [];
    dateMap[dateStr].push(temp);
  }

  const averaged = Object.entries(dateMap).map(([dateStr, temps]) => {
    const average = temps.reduce((sum, temp) => sum + temp, 0) / temps.length;
    return { dateStr, average };
  });

  averaged.forEach((item) => {
    console.log(`${item.dateStr}: ${item.average.toFixed(2)}°C`);
  });
}

main();