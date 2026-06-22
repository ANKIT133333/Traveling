import React, { useState, useContext } from 'react'
import { Container, Row, Col, Form, FormGroup, Button } from 'reactstrap'
import { Link, useNavigate } from 'react-router-dom'
import '../style/login.css'
import loginImg from '../assets/images/login.png'
import userIcon from '../assets/images/user.png'

import { AuthContext } from '../components/context/AuthContext'
import { BASE_URL } from '../utils/Config'

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  })

  const { dispatch, loading } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setCredentials((prev) => ({ ...prev, [e.target.id]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const payload = {
      email: credentials.email.trim().toLowerCase(),
      password: credentials.password,
    }

    if (!payload.email || !payload.password) {
      return alert('Email and password are required')
    }

    dispatch({ type: 'LOGIN_START' })

    try {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      })

      const result = await res.json().catch(() => ({}))

      if (!res.ok) {
        dispatch({
          type: 'LOGIN_FAILURE',
          payload: result.message || 'Login failed',
        })
        return alert(result.message || 'Login failed')
      }

      dispatch({ type: 'LOGIN_SUCCESS', payload: result.data })
      navigate('/')
    } catch (err) {
      dispatch({ type: 'LOGIN_FAILURE', payload: err.message })
      alert(err.message)
    }
  }

  return (
    <section>
      <Container>
        <Row>
          <Col lg="8" className="m-auto">
            <div className="login__container d-flex justify-content-between">
              <div className="login__img">
                <img src={loginImg} alt="" />
              </div>
              <div className="login__form">
                <div className="user">
                  <img src={userIcon} alt="" />
                </div>
                <h2>Login</h2>
                <Form className="auth__form" onSubmit={handleSubmit}>
                  <FormGroup className="mb-3">
                    <input
                      type="email"
                      placeholder="Email"
                      required
                      id="email"
                      autoComplete="email"
                      onChange={handleChange}
                    />
                  </FormGroup>
                  <FormGroup className="mb-3">
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      id="password"
                      autoComplete="current-password"
                      onChange={handleChange}
                    />
                  </FormGroup>
                  <Button
                    className="btn secondary__btn auth__btn"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'Please wait...' : 'Login'}
                  </Button>
                </Form>
                <p>
                  Don&apos;t have an account? <Link to="/register">Create</Link>
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Login
