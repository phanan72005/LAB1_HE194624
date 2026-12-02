
import StudentProfile from "./components/StudentProfile";
import FriendsList from "./components/FriendsList";
import studentProfile from "./datas/student";
import "./datas/App.css";

function App() {
  return (
    <div className="app-container">

      <StudentProfile student={studentProfile} />

      <FriendsList />
    </div>
  );
}

export default App;
