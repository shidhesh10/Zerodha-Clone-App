/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';

function Hero() {
    return (
        <section className="container-fluid bg-primary text-white py-4" id="supportHero">

            {/* Header */}
            <div className="container">
                <div className="d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">Support Portal</h4>
                    <a href="#">Track Tickets</a>
                </div>
            </div>

            <div className="container mt-5 pt-lg-4">
                <div className="row g-5">

                    {/* Search Section */}
                    <div className="col-12 col-lg-7">
                        <h1 className="fs-3 mb-4">
                            Search for an answer or browse help topics to create a ticket
                        </h1>

                        <input
                            type="text"
                            className="form-control form-control-lg mb-3"
                            placeholder="Eg: How do I activate F&O, why is my order getting rejected"
                        />

                        <div className="d-flex flex-wrap gap-3">
                            <a href="#" className="text-white">Track account Opening</a>
                            <a href="#" className="text-white">Track segment activation</a>
                            <a href="#" className="text-white">Intraday Margins</a>
                            <a href="#" className="text-white">Kite user manual</a>
                        </div>
                    </div>

                    {/* Featured Section */}
                    <div className="col-12 col-lg-5">
                        <h1 className="fs-3 mb-4">Featured</h1>

                        <ol className="ps-3">
                            <li className="mb-2">
                                <a href="#" className="text-white">
                                    Current Takeovers and Delisting - January 2026
                                </a>
                            </li>

                            <li>
                                <a href="#" className="text-white">
                                    Latest Intraday leverage - MIS & CO
                                </a>
                            </li>
                        </ol>
                    </div>

                </div>
            </div>

        </section>
    );
}

export default Hero;