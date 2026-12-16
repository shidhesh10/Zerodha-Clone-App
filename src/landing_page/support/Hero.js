import React from 'react';

function Hero() {
    return (
        <section id="supportHero">

            <div id="supportWrapper">
                <h4>Support Portal</h4>
                <a href="#">Track Tickets</a>
            </div>

            <div className="support-content">
                <div className="row">

                    <div className="col-md-7">
                        <h1 className="fs-3">
                            Search for an answer or browse help topics to create a ticket
                        </h1>

                        <input
                            type="text"
                            placeholder="Eg: How do I activate F&O, why is my order getting rejected"
                        />

                        <div className="support-links">
                            <a href="#">Track account Opening</a>
                            <a href="#">Track segment activation</a>
                            <a href="#">Intraday Margins</a>
                            <a href="#">Kite user manual</a>
                        </div>
                    </div>

                    <div className="col-md-5">
                        <h1 className="fs-3">Featured</h1>
                        <ol>
                            <li><a href="#">Current Takeovers and Delisting - January 2026</a></li>
                            <li><a href="#">Latest Intraday leverage - MIS & CO</a></li>
                        </ol>
                    </div>

                </div>
            </div>

        </section>
    );
}

export default Hero;