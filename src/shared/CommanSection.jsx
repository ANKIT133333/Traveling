import React from 'react'
import './Comman-section.css'
import { Container, Row, Col } from 'reactstrap'

const CommanSection = ({title}) => {
  return (
    <section className='common_section'>
      <Container>
        <Row>
          <Col lg='12'>
            <h2 className='text-center text-white'>{title}</h2>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default CommanSection
