function App() {
  const tasks = [
    { id: 1, title: "Study React", completed: true },
    { id: 2, title: "Complete assignment", completed: true },
    { id: 3, title: "Practice coding", completed: true },
  ];

  const allCompleted = tasks.every((task) => task.completed);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Today's Tasks</h2>

      {tasks.length === 0 && <p>No tasks for today!</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} {task.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>

      {tasks.length > 0 && allCompleted && (
        <p style={{ color: "green", fontWeight: "bold" }}>
          Keep up the good work!
        </p>
      )}
    </div>
  );
}

export default App;
