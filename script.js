// ===============================
//  DOM ELEMENTS
// ===============================

// Connect JavaScript to the country directory
const countryGrid = document.getElementById("country-grid");
const countryCount = document.getElementById("country-count");
const statusMessage = document.getElementById("status-message");

// Connect JavaScript to the search and filter controls
const countrySearch = document.getElementById("country-search");
const regionFilter = document.getElementById("region-filter");

// Connect JavaScript to the random country button
const randomCountry = document.getElementById("random-country");

// Store countey records for searching and filtering
let allCountries = [];

// =================================
// FETCH COUNTRY DATA
// =================================

// Retrieve country records for our server-side API
async function fetchCountries() {
  try {
    // Inform users that country data is loading
    statusMessage.textContent = "Retrieve Eartch records ...";

    // Request country data without exposing our API key
    const response = await fetch("/api/countries");

    // Check whether the request was successful

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    // Convert the JSON response into a JavaScript array
    allCountries = await response.json();

    // Display the total number of available records
    countryCount.textContent = `${allCountries.length} Records`;

    // Remove the loading message
    statusMessage.textContent = "";

    // Temporarily verify that the frontend received the data
    console.log("Countries retrieved:", allCountries.length);
  } catch (error) {
    // Log technical details for debugging
    console.error("Country loading error:", error.message);

    // Display a user-friendly error message
    statusMessage.textContent =
      "Unable to retrieve Earth records. Please try again later.";
  }
}

// Load country information when the homepage opens
fetchCountries();