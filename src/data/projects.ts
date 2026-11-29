import minarSidurImage from "../assets/images/minar-sidur-landing-page-bottom.jpg";
import doglerImage from "../assets/images/dogler3.jpg";
import ecommerceImage from "../assets/images/ecommerce-API.png";
import taskBlasterImage from "../assets/images/task-blaster-code.png";
import IKTAImage from "../assets/images/ikta-dashboard-16-9.png";

export type Project = {
    title: string;
    subtitle: string;
    description: string;
    technologies: string[];
    github: string | null;
    link: string | null
    image: keyof typeof images;
}

export const images = {
    "../assets/images/minar-sidur-landing-page-bottom.jpg": minarSidurImage,
    "../assets/images/dogler3.jpg": doglerImage,
    "../assets/images/ecommerce-API.png": ecommerceImage,
    "../assets/images/task-blaster-code.png": taskBlasterImage,
    "../assets/images/ikta-dashboard-16-9.png": IKTAImage,
}

export const projects: Project[] = [
    {
        title: "My Pages",
        subtitle: "Accounting service portal",
        description: "A self-service portal enabling accountants to view transaction history and invoices, and admins to manage users.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn", "Vitest", "Playwright"],
        github: null,
        link: "https://skemman.is/handle/1946/53550",
        image: "../assets/images/minar-sidur-landing-page-bottom.jpg"
    },
    {
        title: "Dogler",
        subtitle: "Discover dog breeds",
        description: "App to browse through images of dog breeds.",
        technologies: ["Kotlin", "Jetpack Compose"],
        github: "https://github.com/kristofer111/Dogler",
        link: null,
        image: "../assets/images/dogler3.jpg"
    },
    {
        title: "Ecommerce API",
        subtitle: "Ordering API to create and charge orders",
        description: "Ordering API that creates orders, validates payments, and sends email confirmations.",
        technologies: ["Flask", "PostgreSQL", "Docker", "RabbitMQ", "Microservices"],
        github: "https://github.com/kristofer111/You-touch-it-you-buy-it",
        link: null,
        image: "../assets/images/ecommerce-API.png"
    },
    {
        title: "Task Blaster",
        subtitle: "Task management API",
        description: "A web service that represents the background processes that occur in systems such as Trello or JIRA.",
        technologies: ["ASP.NET Core", "PostgreSQL", "Docker", "Auth0"],
        github: "https://github.com/kristofer111/Task-Blaster",
        link: null,
        image: "../assets/images/task-blaster-code.png"
    },
    {
        title: "I Know the Answer",
        subtitle: "Multiplayer quiz game",
        description: "Online quiz, like Kahoot!, where users can create, join, and compete against each other in quizzes in real-time.",
        technologies: ["TypeScript", "React", "Redux", "Socket.io", "Node.js"],
        link: null,
        github: "https://github.com/kristofer111/I-Know-the-Answer",
        image: "../assets/images/ikta-dashboard-16-9.png"
    },
]

