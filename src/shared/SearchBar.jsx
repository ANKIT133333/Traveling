import React, { useRef } from 'react';
import './SearchBar.css';
import { Col, Form, FormGroup } from "reactstrap";
import { BASE_URL } from './../utils/Config';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const locationRef = useRef('');
  const distanceRef = useRef(0);
  const maxGroupSizeRef = useRef(0);
  const navigate = useNavigate();

  const searchHandler = async (e) => {
    e.preventDefault();

    const location = locationRef.current.value;
    const distance = distanceRef.current.value;
    const maxGroupSize = maxGroupSizeRef.current.value;

    if (location === '' || distance === '' || maxGroupSize === '') {
      return alert('All fields are required!');
    }

    try {
      const res = await fetch(
        `${BASE_URL}/tours/search/getTourBySearch?city=${location}&distance=${distance}&maxGroupSize=${maxGroupSize}`
      );

      if (!res.ok) {
        return alert('Something went wrong');
      }

      const result = await res.json();

      navigate(
        `/tours/search?city=${location}&distance=${distance}&maxGroupSize=${maxGroupSize}`,
        { state: result.data }
      );

    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <Col lg='12'>
      <div className='search_bar'>
        <Form className="d-flex align-items-center gap-4" onSubmit={searchHandler}>
          
          <FormGroup className="d-flex gap-3 form_group form_group-fast">
            <span><i className="ri-map-pin-line"></i></span>
            <div>
              <h6>Location</h6>
              <input type="text" placeholder='Where are you going' ref={locationRef} />
            </div>
          </FormGroup>

          <FormGroup className="d-flex gap-3 form_group form_group-fast">
            <span><i className="ri-map-pin-time-line"></i></span>
            <div>
              <h6>Distance</h6>
              <input type="number" placeholder='Distance k/m' ref={distanceRef} />
            </div>
          </FormGroup>

          <FormGroup className="d-flex gap-3 form_group form_group-last">
            <span><i className="ri-group-line"></i></span>
            <div>
              <h6>Max People</h6>
              <input type="number" placeholder='0' ref={maxGroupSizeRef} />
            </div>
          </FormGroup>

          <button className='search_icon'>
            <i className='ri-search-line'></i>
          </button>

        </Form>
      </div>
    </Col>
  );
};

export default SearchBar;