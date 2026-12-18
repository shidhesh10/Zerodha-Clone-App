/* eslint-disable jsx-a11y/alt-text */
import React from 'react';

function LeftSection({
    imageURL, 
    productName, 
    productDescription, 
    tryDemo, 
    learnMore, 
    googlePlay, 
    appStore,
    linkName1,
    linkName2
}) {
    return ( 
        <div className="container">
            <div className="row  align-items-center">
                <div className="col-6 p-5">
                    <img src={imageURL} />
                </div>
                <div className="col-1"></div>
                <div className="col-5 p-5">
                    <h1 className='mt-5 fs-3 mb-3 text-body-secondary'>{productName}</h1>
                    <p className='lh-lg w-75' style={{fontSize:"16px", fontWeight:"475"}}>{productDescription}</p>
                    <div>
                        {linkName1 && (
                            <a href={tryDemo} className='text-decoration-none'>{linkName1} <i className="fa-solid fa-arrow-right-long"></i></a>
                        )}
                        {linkName2 && (
                            <a href={learnMore} style={{marginLeft:"50px"}} className='text-decoration-none'>{linkName2} <i className="fa-solid fa-arrow-right-long"></i></a>
                        )}
                        
                    </div>
                    
                    <div className='mt-3'>
                        <a href={googlePlay}><img src="media/images/googlePlayBadge.svg" /></a>
                        <a href={appStore} style={{marginLeft:"50px"}}><img src="media/images/appstoreBadge.svg" /></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default LeftSection;