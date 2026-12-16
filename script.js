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

    // Generate country cards using the retrieved API data
    displayCountries(allCountries);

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

// =============================
// DISPLAY COUNTRY CARDS
// =============================

// Generate country cards using the provided country data
function displayCountries(countries) {
  // Remove previous cards to prevent duplicate results
  countryGrid.replaceChildren();

  // Update the record count based on displayed countries
  countryCount.textContent = `${countries.length} Records`;

  // Loop through each country in the array
  countries.forEach((country) => {
    // Create a clickable card for each country
    const card = document.createElement("a");
    card.classList.add("country-card");

    // Use the unique identifier to open the correct country
    card.href = `country.html?id=${encodeURIComponent(country.uuid)}`;

    // Retrieve the country's common name
    const countryName = country.names.common;

    // Retrieve the country's flag from the API
    const flagUrl = country.flag?.url_svg || country.flag?.url_png;

    //  Only create an image when a flag is available
    if (flagUrl) {
      const flag = document.createElement("img");

      // Assign the flag image and accessible description
      flag.src = flagUrl;
      flag.alt = `Flag of ${countryName}`;

      // Load images as users approach them while scrolling
      flag.loading = "lazy";

      // Insert the flag above the country information
      card.appendChild(flag);
    } else {
      // Provide a placeholder when the API has no flag available
      const placeholder = document.createElement("div");

      //   Apply the CSS styling for missing flags
      placeholder.classList.add("flag-placeholder");

      // Create a seperate spaceship icon for the fallback message
      const spaceship = document.createElement("span");
      spaceship.classList.add("spaceship-icon");
      spaceship.textContent = "🛸";
      spaceship.setAttribute("aria-hidden", "true");

      // Create the missing flag message on seperate lines
      const message = document.createElement("span");
      message.textContent =
        "Flag abducted. \nPlease allow 3-5 business light-years.";

      // Add the spaceship and message to the placeholder
      placeholder.appendChild(spaceship);
      placeholder.appendChild(message);
      card.appendChild(placeholder);
    }

    // Create the country name heading
    const heading = document.createElement("h3");
    heading.textContent = countryName;

    // Create a container for the country's information
    const content = document.createElement("div");
    content.classList.add("card-content");

    // Place the heading inside the information container
    content.appendChild(heading);

    // Retrieve and format the country's population
    const population = country.population?.toLocaleString("en-US") ?? "N/A";

    // Retrieve the region and first available capital
    const region = country.region || "N/A";
    const capital = country.capitals?.[0]?.name || "N/A";

    // Organize country statistics into reusable label-value pairs
    const statistics = [
      ["Population", population],
      ["Region", region],
      ["Capital", capital],
    ];

    //  Genera a paragraph for each country statistic
    statistics.forEach(([label, value]) => {
      const paragraph = document.createElement("p");
      const strong = document.createElement("strong");

      // Emphasize the label and safely insert the API value
      strong.textContent = `${label}: `;
      paragraph.appendChild(strong);
      paragraph.append(value);

      // Add each statistic beneath the country name
      content.appendChild(paragraph);
    });

    // Assemble the card and add it to the directory
    card.appendChild(content);
    countryGrid.appendChild(card);
  });
}
