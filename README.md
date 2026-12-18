# 🪐 Earth for Beginners

### One planet. A lot of paperwork.

Welcome to the Ministry of Extraterrestrial Hospitality (M.E.H.).

Earth for Beginners is an interactive country explorer designed to
help intergalactic visitors navigate the complexities of planet Earth
with the assistance of Zorp, an underpaid and thoroughly unimpressed
intergalactic travel agent.

Built with HTML, CSS, vanilla JavaScript, and the REST Countries API,
the application allows users to explore countries, discover geographic
information, and navigate between neighboring nations.

## 🚀 Live Demo

[Explore Earth for Beginners](https://earth-for-beginners.vercel.app/)

## 📸 Application Preview

### Dark Mode
![Earth for Beginners in Dark Mode](assets/screenshots/homepage-dark.jpg)

### Light Mode
![Earth for Beginners in Light Mode](assets/screenshots/homepage-light.jpg)

### Zorp Mode
![Earth for Beginners in Zorp Mode](assets/screenshots/homepage-zorp.jpg)

### Country Details — Puerto Rico 🐸
![Puerto Rico country details in Zorp Mode](assets/screenshots/country-details.jpg)

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure and accessible content |
| CSS3 | Responsive layouts, custom themes, and animations |
| JavaScript (ES6+) | Application logic, DOM manipulation, and event handling |
| REST Countries API | Country and geographic data |
| Fetch API | Asynchronous HTTP requests |
| localStorage | Persistent theme preferences |
| SVG | Custom icons, branding, and favicon |
| Vercel Functions | Server-side API requests and API key protection |
| Vercel | Application hosting and deployment |
| Git & GitHub | Version control and source code management |

## 🌐 API Integration

Earth for Beginners uses the REST Countries API to retrieve
geographic, demographic, and cultural information about countries
and territories around the world.

### API Key Protection

A Vercel serverless function handles requests to the external API,
keeping the API key out of client-side JavaScript.

The API key is stored in an environment variable during local
development and configured through Vercel for production.

### Performance and Error Handling

- HTTP caching reduces repeated API requests.
- Asynchronous requests use async/await.
- Error handling provides feedback when data cannot be retrieved.
- Custom placeholders handle missing country flags.
- Alternative messages handle countries without land borders.

### API Resources

- [REST Countries](https://restcountries.com/)
- [Vercel](https://vercel.com/)

## 💻 Local Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- A REST Countries API key

### 1. Clone the repository

```bash
git clone https://github.com/Jsoto226/Jackie-Soto-Front-End-Project-Earth-for-Beginners.git
```

### 2. Navigate to the project directory

```bash
cd Jackie-Soto-Front-End-Project-Earth-for-Beginners
```

### 3. Configure environment variables

Create a `.env.local` file in the root directory of the project
and add your REST Countries API key.

```env
REST_COUNTRIES_API_KEY=your_api_key_here
```

The `.env.local` file is excluded from version control through
`.gitignore` to prevent sensitive credentials from being published.

### 4. Start the local development server

```bash
npx vercel dev --local
```

### 5. Open the application

Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🧩 Challenges and Solutions

### API Authentication and Security

One of the biggest challenges was configuring API authentication
while keeping my API key secure. I implemented a Vercel serverless
function and environment variables to handle authenticated requests
without exposing sensitive credentials in the browser.

### Handling Incomplete Data

Some countries and territories returned incomplete information,
including missing flags and unavailable border data. I implemented
conditional rendering and themed fallback messages to maintain
a consistent user experience.

### Responsive Design

Accommodating different screen sizes, flag proportions, and
long country names required several layout adjustments. I used
CSS Grid, Flexbox, clamp(), and media queries to create a flexible
and responsive interface.

### Managing Multiple Themes

Maintaining readability and visual consistency across three themes
required careful consideration of color contrast. I used CSS custom
properties to manage theme colors and localStorage to preserve
the user's preferences between visits.

### API Performance

Repeated API requests presented an opportunity to improve
performance. I implemented HTTP caching to reduce unnecessary
requests and improve loading efficiency.

## 🚀 Future Improvements

- Allow users to bookmark their favorite countries using localStorage.
- Introduce a side-by-side country comparison feature.
- Add an interactive world map for geographic exploration.
- Implement sorting by population, alphabetical order, and region.
- Introduce a geography trivia game hosted by Zorp.
- Expand language support for international users.
- Conduct additional accessibility and performance testing.
- Expand Zorp's personality with randomized commentary and
  questionable intergalactic travel advice.

Pending approval from the Ministry of Extraterrestrial Hospitality.
Estimated processing time: 3–5 business light-years.


## 📝 Project Reflection

A personal reflection on my transition from fashion design
to software development, the technical challenges I encountered,
and the unexpected joy of creating an exhausted extraterrestrial
travel agent.

[Read my full project reflection](./REFLECTION.md)
## 💜 Credits and Acknowledgments

### Project Challenge

This project was inspired by the REST Countries API with Color
Theme Switcher challenge from Frontend Mentor and developed as
part of the Per Scholas AI Native Software Development program.

### Resources

- [Frontend Mentor](https://www.frontendmentor.io/) — Original project challenge.
- [REST Countries](https://restcountries.com/) — Country data and flags.
- [MDN Web Docs](https://developer.mozilla.org/) — Web development documentation.
- [W3Schools](https://www.w3schools.com/) — Additional learning resources.
- [Vercel](https://vercel.com/) — Hosting and serverless functions.

### Design and Development

- **Developer:** Jackie Soto
- **Concept and Creative Direction:** Jackie Soto
- **Intergalactic Travel Agent:** Zorp
- **Supervising Department:** Ministry of Extraterrestrial Hospitality

### Author

**Jackie Soto**

[GitHub](https://github.com/Jsoto226)

---

Made on Earth with curiosity, caffeine, and an unreasonable
amount of intergalactic paperwork. 🪐