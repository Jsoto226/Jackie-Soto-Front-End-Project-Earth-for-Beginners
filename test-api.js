// Import our country API handler
const handler = require("./api/countries.js");

// Simulate a response from our server
const mockResponse = {
  // Display the HTTP status code
  status(code) {
    console.log("Status:", code);
    return this;
  },

  // Display the country data for testing
  json(data) {
    console.log("Total countries:", data.length);
    console.log("First country:", data[0]);
  },
};

// Run the handler with an empty request and simulated response
handler({}, mockResponse);
