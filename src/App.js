import StudentCard from "./StudentCard";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Student Info</h1>
      <StudentCard name="Jester" age={22} course="Computer Science" />
      <StudentCard name="Amy" age={20} course="Information Technology" />
      <StudentCard name="Darwin" age={23} course="Engineering" />
    </div>
  );
}

export default App;
