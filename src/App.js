import React , {useState} from 'react';
import './App.css';
import userContext from './context/userContext';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './page/Login/Login';
import Signup from './page/Signup/Signup';

function App() {
    const [authUser, setAuthUser] = useState({
      name: "",
      userName: "",
      email: "",
      phone: "",
      password: "",
      confirm: "",
    });
  return (
    <div className="App">
      <userContext.Provider value={{authUser, setAuthUser}}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login user={authUser}/>} />
          <Route path="/signup" element={<Signup user={authUser} setUser={setAuthUser} />} />
        </Routes>
      </BrowserRouter>
      </userContext.Provider>
    </div>
  );
}

export default App;
