import React, { useState, useEffect } from 'react';
import axios from "axios";
import './App.css';

function App() {
  let [message, setMessage] = useState<string>("");
  let [email, setEmail] = useState<string>("");
  let [password, setPassword] = useState<string>("");

  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/api/test`)
    .then((res) => res.json())
    .then((res) => {
      setMessage(res.message);
    })
  }, [])

  async function handleSubmit(e : React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    console.log("Submitting to:", `${process.env.REACT_APP_BACKEND_URL}/api/register`);
    try{
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/register`, {email, password});
      console.log(response.data);
    }catch(err){
      console.log(err);
    }
  }

  return (
    <div className="App">
      Backend says : {message}

      <form  onSubmit={handleSubmit}>
        <label htmlFor="email">Email : </label>
        <input id="email" type="text" value={email} onChange={(e) => {setEmail(e.target.value)}}/>

        <label htmlFor="password">Password : </label>
        <input id="password" type="text" value={password} onChange={(e) => {setPassword(e.target.value)}}/>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
