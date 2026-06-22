import React, { useEffect, useContext, useRef, useState } from 'react';
import '../style/tour-details.css';
import { Container, Row, Col, Form, ListGroup } from 'reactstrap';
import { useParams } from 'react-router-dom';
import avatar from '../assets/images/avatar.jpg';
import calculateAverageRating from '../utils/AvrRating';
import { BASE_URL } from '../utils/Config';
import useFetch from '../hook/UseFetch';
import Booking from '../components/Booking/Booking';
import { AuthContext } from '../components/context/AuthContext';

const TourDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const reviewMsgRef = useRef('');
  const [rating, setRating] = useState(null);

  const { data: tour, loading, error } = useFetch(`${BASE_URL}/tours/${id}`);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();

    const reviewText = (reviewMsgRef.current?.value || "").trim();
    const numericRating = typeof rating === "number" ? rating : Number(rating);

    if (!user) {
      alert("Please log in to submit a review.");
      return;
    }
    if (!reviewText) {
      alert("Please write a review message.");
      return;
    }
    if (!Number.isFinite(numericRating) || numericRating <= 0) {
      alert("Please select a rating (1-5).");
      return;
    }

    const reviewObj = {
      username: user?.username,
      reviewText,
      rating: numericRating,
      tourId: id
    };

    try {
      const res = await fetch(`${BASE_URL}/review/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(reviewObj)
      });

      const result = await res.json();

      if (!res.ok) {
        return alert(result.message);
      
      }

      alert(result.message); 
      window.location.reload();

    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <h3 className='text-center mt-5'>Loading...</h3>;
  if (error) return <h3 className='text-center mt-5'>{error}</h3>;
  if (!tour) return <h3 className='text-center mt-5'>Tour not found</h3>;

  const {
    photo,
    title,
    desc,
    price,
    reviews = [],
    city,
    address,
    maxGroupSize
  } = tour;

  const { avgRating } = calculateAverageRating(reviews);

  const imageUrl = photo
    ? `http://localhost:4000/images/${photo}`
    : "https://images.unsplash.com/photo-1501785888041-af3ef285b470";

  const options = { day: "numeric", month: "long", year: "numeric" };

  return (
    <section>
      <Container>
        <Row>
          <Col lg='8'>
            <div className='tour_content'>
              <img src={imageUrl} alt={title} />

              <div className='tour_info'>
                <h2>{title}</h2>

                <div className='d-flex align-items-center gap-5'>
                  <span className="tour_rating d-flex align-items-center gap-1">
                    <i className="ri-star-fill"></i>
                    {avgRating === 0 ? "Not rated" : avgRating}
                    {reviews.length > 0 && <span>({reviews.length})</span>}
                  </span>

                  <span>
                    <i className='ri-map-pin-user-fill'></i> {address}
                  </span>
                </div>

                <div className="tour-extra-details">
                  <span><i className='ri-map-pin-2-line'></i> {city}</span>
                  <span>
                    <i className='ri-money-dollar-circle-line'></i>
                    ${price}/per person
                  </span>
                  <span>
                    <i className='ri-group-line'></i> {maxGroupSize}
                  </span>
                </div>

                <h5>Description</h5>
                <p>{desc}</p>
              </div>

              {/* Reviews */}
              <div className='tour_reviews mt-4'>
                <h4>Reviews ({reviews.length})</h4>

                <Form onSubmit={submitHandler}>
                  <div className='d-flex align-items-center gap-3 mb-4 rating_group'>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} onClick={() => setRating(star)}>
                        {star} <i className='ri-star-s-fill'></i>
                      </span>
                    ))}
                  </div>

                  <div className='review_input'>
                    <input
                      type="text"
                      ref={reviewMsgRef}
                      placeholder='Share your thoughts'
                      required
                    />


                    <button className='btn primary_btn text-white' type='submit'>
                      Submit
                    </button>

                  </div>
                </Form>

                <ListGroup className="user__reviews">
                  {reviews.map((review, index) => (
                    <div className="review__item" key={index}>
                      <img src={avatar} alt="" />

                      <div className="w-100">
                        <div className="d-flex align-items-center justify-content-between">
                          <div>
                            <h5>{review.username || "User"}</h5>
                            <p>
                              {new Date(review.createdAt || Date.now()).toLocaleDateString("en-US", options)}
                            </p>
                          </div>

                          <span className='d-flex align-items-center'>
                            {review.rating || 5} <i className='ri-star-s-fill'></i>
                          </span>
                        </div>

                        <h6>{review.reviewText || "Amazing tour!"}</h6>
                      </div>
                    </div>
                  ))}
                </ListGroup>

              </div>
            </div>
          </Col>

          <Col lg='4'>
            <Booking tour={tour} avgRating={avgRating} />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default TourDetails;