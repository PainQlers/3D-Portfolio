const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 12, suffix: "+", label: "Months of Intensive Coding" },
  { value: 8, suffix: "+", label: "Technologies & Frameworks" },
  { value: 6, suffix: "+", label: "Completed Projects" },
  { value: 50, suffix: "+", label: "Cups of Coffee" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/render.png",
  },
  {
    imgPath: "/images/logos/github.png",
  },
  {
    imgPath: "/images/logos/supabase.png",
  },
  {
    imgPath: "/images/logos/tailwindcss.png",
  },
  {
    imgPath: "/images/logos/mongodb.png",
  },
  {
    imgPath: "/images/logos/postgresql.png",
  },
  {
    imgPath: "/images/logos/stripe.png",
  },
  {
    imgPath: "/images/logos/typescript.png",
  },
  {
    imgPath: "/images/logos/axios.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Java",
    modelPath: "/models/java.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "NodeJS",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Three.js",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Git",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "An online store built with Next.js to sell products from a Shopify store. It offers a seamless shopping experience with features like product search, cart management, and secure checkout.",
    imgPath: "/images/react.webp",
    logoPath: "/images/e-commerce-icon.png",
    title: "E-Commerce",
    date: "October 2024",
    responsibilities: [
      "Developed RESTful APIs with Express.js to manage CRUD operations for products, shopping carts, and order processing.",
      "Integrated third-party payment gateways Stripe to facilitate secure online transactions.",
      "Managed state handling using React hooks or Redux to ensure efficient data flow and UI synchronization.",
    ],
  },
  {
    review:
      "A full-stack travel recommendation web application built with Vue.js, Tailwind CSS on the frontend, and Java Spring Boot on the backend. The app includes user authentication, allowing only authenticated users to create, edit, and delete content, with Supabase used for database and authentication.",
    imgPath: "/images/vue.png",
    logoPath: "/images/travel-icons.png",
    title: "Where To Go - A Travel App",
    date: "November 2025",
    responsibilities: [
      "Developed an end-to-end travel app system leveraging Vue.js for a reactive frontend and Spring Boot for a robust microservice-ready backend.",
      "Improved app performance and user experience through code optimization.",
      "Utilized Supabase for real-time database management, authentication, and cloud storage, reducing backend boilerplate and improving data synchronization.",
    ],
  },
  {
    review:
      "Developed a dating web application, focusing on implementing the login and chat features. Integrated Supabase Authentication for secure user login and supabase realtime to enable instant message updates between matched users.",
    imgPath: "/images/Next.js.png",
    logoPath: "/images/merry-match.png",
    title: "Merry Match",
    date: "September 2025 - October 2025",
    responsibilities: [
      "Developed and maintained user-facing merry list features for the website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized web applications for maximum speed and scalability.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Adrian was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
  },
];

const socialImgs = [
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/punsakorn-aroonchote/",
    imgPath: "/images/linkedin.png",
  },
  {
    name: "github",
    url: "https://github.com/PainQlers",
    imgPath: "/images/images.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};