import React from 'react'
import Masonry, {ResponsiveMasonry} from 'react-responsive-masonry'
import GalleryImage from './GalleryImage'

const MasonryImagesGallery = () => {
  return (
   <ResponsiveMasonry columnsCountBreakPoints={{350: 1, 750: 3  , 900: 4}}>
    <Masonry gutter='1rem'>
        {
            GalleryImage.map((item, index) => (
                <img key={index} src={item} style={{width: '100%', display: 'block',borderRadius:"10px"}} alt=''  />
            ))
        }
    </Masonry>

   </ResponsiveMasonry>
  )
}

export default MasonryImagesGallery
