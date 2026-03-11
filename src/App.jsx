import { useState } from "react";

function App() {

  const [tasks, setTasks] = useState([
    { text: "Solve 1 DSA problem", done: false },
    { text: "Study Docker basics", done: false }
  ]);

  const [goal, setGoal] = useState("");
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const addGoal = () => {
    if (goal.trim() !== "") {
      setTasks([...tasks, { text: goal, done: false }]);
      setGoal("");
    }
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };
  const askAI = async () => {

    const res = await fetch("http://localhost:5000/unstuck", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({  
        message: message
      })
    });

    const data = await res.json();

    setReply(data.reply);
  };
 
return (

  <div style={{ textAlign: "center", marginTop: "50px" }}>

    <h1>unstuck.ai</h1>

    <h3>Beat procrastination with AI</h3>

    <h2>Today's Tasks</h2>

    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => toggleTask(index)}
          />

          <span style={{
            textDecoration: task.done ? "line-through" : "none"
          }}>
            {task.text}
          </span>

        </li>
      ))}
    </ul>

    <input
      type="text"
      placeholder="Add new goal"
      value={goal}
      onChange={(e) => setGoal(e.target.value)}
    />

    <br /><br />

    <button onClick={addGoal}>
      Add Goal
    </button>

    <br /><br />

    <button onClick={() => setReply("Start with just 5 minutes. Open your laptop and do the easiest task.")}>
      I'm Stuck
    </button>
    <h2>Feeling Stuck?</h2>

    <input
      type="text"
      placeholder="Tell what's blocking you"
      value={message}
      onChange={(e) => setMessage(e.target.value)}
    />

    <br /><br />

    <button onClick={askAI}>
      Ask AI
    </button>

    <p>{reply}</p>

  </div>

);
}

export default App;
