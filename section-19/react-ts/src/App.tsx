import Header from "./components/Header";
import goalsImg from './assets/goals.jpg'
import CourseGoals from "./components/CourseGoals";
import { useState } from "react";
import NewGoal from "./components/NewGoal";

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

  function handleAddGoal(text: string, summary: string) {
    setGoals((prevGoals) => prevGoals.concat({id: Math.random(), title: text, description: summary}));
  }

  return (
    <main>
      <Header image={{ src: goalsImg, alt: 'A list of goals' }}>
        <h1>Your couse Goals</h1>
      </Header>
      <NewGoal onAdd={handleAddGoal} />
      <CourseGoals goals={goals} onDelete={handleDelete} />
    </main>
  )
}

export default App
 