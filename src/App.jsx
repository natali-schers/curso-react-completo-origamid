import "./App.css";
import UseEffectClass from "./pages/UseEffectClass";
import UseEffectExercise from "./pages/UseEffectExercise";
import UseRefClass from "./pages/UseRefClass";
import UseStateExercise from "./pages/UseStateExercise";
import UseMemoClass from "./pages/UseMemoClass";
import { UserContext, UserStorage } from "./context/UserContext";
import UseContextClass from "./pages/UseContextClass";
import { GlobalStorage } from "./context/GlobalContext";
import ProductList from "./components/ProductList";

function App() {
  return (
    <>
      {/* <UseStateExercise /> */}
      {/* <UseEffectClass /> */}
      {/* <UseEffectExercise /> */}
      {/* <UseRefClass /> */}
      {/* <UseMemoClass /> */}
      {/* <UserStorage>
        <UseContextClass />
      </UserStorage> */}

      <GlobalStorage>
        <ProductList />
      </GlobalStorage>
    </>
  );
}

export default App;
