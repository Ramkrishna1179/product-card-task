# NeoSOFT Product Card Task

A Next.js application showcasing responsive product cards with dark mode functionality.

## Features

- Responsive product cards with hover animations
- Dark/Light mode toggle
- Mobile-friendly design
- Unit tests included

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Setup Instructions

1. **Clone or download the project**
   # If you have git access
   git clone <repository-url>
   cd neosoft-productcard-task
   
   # Or extract the zip file and navigate to the folder
   cd neosoft-productcard-task

2. **Install dependencies**
   npm install

3. **Run the development server**
   npm run dev

4. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - You should see the product cards with dark mode toggle

## Running Tests

**Run all tests:**
npm test

**Run tests in watch mode:**
npm run test:watch

**Generate test coverage report:**
npm run test:coverage

## Building for Production

**Create production build:**
npm run build

**Start production server:**
npm start

## Project Structure

neosoft-productcard-task/
├── app/
│   ├── api/products/     # API endpoint for product data
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/
│   ├── ProductCard.tsx   # Product card component
│   └── DarkModeToggle.tsx # Dark mode toggle
├── __tests__/            # Test files
└── public/               # Static assets

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage

## Technologies Used

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios
- Jest & React Testing Library

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

**If you encounter any issues:**

1. Make sure Node.js 18+ is installed
2. Delete `node_modules` and run `npm install` again
3. Clear browser cache and reload
4. Check console for any error messages
