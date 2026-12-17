// ================================
// RETRIEVE SELECTED COUNTRY
// ================================

// Read the query parameters from the current URL
const urlParams = new URLSearchParams(window.location.search);

// Retrieve the selected country's unique identifier
const countryId = urlParams.get("id");

// Temporarily verify the selected country ID
console.log("Selected country ID:", countryId);

// ======================
// DOM Elements
// ======================

// Connect JavaScript to the country details page
const countryFlag = document.getElementById("country-flag");
const countryName = document.getElementById("country-name");
const countryInformation = document.getElementById("country-information");
const borderList = document.getElementById("border-list");
const statusMessage = document.getElementById("status-message");

// Access the country details section
const countryDetails = document.querySelector(".country-details");

// ======================
// FETCH COUNTRY DETAILS
// ======================

// Retrieve the selected country's information
async function fetchCountryDetails() {
  // Handle missing country IDs
  if (!countryId) {
    statusMessage.textContent = "No country was selected.";
    return;
  }

  try {
    // Inform the user while records are loading
    statusMessage.textContent = "Retrieving Earth records...";

    // Request country data through our backend
    const response = await fetch("/api/countries");

    // Check wheter the request was successful
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    // Convert the JSON response into a JavaScript array
    const countries = await response.json();

    // Find the country matching the ID from the URL
    const selectedCountry = countries.find(
      (country) => country.uuid === countryId,
    );

    // Handle invalid or unavailable country records
    if (!selectedCountry) {
      statusMessage.textContent = "Country record not found.";
      return;
    }

    // Remove the loading message
    statusMessage.textContent = "";

    // Display the selected country's information
    displayCountryDetails(selectedCountry, countries);

    // Reveal the section after successfully displaying a country
    countryDetails.hidden = false;
  } catch (error) {
    // Log technical details for debugging
    console.error("Country details error:", error.message);

    // Display a user-friendly error message
    statusMessage.textContent =
      "Unable to retrieve country details. Please try again later.";
  }
}

// ===============================
// DISPLAY COUNTRY DETAILS
// ===============================
// Load country details when the page opens

fetchCountryDetails();
function displayCountryDetails(country, countries) {
  // Display the selected country's common name
  const name = country.names.common;

  // Display the country name on the page
  countryName.textContent = name;

  // Update the browser tab with the country's name
  document.title = `${name} | Earth for Beginners`;

  // Prefer the SVG flag and use PNG as a backup
  const flagUrl = country.flag?.url_svg || country.flag?.url_png;

  //  Display the flag when available
  if (flagUrl) {
    const flag = document.createElement("img");

    flag.src = flagUrl;
    flag.alt = `Flag of ${name}`;

    countryFlag.appendChild(flag);
  } else {
    // Create a separate icon for the missing flag
    const ufo = document.createElement("span");
    ufo.textContent = "🛸";
    ufo.classList.add("missing-flag-icon");
    ufo.setAttribute("aria-hidden", "true");

    // Create the missing flag message
    const message = document.createElement("p");
    message.textContent =
      "Flag abducted. Please allow 3-5 business light-years";

    // Add both elements to the flag container
    countryFlag.append(ufo, message);
  }

  //   Retrieve the first available native country name
  const nativeName =
    Object.values(country.names.native || {})[0]?.common || "Unavailable";

  // Format the population with thousands separators
  const population =
    country.population?.toLocaleString("en-US") || "Unavailable";

  // Retrieve the region and subregion
  const region = country.region || "Unavailable";
  const subregion = country.subregion || "Unavailable";

  // Retrieve the country's capital cities
  const capital =
    country.capitals?.map((capital) => capital.name).join(", ") ||
    "Unavailable";

  // Retrieve the country's top-level domains
  const domains = country.tlds?.join(", ") || "Unavailable";

  // Retrieve the names of available currencies
  const currencies =
    country.currencies?.map((currency) => currency.name).join(", ") ||
    "Unavailable";

  // Retrieve the names of spoken languages
  const languages =
    country.languages?.map((language) => language.name).join(", ") ||
    "Unavailable";

  // Organize country information into label and value pairs
  const details = [
    ["Native Name", nativeName],
    ["Population", population],
    ["Region", region],
    ["Subregion", subregion],
    ["Capital", capital],
    ["Top-Level Domain", domains],
    ["Currencies", currencies],
    ["Languages", languages],
  ];

  // Generate a paragraph fpr each country detail
  details.forEach(([label, value]) => {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    // Emphasize the label and insert the correspoding value
    strong.textContent = `${label}: `;
    paragraph.appendChild(strong);
    paragraph.append(value);

    // Add each detail to the country information container
    countryInformation.appendChild(paragraph);
  });

  // Retrieve the selected country's border codes
  const borderCodes = country.borders || [];

  // Handle countries without land borders
  if (borderCodes.length === 0) {
    borderList.textContent = "🌊 No land borders. The neighbors are fish.";
    return;
  }

  // Find neighboring countries using their three-letter codes
  const neighbors = countries.filter((neighbor) =>
    borderCodes.includes(neighbor.codes?.alpha_3),
  );

  // Create a clickable link for each neighboring country
  neighbors.forEach((neighbor) => {
    const link = document.createElement("a");

    // Apply styling to each border country link
    link.classList.add("border-link");

    // Display the neighboring country's common name
    link.textContent = neighbor.names.common;

    // Navigate to the neighoring country's details
    link.href = `country.html?id=${encodeURIComponent(neighbor.uuid)}`;

    // Add the link to the border countries container
    borderList.appendChild(link);
  });
}
