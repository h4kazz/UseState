import { useState } from "react";

export default function Exercise5() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { name, email, password } = user;

  const handleChange = (e) => {
    setUser({
        ...user,
        [e.target.name]: e.target.value
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <div>
        <label htmlFor="name">
          Name: <input type="text" name="name" id="name" onChange={handleChange} className="border" />
        </label>
      </div>
      <div>
        <label htmlFor="email">
          Email: <input type="email" name="email" id="email" onChange={handleChange} className="border" />
        </label>
      </div>
      <div>
        <label htmlFor="mpasswordi">
          Password: <input type="password" name="password" id="password" onChange={handleChange} className="border" />
        </label>
      </div>
      <div>
        {name && <p>Your name: {name}</p>}
        {email && <p>Your email: {email}</p>}
        {password && <p>Your password: {password}</p>}
      </div>
    </div>
  );
}
