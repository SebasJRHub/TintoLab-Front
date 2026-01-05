import './Login.css'
import React from 'react'

function Login() {
  return (

    <div className="login-container">
      <div className="login-box">
        <form action="">
          <h2>Tinto Lab</h2>
          <div className='lg-input'>
            <input type="text" placeholder='Usuario'/>
          </div>
          <div className='lg-input'>
            <input type="password" placeholder='Contraseña'/>
          </div>
          <button className='lg-buttom' type="submit">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  )
}
export default Login;