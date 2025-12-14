# Sweet Shop Management System

## Project Overview
A modern, full-stack capable Sweet Shop Management System designed for a whimsical and delightful user experience. This application serves as a digital storefront for a boutique patisserie, allowing customers to browse and purchase sweets, while providing administrators with a robust dashboard to manage inventory.

## Features
- **Whimsical Design:** A custom design system featuring pastel colors, playful typography, and glassmorphism effects.
- **Product Catalog:** Browse sweets by category, search by name, and filter by price.
- **User Authentication:** Secure login and registration flows (Simulated).
- **Admin Dashboard:** Protected route for administrators to Add, Edit, Delete, and Restock sweets.
- **Responsive Layout:** Optimized for both desktop and mobile devices.

## Application Screenshots
### Hero Section
![Hero Section](attached_assets/generated_images/hero_background_of_a_whimsical_sweet_shop.png)

### Delicious Treats
| | | |
|:---:|:---:|:---:|
| ![Donut](attached_assets/generated_images/pink_frosted_donut_with_sprinkles.png) <br> **Galaxy Donut** | ![Macarons](attached_assets/generated_images/box_of_colorful_macarons.png) <br> **Parisian Macarons** | ![Cupcake](attached_assets/generated_images/strawberry_cupcake_with_swirl_frosting.png) <br> **Dream Cupcake** |

## Tech Stack
- **Frontend:** React, TypeScript, Vite
- **Styling:** Tailwind CSS, Framer Motion, Shadcn UI
- **State Management:** Zustand (with persistence)
- **Routing:** Wouter

## Setup Instructions
1. Clone the repository.
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open your browser to the local host address.

## My AI Usage
I used Replit Agent (powered by Large Language Models) to accelerate the development of this project.

**Tools Used:**
- **Replit Agent:** Used for scaffolding the project structure, generating the initial component code, and implementing the `zustand` store for state management.
- **Image Generation Models:** Used to generate the bespoke assets for the sweets (donuts, macarons, cupcakes) and the hero background to match the specific "Whimsical Patisserie" art direction.

**Reflection:**
AI allowed me to focus heavily on the *Art Direction* and *User Experience* rather than getting bogged down in boilerplate code. Instead of spending hours finding stock images that matched, I generated custom ones that fit the palette perfectly. The ability to rapidly scaffold the CRUD logic for the admin panel meant I could spend more time refining the animations and visual polish of the Sweet Cards.
