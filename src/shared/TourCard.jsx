import React from "react";
import { Card, CardBody } from "reactstrap";
import { Link } from "react-router-dom";
import calculateAverageRating from "../utils/AvrRating";

const TourCard = ({ tour }) => {
  const {
    _id,
    id,
    title,
    city,
    photo,
    price,
    featured,
    reviews = [],
  } = tour;

  const { avgRating } = calculateAverageRating(reviews);
  const tourId = _id || id;
  const detailsPath = tourId ? `/tour-details/${tourId}` : "/tours";

  // ✅ image fallback (agar photo na ho ya galat ho)
  const imageUrl =
    photo && photo.startsWith("http")
      ? photo
      : `http://localhost:4000/images/${photo}`;

  return (
    <div className="tour_card">
      <Card>
        <div className="tour_img">
          <img
            src={imageUrl}
            alt={title}
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470";
            }}
          />

          {featured && <span className="tour_badge">Featured</span>}
        </div>

        <CardBody>
          <div className="card_top d-flex align-items-center justify-content-between">
            <span className="tour_location d-flex align-items-center gap-1">
              <i className="ri-map-pin-line"></i>
              {city}
            </span>

            <span className="tour_rating d-flex align-items-center gap-1">
              <i className="ri-star-fill"></i>

              {avgRating === 0 ? "Not rated" : avgRating}

              {reviews.length > 0 && <span>({reviews.length})</span>}
            </span>
          </div>

          <h5 className="tour_title">
            <Link to={detailsPath}>{title}</Link>
          </h5>

          <div className="card_bottom d-flex align-items-center justify-content-between">
            <h5 className="mb-0">
              ${price} <span>/per person</span>
            </h5>

            <Link
              to={detailsPath}
              className="btn booking_btn primary__btn"
            >
              Book Now
            </Link>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default TourCard;