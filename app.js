const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const temperature = document.getElementById("temperature");
const cityName = document.getElementById("city-name");
const countryName = document.getElementById("country-name");

// Add event listener
searchButton.addEventListener("click", handleSearch);

function handleSearch() {
  const result = searchInput.value.trim();

  if (!result) {
    alert("Please enter a city name.");
    return;
  }

  const encodedCity = encodeURIComponent(result);
  const apiUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodedCity}?unitGroup=uk&include=current&key=Q34W59DLAK7ZGKPC9TD6GBLDU&contentType=json`;

  fetch(apiUrl, { mode: "cors" })
    .then((response) => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then((response) => {
      cityName.innerText = response.address;
      temperature.innerText = response.currentConditions.temp;
      countryName.innerText = response.timezone;
    })
    .catch((error) => {
      console.error("Error:", error);
      alert("Could not find weather data for that city.");
    });
}

// const now = new Date();

// // Round down to the start of the hour
// now.setMinutes(0, 0, 0);
// let hours = now.getHours();
// console.log(hours);

// const formattedTime = `${hours}:00`;
// console.log(formattedTime); // e.g., "8:00 AM"
