import "./App.css";
import UseEffectClass from "./pages/UseEffectClass";
import UseEffectExercise from "./pages/UseEffectExercise";
import UseRefClass from "./pages/UseRefClass";
import UseStateExercise from "./pages/UseStateExercise";
import UseMemoClass from "./pages/UseMemoClass";
import { UserStorage } from "./context/UserContext";
import UseContextClass from "./pages/UseContextClass";

function App() {
  return (
    <UserStorage>
      {/* <UseStateExercise /> */}
      {/* <UseEffectClass /> */}
      {/* <UseEffectExercise /> */}
      {/* <UseRefClass /> */}
      {/* <UseMemoClass /> */}
      <UseContextClass />
    </UserStorage>
  );
}

export default App;
