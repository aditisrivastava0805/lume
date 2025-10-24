
# Product Requirements Document: Collabosphere

**Version:** 1.0
**Status:** In Development

---

## 1. Introduction

Collabosphere is a dynamic web platform designed to be the premier meeting point for brands and creative professionals. It aims to streamline the process of collaboration by providing a suite of tools for project discovery, talent sourcing, creative pitching, and project management. Brands can post projects and challenges, while creatives can showcase their portfolios and find opportunities that match their skills.

## 2. Goals and Objectives

*   **Primary Goal:** To create a centralized marketplace that efficiently connects brands with a talented pool of creative professionals.
*   **For Brands:**
    *   Simplify the process of finding and hiring creative talent.
    *   Provide tools to post clear project requirements and creative challenges.
    *   Offer access to a vetted network of professionals.
*   **For Creatives:**
    *   Provide a platform to find high-quality project opportunities.
    *   Enable professionals to showcase their skills and portfolio effectively.
    *   Facilitate direct communication and collaboration with brands.

## 3. Target Audience

*   **Brands & Businesses:** Companies of all sizes, from startups to established enterprises, that need to hire creative talent for projects like branding, web design, marketing campaigns, and content creation.
*   **Creative Professionals:** A wide range of freelancers and independent creators, including UI/UX designers, graphic designers, web developers, copywriters, photographers, and animators.
*   **Creative Agencies:** Full-service agencies (like the "LUME" concept) looking to manage large-scale projects and connect with top-tier brands.

## 4. Key Features & Functionality

The platform is organized into several key modules:

### 4.1. User Authentication & Profiles
*   **Authentication:** Users can sign up and log in securely using their Google account via Firebase Authentication.
*   **User State:** The UI dynamically updates to show the user's login status, displaying their avatar and a dropdown menu with a link to their profile and a logout option.
*   **User Profiles (`/profile`):** A dedicated page for creatives to showcase their work and skills.
    *   Displays user's name, avatar, and verification status.
    *   **About Section:** A brief bio.
    *   **Skills:** A list of the user's professional skills, displayed as badges.
    *   **Portfolio:** A gallery of the user's past work, presented as image cards with titles.

### 4.2. Project Marketplace
*   **Project Listings (`/` and `/projects`):**
    *   A central feed where brands can list detailed project opportunities.
    *   Projects are displayed in both a grid of cards and a detailed table view.
    *   Each listing includes an image, title, category, budget, and the brand's name.
    *   A "List a Project" button serves as a placeholder for future functionality.

### 4.3. Pitch Rooms
*   **Pitch Rooms Hub (`/pitch-rooms`):** A space for brands to post "challenges" and for creatives to pitch their ideas in response.
    *   Displays a list of active challenges with details like prize budget and deadline.
*   **New Challenge Form (`/pitch-rooms/new`):** A form for brands to create and post new creative challenges, specifying the title, description, category, budget, and pitch deadline.
*   **Pitch Room Detail Page (`/pitch-rooms/[id]`):**
    *   Displays the full details of a specific challenge.
    *   Features a form for creatives to submit their pitch ideas.
    *   Includes a shared chat/feedback interface for collaboration between the brand and the creative.

### 4.4. Content Planner (`/planner`)
*   **Kanban-Style Board:** An interactive, drag-and-drop board for managing content creation workflows.
*   **Columns:** Represents different stages of the content lifecycle (e.g., Backlog, First Changes, Review, Finished).
*   **Task Cards:** Individual cards representing tasks that can be moved between columns to update their status. This feature uses the `dnd-kit` library for a smooth user experience.

### 4.5. AI Talent Suggester (`/ai-suggester`)
*   **AI-Powered Recommendations:** A tool for brands to find the best talent for their projects.
*   **Input Form:** Brands can describe their project requirements and budget.
*   **Genkit Integration:** The form submits the data to a Google GenAI model via a Genkit flow, which analyzes the input and returns a list of suggested professionals and the reasoning behind the suggestions.

### 4.6. Collaboration & Communication (`/collaboration`)
*   **Real-time Chat Interface:** A dedicated page for direct messaging between users.
*   **UI Mockup:** Currently a static UI demonstrating the look and feel of a one-on-one conversation, with avatars, message bubbles, and an input field.

### 4.7. LUME Agency Page (`/lume`)
*   **Premium Service Offering:** A landing page for a high-touch, full-service creative agency experience.
*   **Consultation Form:** A detailed form for high-budget brands to request a consultation for large-scale projects. The form is currently a front-end prototype.

## 5. Non-Functional Requirements

*   **Technology Stack:**
    *   **Frontend:** Next.js 15, React 18, TypeScript.
    *   **UI:** ShadCN UI components and Tailwind CSS.
    *   **Backend:** Firebase (Authentication, Firestore).
    *   **Generative AI:** Google GenAI via Genkit.
*   **Responsiveness:** The application is designed to be fully responsive and accessible on various devices, from desktops to mobile phones.
*   **Performance:** Leverages Next.js App Router and server components for optimized performance and fast page loads.

## 6. Future Considerations (Potential Next Steps)

*   **Full Backend Integration:** Connect all forms (e.g., New Project, New Challenge, Consultation) to the Firestore database to persist data.
*   **Dynamic Data:** Replace all placeholder data with real-time data fetched from Firestore using the implemented `useCollection` and `useDoc` hooks.
*   **User Roles & Permissions:** Implement logic to differentiate between "Brand" and "Creative" user types, showing different UI and functionality for each.
*   **Notifications:** Add a system to notify users of new messages, project updates, or pitch feedback.
*   **Payment Integration:** Integrate a payment provider (e.g., Stripe) to handle project payments and prize disbursements.
