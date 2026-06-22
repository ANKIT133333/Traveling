// import React from 'react';
// import { useLocation } from 'react-router-dom';
// import { Container, Row, Col } from 'reactstrap';
// import TourCard from '../shared/TourCard';

// const SearchResultList = () => {
//   const location = useLocation();
//   const tours = location.state;

//   return (
//     <section>
//       <Container>
//         <Row>
//           {tours?.length === 0 ? (
//             <h4>No tours found</h4>
//           ) : (
//             tours?.map((tour) => (
//               <Col lg="3" key={tour._id}>
//                 <TourCard tour={tour} />
//               </Col>
//             ))
//           )}
//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default SearchResultList;
import React, { useState, useEffect } from 'react'
import CommanSection from '../shared/CommanSection'
import { Container, Row, Col } from 'reactstrap'
import { useLocation } from 'react-router-dom'
import TourCard from '../shared/TourCard'
import Newsletter from '../shared/Newsletter/Newsletter'

const SearchResultList = () => {

  const location = useLocation();
  const [data, setData] = useState([]);

  useEffect(() => {
    if (location.state) {
      setData(location.state);
    }
  }, [location.state]);

  return (
    <>
      <CommanSection title={"Tour Search Result"} />
      <section>
        <Container>
          <Row>
            {
              data.length === 0 ? (
                <h4 className='text-center'>No Tours Found</h4>
              ) : (
                data.map((tour) => (
                  <Col lg="3" className="mb-4" key={tour._id}>
                    <TourCard tour={tour} />
                  </Col>
                ))
              )
            }
          </Row>
        </Container>
      </section>
      <Newsletter/>
    </>
  )
}

export default SearchResultList