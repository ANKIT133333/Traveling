
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from '../Pages/Home';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import Tour from '../Pages/Tour';
import TourDetails from '../Pages/TourDetails';
import About from '../Pages/About';
import SearchResultList from '../Pages/SearchResultList';
import ThankYou from '../Pages/ThanksYou.jsx';




// App-wide route configuration component
const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/about' element={<About />} />
      <Route path='/register' element={<Register />} />
      <Route path='/thank-you' element={<ThankYou />} />
      <Route path='/tours' element={<Tour />} />
      <Route path='/tour-details/:id' element={<TourDetails />} />
      <Route path="/tours/search" element={<SearchResultList />} />
      {/* <Route path='/search' element={<SearchResultList />} /> */}
      <Route path='*' element={<Navigate to='/' />} />
    </Routes>
  );
};

export default AppRoutes;
