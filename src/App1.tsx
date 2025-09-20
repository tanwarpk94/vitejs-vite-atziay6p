import React, { useState } from 'react';
import Box from '@mui/material/Box';
import AccountCircle from '@mui/icons-material/AccountCircle';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import ChildComponent from './Chat.tsx';
function Login() {
  const [Isvalidated, setIsvalidated] = useState('0');
  const [UserName, setUserName] = useState('');
  const [Password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleChangeUsername = (e) => {
    setUserName(e.target.value);
    setError(''); // Clear error on change
  };
  const handleChangePassword = (e) => {
    setPassword(e.target.value);
    setError(''); // Clear error on change
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (UserName.trim() !== '' || Password.trim() !== '') {
      fn_validateuser(UserName, Password);
    } else {
      // Handle valid submission

      setError('Input cannot be empty');
    }
  };

  function fn_validateuser(Userid, pass) {
    var jsondata = [
      {
        id: 1,
        username: 'pradeep',
        password: '123456',
      },
      {
        id: 2,
        username: '123',
        password: '123456',
      },
    ];
    var jeepAutos = jsondata.filter(
      (d) => d.username == Userid && d.password == pass
    );
    if (jeepAutos.length > 0) {
      alert(jeepAutos);
      setIsvalidated(1);
    } else {
      setError('Invalid Userid and password');
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        {error && <span style={{ color: 'red' }}>{error}</span>}
        <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
          <AccountCircle sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
          <TextField
            id="input-with-sx"
            label="Enter user name"
            variant="standard"
            value={UserName}
            onChange={handleChangeUsername}
          />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
          <AccountCircle sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
          <TextField
            id="input-with-sx"
            label="Enter password"
            variant="standard"
            value={Password}
            onChange={handleChangePassword}
          />
        </Box>
        <br />
        <Button variant="contained" type="submit">
          Login
        </Button>
        <ChildComponent UserName={UserName} Password={Password} />;
      </form>
    </>
  );
}

export default Login;
