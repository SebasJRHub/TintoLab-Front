import './Login.css'
import React from 'react'
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from 'react';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (

    <div className="login-container">
      <div className="login-box">
        <form action="">
          <h2>Tinto Lab</h2>
          <div className='lg-input'>
            <input type="text" placeholder='Usuario' />
            <FaUser className='lg-icono' />
          </div>
          <div className='lg-input'>
            <input type={showPassword ? "text" : "password"}
              placeholder='Contraseña' />
            <span className='lg-icono-ojo' onClick={() => setShowPassword(!showPassword)}>

              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            <FaLock className='lg-icono' />
          </div>
          <button className='lg-buttom' type="submit">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  );
}
export default Login;