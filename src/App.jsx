import { useState } from "react";
import Forms from "./Components/Forms";

const App = () => {
  const [users, setUsers] = useState([]);

  return (
    <div>
      <h1>React Day5</h1>
      <Forms />
    </div>
  );
};

export default App;
