import Navbar from "./component/navbar";
import Dashboard from "./component/dashborad";
import StudentForm from "./component/form";

function App() {
  return (
    <>
      <Navbar />
      <div className="flex">
        <Dashboard />
        <StudentForm />
      </div>
    </>
  );
}

export default App;
