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
            <div className="row">
                <div className="col-6 p-5">
                    <img src={imageURL} />
                </div>
                <div className="col-6 p-5 mt-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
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