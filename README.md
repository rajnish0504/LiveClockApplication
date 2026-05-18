# Live Clock App Using useEffect Hook

This project is a simple Live Clock Application built using React and Vite.  
It demonstrates the practical usage of the `useEffect` Hook along with `useState` to update time every second in real time.

---

## Features

- Live Digital Clock
- Real-Time Time Updates
- Automatic Re-rendering Every Second
- Beginner Friendly React Project
- Clean and Simple UI

---

## Technologies Used

- React JS
- Vite
- JavaScript
- CSS

---

## React Hooks Used

### useState()

Used to store and update the current time.

```jsx
const [time, setTime] = useState(new Date());
```

### useEffect()

Used to run the timer after component rendering.

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    setTime(new Date());
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

---

## Project Structure

```bash
src/
│
├── Components/
│   └── LiveClock.jsx
│
├── App.jsx
├── App.css
├── main.jsx
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/rajnish0504/YourRepoName.git
```

Go to project folder:

```bash
cd YourRepoName
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## Learning Outcome

Through this project, I learned:

- React Functional Components
- Managing State using useState
- Side Effects using useEffect
- Real-Time UI Updates
- Cleanup Functions in React
- Component Structure in React

---

## Author

Rajnish Singh  
Software Developer Intern
