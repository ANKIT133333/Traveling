import React, { useState, useContext } from 'react';
import './Booking.css';
import { Form, FormGroup, ListGroup, ListGroupItem, Button } from 'reactstrap';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BASE_URL } from '../../utils/Config';

const Booking = ({ tour, avgRating }) => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const price = tour?.price || 0;
  const reviews = tour?.reviews || [];

  const [booking, setBooking] = useState({
    fullName: '',
    phone: '',
    guestSize: 1,
    bookAt: ''
  });

  const handleChange = e => {
    setBooking(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };



  const handleClick = async e => {
    e.preventDefault();

    if (!user) {
      return alert("Please sign in to book a tour");
    }

    try {
      const res = await fetch(`${BASE_URL}/booking`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: "include",
        body: JSON.stringify({
          ...booking,
          userId: user._id,
          userEmail: user.email,
          tourName: tour.title,
          price
        })
      });

      const result = await res.json();
      console.log(result);

      if (!res.ok) {
        return alert(result.message || "Something went wrong");
      }

      alert("Booking successful");
      navigate("/thank-you");

    } catch (error) {
      alert("Booking failed");
      console.error(error);
    }
  };

  const serviceFee = 10;
  const totalAmount = Number(price) * Number(booking.guestSize) + serviceFee;

  return (
    <div className='booking'>
      {/* Top */}
      <div className='booking_top d-flex align-items-center justify-content-between'>
        <h3>${price} <span>/person</span></h3>

        <span className="tour_rating d-flex align-items-center">
          <i className="ri-star-fill"></i>
          {avgRating === 0 ? "Not rated" : avgRating}
          {reviews.length > 0 && <span>({reviews.length})</span>}
        </span>
      </div>

      {/* Booking Form */}
      <div className='booking_form'>
        <h5>Information</h5>

        <Form className='booking_info-form' onSubmit={handleClick}>
          <FormGroup>
            <input
              type="text"
              placeholder="Full Name"
              id='fullName'
              required
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <input
              type="number"
              placeholder="Phone"
              id='phone'
              required
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup className='d-flex align-items-center gap-3'>
            <input
              type="date"
              id='bookAt'
              required
              onChange={handleChange}
            />
            <input
              type="number"
              placeholder="Guest"
              id='guestSize'
              required
              onChange={handleChange}
            />
          </FormGroup>

          <Button className='btn primary_btn w-100 mt-4' type='submit'>
            Book Now
          </Button>
        </Form>
      </div>

      {/* Booking Bottom */}
      <div className='booking_bottom'>
        <ListGroup>
          <ListGroupItem className='border-0 px-0'>
            <h5 className='d-flex align-items-center justify-content-between'>
              ${price} <span>x {booking.guestSize} person</span>
            </h5>
          </ListGroupItem>

          <ListGroupItem className='border-0 px-0'>
            <h5>Service fee <span>${serviceFee}</span></h5>
          </ListGroupItem>

          <ListGroupItem className='border-0 px-0 total'>
            <h5>Total <span>${totalAmount}</span></h5>
          </ListGroupItem>
        </ListGroup>
      </div>
    </div>
  );
};

export default Booking;