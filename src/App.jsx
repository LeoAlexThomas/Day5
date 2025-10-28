import { useState } from "react";
import UserList from "./Components/UserList";

const App = () => {
  const [users, setUsers] = useState([]);

  return (
    <div>
      <h1>User List</h1>
      <UserList userList={users} setUserList={setUsers} />
    </div>
  );
};

export default App;
