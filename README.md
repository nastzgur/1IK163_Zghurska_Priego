# Kittyrest 🐱

**Made by Anastasiia and Clara** for the course *Development of Web-Based Applications* at Linnaeus University.

## 1. About the Project

Kittyrest is a website about cats, inspired by Pinterest. Its main goal is to create a friendly and visually appealing space where users can discover different cat breeds, learn how to take care of cats, explore fun facts and enjoy cat-related content.

The website includes information, images and interactive features, combining web design with front-end development.

## 2. Technologies

### Original version
- HTML5 – Website structure.
- CSS3 – Styling, layout and responsive design.
- JavaScript – Interactive functionality.

### Angular version
- Angular – Component-based front-end framework.
- TypeScript – Application logic and component development.
- Angular Router – Navigation between pages.
- Firebase – Planned integration for authentication and data management.

## 3. Project Structure

The project contains two versions:

```text
Project-HTML/
│
├── web-html/
│   ├── about.html
│   ├── home_page.html
│   ├── login.html
│   ├── login.js
│   ├── style.css
│   ├── README.md
│   │
│   ├── breeds/
│   │   ├── maine_coon.jpg
│   │   ├── persian.jpg
│   │   └── siamese.jpg
│   │
│   └── us/
│       ├── clara.jpg
│       └── anastasia.jpg
│
└── app-angular-kittyrest/
    ├── public/
    └── src/
        ├── app/
        ├── index.html
        └── styles.css
```

## 4. Angular Migration

The original website is being migrated to Angular to improve code organization, reusability and maintainability.

Instead of having a separate HTML document for each page, Angular uses components to organize the application.

### 4.1 Installing Angular

First, Node.js and npm must be installed.

Check their installation using:

```bash
node -v
npm -v
```

Install the Angular CLI globally:

```bash
npm install -g @angular/cli
```

Check that Angular CLI is available:

```bash
ng version
```

### 4.2 Creating the Angular project

Create a new Angular application:

```bash
ng new app-angular-kittyrest
```

During initialization, configure the project with routing enabled and CSS as the stylesheet format.

Enter the project folder:

```bash
cd app-angular-kittyrest
```

Start the development server:

```bash
ng serve
```

The application will be available at:

http://localhost:4200

### 4.3 Creating components

Angular components allow us to divide the website into independent and reusable parts.

The general command to generate a component is:

```bash
ng generate component component-name
```

Short version:

```bash
ng g c component-name
```

Examples used in Kittyrest:

```bash
ng g c components/header
ng g c pages/home
ng g c pages/about
```

Each component contains its own TypeScript, HTML and CSS files.

### 4.4 Current Angular structure

The application is being organized into two main groups:

- **Components:** reusable elements shared across pages, such as the navigation header.
- **Pages:** individual sections of the website, such as Home and About Us.

Current structure:

```text
src/
│
├── app/
│   ├── components/
│   │   └── header/
│   │       ├── header.ts
│   │       ├── header.html
│   │       └── header.css
│   │
│   ├── pages/
│   │   ├── home/
│   │   │   ├── home.ts
│   │   │   ├── home.html
│   │   │   └── home.css
│   │   │
│   │   └── about/
│   │       ├── about.ts
│   │       ├── about.html
│   │       └── about.css
│   │
│   ├── app.ts
│   ├── app.html
│   ├── app.css
│   └── app.routes.ts
│
├── index.html
└── styles.css
```

### 4.5 Navigation with Angular Router

Angular Router allows users to navigate between pages without reloading the entire application.

Routes are configured in:

```text
src/app/app.routes.ts
```

Example:

```typescript
import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';

export const routes: Routes = [
  {
    path: 'home',
    component: Home
  },
  {
    path: 'about',
    component: About
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
```

Internal links use `routerLink` instead of regular HTML `href` attributes:

```html
<a routerLink="/home">Home</a>
<a routerLink="/about">About Us</a>
```

The main application template uses:

```html
<app-header></app-header>

<router-outlet></router-outlet>

<footer>
    <!-- Footer content -->
</footer>
```

This allows the header and footer to remain visible across all pages while the router dynamically changes the central content.

### 4.6 Styling

Global styles are stored in:

```text
src/styles.css
```

This file contains shared styles such as:

- General typography and colors.
- Navigation and header styling.
- Footer styling.
- Shared page layouts.
- Responsive design rules.

The Google Font *Playfair Display* is imported once in `src/index.html`.

Images and static assets are stored in the `public/` directory.

## 5. Development Workflow

To continue developing the Angular application:

1. Open a terminal in the Angular project directory.
2. Generate a new component when creating a page or reusable element.
3. Add the component to `app.routes.ts` if it represents a new page.
4. Implement its HTML structure in the component template.
5. Add or reuse CSS styles.
6. Run the application and test the changes.

Useful commands:

| Command | Description |
|---|---|
| `ng serve` | Start the development server |
| `ng g c pages/name` | Generate a page component |
| `ng g c components/name` | Generate a reusable component |
| `ng version` | Check Angular version |
| `npm install` | Install project dependencies |
| `ng build` | Build the application |


