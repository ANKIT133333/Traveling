import React, { useState, useContext } from 'react'
import { Container, Row, Col, Form, FormGroup, Button } from 'reactstrap'
import { Link, useNavigate } from 'react-router-dom'
import '../style/login.css'
import registerImg from '../assets/images/register.png'
import userIcon from '../assets/images/user.png'

import { AuthContext } from '../components/context/AuthContext'
import { BASE_URL } from '../utils/Config'

const Register = () => {


  const [credentials, setCredentials] = useState({
    username: '',
    email: '',
    password: ''
  })

  const dispatch = useContext(AuthContext).dispatch


  const handleChange = (e) => {
    setCredentials(prev => ({ ...prev, [e.target.id]: e.target.value }))
  }


  const navigate = useNavigate()

const handleClick = async e => {
  e.preventDefault()

  try {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(credentials)
    })

    const result = await res.json().catch(() => ({}))

    if (!res.ok) {
      return alert(result.message || 'Registration failed')
    }

    dispatch({ type: "REGISTER_SUCCESS" })
    navigate('/login')

  } catch (err) {
    alert(err.message)
  }
}

  return <section>
    <Container>
      <Row>
        <Col lg='8' className='m-auto'>
          <div className="login__container d-flex justify-content-between">
            <div className="login__img">
              <img src={registerImg} alt="" />
            </div>
            <div className="login__form">
              <div className="user">
                <img src={userIcon} alt="" />
              </div>
              <h2>Register</h2>
              <Form className='auth__form' onSubmit={handleClick}>

                <FormGroup className='mb-3'>
                  <input type="text" placeholder='Username' required id='username' onChange={handleChange} />
                </FormGroup>
                <FormGroup className='mb-3'>
                  <input type="email" placeholder='Email' required id='email' onChange={handleChange} />
                </FormGroup>
                <FormGroup className='mb-3'>
                  <input type="password" placeholder='Password' required id='password' onChange={handleChange} />
                </FormGroup>
                <Button className='btn secondary__btn auth__btn' type='submit'>
                  Create Account
                </Button>
              </Form>
              <p>Already have an account? <Link to='/login'>Login</Link></p>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  </section>
}

export default Register
