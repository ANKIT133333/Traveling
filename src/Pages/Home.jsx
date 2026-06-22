import React from 'react';

import '../style/Home.css';
import { Container, Row, Col } from 'reactstrap';
import worldImg from '../assets/images/world.png';
import heroImg from '../assets/images/hero-img01.jpg';
import heroImg02 from '../assets/images/hero-img02.jpg';
import heroVideo from '../assets/images/hero-video.mp4';
import experienceImg from '../assets/images/experience.png';
import SearchBar from '../shared/SearchBar';
import Service from '../Service/Service';
import Subtitle from '../shared/Subtitle';

import FeatureTourList from '../components/FeatureTourList/FeatureTourList';
import MasonryImagesGallery from '../components/Image-gallery/MasonryImagesGallery';
import Testimonial from '../components/Testimonial/Testimonial';
import Newsletter from '../shared/Newsletter/Newsletter';
// import Subtitle from '../shared/Subtitle';

const Home = () => {
  return (
    <>
      <section>
        <Container>
          <Row className="align-items-center">

            {/* LEFT CONTENT */}
            <Col lg="6">
              <div className="hero_content">

                <div className="hero_subtitle">
                  {/* <Subtitle subtitle="Know Before You Go" /> */}
                  <h2 className="hero_subtitle mt-3">Know Before You Go</h2>
                  <img src={worldImg} alt="world" />
                </div>

                <h1>
                  Traveling opens the door to creating
                  <span className="highlight"> memories</span>
                </h1>

                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Ullam ipsum nobis asperiores soluta voluptas quas voluptates.
                </p>

              </div>
            </Col>

            {/* RIGHT IMAGES */}
            <Col lg="6">
              <div className="hero_images">

                <div className="hero_img-box">
                  <img src={heroImg} alt="travel" />
                </div>

                <div className="hero_img-box mt-4">
                  <video src={heroVideo} autoPlay loop muted />
                </div>

                <div className="hero_img-box mt-5">
                  <img src={heroImg02} alt="travel" />
                </div>

              </div>
            </Col>
            <SearchBar />
          </Row>
        </Container>
      </section>

      {/* // home section end */}

      <section>
        <Container>
          <Row>
            <Col lg="3">
              <h5 className="services_subtitle">What we serve</h5>
              <h2 className="services_title">We offer our best services</h2>
            </Col>
            <Service />
          </Row>
        </Container>
      </section>
      {/* // feature section start */}

      <section>
        <Container>
          <Row>
            <Col lg='12' className='md-5'>
              <Subtitle subtitle={'Explore'} />
              <h3 className='font-size'>Explore</h3>
              <h2 className='feature_tour-title'>Our Feature tours</h2>
            </Col>
            <FeatureTourList />
          </Row>
        </Container>
      </section>

      {/* // feature section end */}



      {/* // experience section start */}
      <section>
        <Container>
          <Row>
            <Col lg='6'>
              <div className="experience_content">
                <h5 className="services_subtitle">Experience</h5>
                <h2>With our all experience <br /> we will serve you</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.</p>
              </div>

              <div className='counter_wrapper d-flex align-items-center gap-5'>
                <div className='counter_box'>
                  <span>12k+</span>
                  <h6>Successful trips</h6>
                </div>

                <div className='counter_box'>
                  <span>2k+</span>
                  <h6>Regular Clients</h6>
                </div>

                <div className='counter_box'>
                  <span>15</span>
                  <h6>Years experience</h6>
                </div>
              </div>
            </Col>
            <Col lg='6'>
              <div className="experience_img">
                <img src={experienceImg} alt="" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* // experience section end */}


      {/* // gallery section start */}
      <section>
        <Container>
          <Row>
            <Col lg='12'>

              <h5 className="services_subtitle">Gallery</h5>
              <h2 className='gallery_title'>Visit our customers tour gallery</h2>
            </Col>
            <Col lg='12' className="masonry_img">
              <MasonryImagesGallery />
            </Col>
          </Row>
        </Container>
      </section>

      {/* // gallery section end */}


      {/*    testimonial start                */}

      <section>
        <Container>
          <Row>
            <Col lg='12'>

              <h5 className="services_subtitle">Testimonial</h5>
              <h2 className='testimonial_title'>What our fan say about</h2>
            </Col>
            <Col lg='12'>
              <Testimonial />
            </Col>
          </Row>
        </Container>
      </section>

      {/*    testimonial end             */}


      {/*    newsletter start              */}


      <section>
        <Container>
          <Row>
            <Col lg='12'>
              <Newsletter />
            </Col>
          </Row>
        </Container>
      </section>
      {/*    newsletter end             */}


    </>
  );
};

export default Home;