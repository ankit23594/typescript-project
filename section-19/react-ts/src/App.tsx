import Header from "./components/Header";
import goalsImg from './assets/goals.jpg'
import CourseGoals from "./components/CourseGoals";
import { useState } from "react";

function App() {
  const [goals, setGoals] = useState([
    {
      id: 1, title: 'Learn TS', description: 'Learn TS from the ground up'
    },
    {
      id: 2, title: 'Practice TS', description: 'Practice TS from the ground up'
    }
  ]);

  function handleDelete(id: number) {
    setGoals((prevGoals) => prevGoals.filter(g => g.id !== id));
  }

  return (
    <main>
      <Header image={{ src: goalsImg, alt: 'A list of goals' }}>
        <h1>Your couse Goals</h1>
      </Header>
      <CourseGoals goals={goals} onDelete={handleDelete} />
    </main>
  )
}

export default App
 