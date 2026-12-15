//  Handle requests for country information
module.exports = async function handler(req, res) {
  //  Retrieve the API key from the environment variables
  const apiKey = process.env.REST_COUNTRIES_API_KEY;

  try {
    // Request the first 100 countries from the REST countries API
    const response = await fetch(
      "https://api.restcountries.com/countries/v5?limit=100",
      {
        headers: {
          Authorization: "Bearer " + apiKey,
        },
      },
    );

    // Check if the request was successful
    if (!response.ok) {
      throw new Error("Failed to fetch country information");
    }

    //  Convert the response into JavaScript data
    const data = await response.json();
    // Send the country information to the frontend
    return res.status(200).json(data.data.objects);
  } catch (error) {
    //  Handle any errors that occur
    console.error("Country API error:", error.message);

    return res.status(502).json({
      error: "Unable to retrieve country information",
    });
  }
};
