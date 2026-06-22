import React from "react";
import { Col } from "reactstrap";
import TourCard from "../../shared/TourCard";
import UseFetch from "../../hook/UseFetch";
import { BASE_URL } from "../../utils/Config";

const FeatureTourList = () => {
  const { data: featuredTours, loading, error } =
    UseFetch(`${BASE_URL}/tours/search/getFeaturedTour`);
  console.log(featuredTours)
  if (loading) return <h4>Loading...</h4>;
  if (error) return <h4>{error}</h4>;

  return (
    <>
      {featuredTours?.map((tour) => (
        <Col lg="3" className="mb-4" key={tour._id}>
          <TourCard tour={tour} />
        </Col>
      ))}
    </>
  );
};

export default FeatureTourList;