// Load local enviroment variables during development
if (!process.env.REST_COUNTRIES_API_KEY && process.env.NODE_ENV !== "production") {
  process.loadEnvFile(".env.local");
}


//  Handle requests for country information
module.exports = async function handler(req, res) {
  //  Retrieve the API key from the environment variables
  const apiKey = process.env.REST_COUNTRIES_API_KEY;
  

  //   Store all countries collected from the API
  const allCountries = [];

  //   Start retrieving countries from the beggining
  let offset = 0;

  //  Continue requesting countries while more are available
  let hasMore = true;

  try {
    // Continue fetching until all countries are retrieved
    while (hasMore) {
      // Request the first 100 countries from the REST countries API
      const response = await fetch(
        `https://api.restcountries.com/countries/v5?limit=100&offset=${offset}`,
        {
          headers: {
            Authorization: "Bearer " + apiKey,
          },
        },
      );

      // Check if the request was successful
      if (!response.ok) {
        throw new Error(
          `Failed to fetch country information: ${response.status}`,
        );
      }

      //  Convert the response into JavaScript data
      const data = await response.json();

      // Add the current group of countries to our array
      allCountries.push(...data.data.objects);

      // Check whether the API has more countries available
      hasMore = data.data.meta.more;

      // Move forward by the number of countries received
      offset += data.data.objects.length;
    } // End of while loop

    // Cache country data to reduce unnecessary API requests
    res.setHeader(
      "Cache-Control",
      "public, max-age=21600, s-maxage=43200"
    );

    //   Return all collected countries to the frontend
    return res.status(200).json(allCountries);
  } catch (error) {
    //  Handle any errors that occur
    console.error("Country API error:", error.message);

    return res.status(502).json({
      error: "Unable to retrieve country information",
    });
  }
};
