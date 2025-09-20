import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Login from './App1.tsx';
import ParentComponent from './Chat.tsx';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h2>Login</h2>
      </div>
      <Login />
    </>
  );
}

export default App;
