import React from 'react'
import { Container, Row, Col } from 'reactstrap'
import { Link } from 'react-router-dom'
import '../Pages/thankyou.css'
const ThankYou = () => {
    return (
        <section>
            <Container>
                <Row>
                    <Col lg='12' className='text-center pt-5'>
                        <div className='thank_you'>
                            <span>
                                <i className='ri-checkbox-circle-line'></i>
                            </span>
                            <h2 className='mb-4'>Thank You For Your Order</h2>
                            <h4 className='mb-4'>Your order has been placed successfully.</h4>
                        </div>
                        <button className='btn primary_btn w-25'>
                            <Link to='/'>Back to home </Link></button>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default ThankYou