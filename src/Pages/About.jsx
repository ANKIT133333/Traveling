import { Container, Row, Col } from 'reactstrap'
import './about.css'
import { Link } from 'react-router-dom'
const About = () => {
  return <section>
    <Container>
      <Row>
        <Col md={6} className='about-left'>
            <h1>About Us</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate. Doloribus, voluptate. Doloribus, voluptate. Doloribus, voluptate. Doloribus, voluptate. Doloribus, voluptate. Doloribus, voluptate. Doloribus, voluptate. Doloribus, voluptate. Doloribus, voluptate.</p>
            <Link to='/contact' className='btn btn-primary'>Contact Us</Link>
        </Col>
        <Col md={6} className='about-right'>
            <img src='https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29tcGFueSUyMG9mZmljZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60' alt='About Us' />
        </Col>
      </Row>
    </Container>
  </section>
}

export default About
