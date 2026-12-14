/* ------------------------------------------------------------------
   SITE 1 (Editorial) — all editable content lives here.
------------------------------------------------------------------- */
window.SITE = {
  name: "Erika Guragain",
  title: "QA Engineer",
  tagline: "I find the cracks before your users do.",
  photo: "assets/photo.jpg",
  photoAlt: "Portrait of Erika Guragain",
  location: "Kathmandu, Nepal",

  about: [
    "I'm a QA engineer and BITM student at Shanker Dev Campus, Tribhuvan University. I like the slow, curious part of software: reading a feature the way a stranger would, then poking at the places it was never meant to be poked.",
    "I test both by hand and with code. I write test cases and clear bug reports, and I automate the flows people repeat most. My tools are Selenium WebDriver with Java and TestNG, Playwright, Postman for REST APIs, and JMeter and k6 for load testing. I care about honest severity ratings, steps anyone can reproduce, and making developers' lives easier rather than harder."
  ],

  education: {
    degree: "Bachelor of Information Technology Management (BITM)",
    school: "Shanker Dev Campus, Tribhuvan University",
    years: "Expected 2027"
  },

  experience: [
    {
      role: "QA Intern",
      company: "Infodevelopers",
      period: "2026",
      notes: "Designed and ran test cases for web features: functional, regression, smoke and exploratory. Logged reproducible defects with severity and priority, and re-tested fixes. Built Selenium + Java + TestNG automation with the Page Object Model and Allure reporting, and checked REST APIs in Postman as part of an Agile team."
    }
  ],

  projects: [
    {
      title: "E-commerce Test Automation Framework",
      year: "2026",
      summary: "A Selenium WebDriver + Java + TestNG suite for a full e-commerce site, with 20+ page objects and 19 test classes. It covers signup, login, search, brands and categories, cart, reviews and subscriptions. It also runs a complete end-to-end checkout, asserting on prices, quantities and addresses, with explicit waits for stability.",
      tags: ["Selenium", "Java", "TestNG", "POM", "E2E", "Maven"],
      link: "https://github.com/erika-a11/automation-exercise-2",
      image: "assets/project1.png"
    },
    {
      title: "Form & UI Widget Automation",
      year: "2026 · Infodevelopers",
      summary: "My internship automation framework. It drives a practice form field by field: text inputs, radio buttons, checkboxes, dropdowns, date pickers, date ranges, and single and multiple file uploads. It uses page objects, ID-based locators, a TestNG suite file and Allure results.",
      tags: ["Selenium", "TestNG", "Allure", "UI testing"],
      link: "https://github.com/erika-a11/automation_exercise",
      image: "assets/project2.png"
    },
    {
      title: "NivaasHub API Testing",
      year: "2025",
      summary: "The REST backend of NivaasHub, a roommate-matching platform I helped build, tested request by request in Insomnia. I covered auth, properties and roommate openings, checking status codes, response bodies, protected routes and negative cases such as bad passwords and missing records. I confirmed the stored data in MySQL.",
      tags: ["REST API", "Insomnia", "Node.js", "MySQL", "Negative testing"],
      link: "https://github.com/erika-a11/nivaashub_project_be",
      image: "assets/project3.png"
    }
  ],

  contact: {
    email:    "erikaguragain330@gmail.com",
    linkedin: "https://www.linkedin.com/in/erika-guragain-b6aa132b5",
    github:   "https://github.com/erika-a11"
  },

  footerNote: "Set in Fraunces & Instrument Sans."
};
