/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';

function RightSection({
    productName,
    learnMoreLink,
    linkName1,
    imageURL,
    productDescription
}) {
    return ( 
        <div className="container" style={{maxWidth:"60%"}}>
            <div className="row  align-items-center">
                <div className="col-6 p-5">
                    <h1 className='mt-5 fs-3 mb-3 text-body-secondary'>{productName}</h1>
                    <p className='lh-lg' style={{fontSize:"16px", fontWeight:"475"}}>{productDescription}</p>
                    <a href={learnMoreLink} className='text-decoration-none'>{linkName1} <i className="fa-solid fa-arrow-right-long"></i> </a>
                </div>

                <div className="col-6 p-5">
                    <img src={imageURL} />
                </div>
            </div>
        </div>
     );
}

export default RightSection;