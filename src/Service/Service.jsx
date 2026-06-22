import React from 'react'
import ServiceCard from './ServiceCard'
import { Col } from 'reactstrap'

import weatherImg from '../assets/images/weather.png'
import guideImg from '../assets/images/guide.png'
import customizationImg from '../assets/images/customization.png'


const servicesData = [
  {
    imgUrl: weatherImg,
    title: "Calculate Weather",
    desc: "loream jwehfubqg 3rgjqeog kjuewf ",
  },
  {
    imgUrl: guideImg,
    title: "Calculate Weather",
    desc: "loream jwehfubqg 3rgjqeog kjuewf ",
  },
  {
    imgUrl: customizationImg,
    title: "Calculate Weather",
    desc: "loream jwehfubqg 3rgjqeog kjuewf ",
  }
]

const Service = () => {
  return <>


    {
      servicesData.map((item, index) => (
        <Col lg='3' key={index} className='mb-4'>
          <ServiceCard item={item} />
        </Col>
      ))}
  </>

}

export default Service
