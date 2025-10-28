import { useState } from "react";

const Forms = () => {
  const [formState, setFormState] = useState({
    name: "Leoalex",
    email: "leoalex@gmail.com",
    password: "",
    gender: "NotoSay",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prevData) => ({ ...prevData, [name]: value }));
  };

  return (
    <div>
      <h2>Register</h2>
      <form>
        <div>
          <p>
            <label>Name</label>
          </p>
          <input
            type="text"
            name="name"
            id="name"
            defaultValue={formState.name}
            placeholder="Enter your Name"
            required
          />
        </div>
        <div>
          <p>
            <label>Email</label>
          </p>
          <input
            type="email"
            name="email"
            id="email"
            defaultValue={formState.email}
            onChange={handleChange}
            placeholder="Enter your Email"
            required
          />
        </div>
        <div>
          <p>
            <label>Password</label>
          </p>
          <input
            type="password"
            name="password"
            defaultValue={formState.password}
            onChange={handleChange}
            id="password"
            placeholder="Enter your Password"
            required
          />
        </div>
        <div>
          <p>
            <label>Gender</label>
          </p>
          <select
            id="gender"
            defaultValue={formState.gender}
            onChange={handleChange}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="NotoSay">Not To Say</option>
          </select>
        </div>
        <div>
          <button type="submit">Register</button>
        </div>
      </form>
    </div>
  );
};

export default Forms;
