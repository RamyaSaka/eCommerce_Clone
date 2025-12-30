import React from 'react'
import './DesciptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">
                Description
            </div>
            <div className='description-nav-box fade'>Reviews (122)</div>
        </div>
        <div className="descriptionbox-description">
            <p>An e-commerce wensite is an online platform that.... </p>
            <p>An e-commerce...</p>
        </div>

    </div>
  )
}

export default DescriptionBox