import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from 'react-router-dom';
import { PiCaretRight } from "react-icons/pi";
import parkingImg from "../../../src/img/parking.jpg";
const Pricing: React.FC = () => {
 
  return (
    <div className="registration">
      {/* Inner banner */}
      <section className="inner-banner pricing-banner">
        <Container>
          <Row className="align-items-center text-center">
            <Col>
              <h1 className="page-title">DropNPark Rates <br></br> Find Your <span>Perfect Parking</span> Option.</h1>
            </Col>
          </Row>
        </Container>
      </section>


      <Container>
        <Row>
                    <Col>
                    <nav className="custom-breadcrumb">
                      <span className="breadcrumb-item">View Rates</span>
                      <span className="breadcrumb-separator">{">"}</span>
                      <span className="breadcrumb-item active">Parking Options</span>
                      
                    </nav>
                    </Col>
                  </Row>
        <Row>
            <Col md={12} className="mx-auto">
                <div className="pricing-rates">
                    <div className="row">
                        <div className="col-lg-3 col-md-3">
                            <div className="pricing-inner">
                                <h2 className="p-head">Valet</h2>
                                 <p className="p-text">Save $40.00 based on our regular rate.</p>
                                <h2 className="pricing-text">$110.40</h2>
                                <p className="taxes-text">+ taxes and fuel surcharge</p>
                                <Link to='/addonservices' className="submit-btn add-vechicle">BOOK NOW</Link>
                                <p className="para-txt">Enjoy a fast, easy, and affordable trip to the terminal. Your parking is already taken care of.</p>
                                <h4>LEARN MORE</h4>
                                
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3">
                            <div className="pricing-inner">
                                <h2 className="p-head">Drive N Drop</h2>
                                 <p className="p-text">Save $40.00 based on our regular rate.</p>
                                <h2 className="pricing-text">$110.40</h2>
                                <p className="taxes-text">+ taxes and fuel surcharge</p>
                                <Link to='/addonservices' className="submit-btn add-vechicle">BOOK NOW</Link>
                                <p className="para-txt">Enjoy a fast, easy, and affordable trip to the terminal. Your parking is already taken care of.</p>
                                <h4>LEARN MORE</h4>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3">
                            <div className="pricing-inner">
                                <h2 className="p-head">Standard</h2>
                                <p className="p-text">Save $40.00 based on our regular rate.</p>
                                <h2 className="pricing-text">$110.40</h2>
                                <p className="taxes-text">+ taxes and fuel surcharge</p>
                                <Link to='/addonservices' className="submit-btn add-vechicle">BOOK NOW</Link>
                                <p className="para-txt">Enjoy a fast, easy, and affordable trip to the terminal. Your parking is already taken care of.</p>
                                <h4>LEARN MORE</h4>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3">
                            <div className="pricing-inner">
                                <h2 className="p-head">Basic</h2>
                                 <p className="p-text">Save $40.00 based on our regular rate.</p>
                                <h2 className="pricing-text">$110.40</h2>
                                <p className="taxes-text">+ taxes and fuel surcharge</p>
                                <Link to='/addonservices' className="submit-btn add-vechicle">BOOK NOW</Link>
                                <p className="para-txt">Enjoy a fast, easy, and affordable trip to the terminal. Your parking is already taken care of.</p>
                                <h4>LEARN MORE</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </Col>
        </Row>
      </Container>

      <div className="parking-type">
        <div className="container">
            <div className='heading-wrapper text-center'>
                <h2>Find Your Perfect Parking Space</h2>
            </div>
            <div className="row align-items-stretch">
                <div className="col-md-3 col-lg-3">
                    <div className="for-row-flex">
                    <div>
                        <h3>Valet Parking</h3>
                        <p>Drop your car directly at the terminal curb. We park it securely, and it's waiting for you upon return.</p>
                        <h5>Fastest, most effortless experience.</h5>
                    </div>
                    <div>
                        <h3>Short-Term Lot</h3>
                        <p>Ideal for stays up to 24 hours, greeting/farewell, or brief business travel. Located near the terminal.</p>
                        <h5>Quickest entry and exit for brief visits.</h5>
                    </div>
                    <div>
                        <h3>Long-Term Lot</h3>
                        <p>Affordable daily rates designed for trips lasting several days or weeks.</p>
                        <h5>Cost-effective solution for longer travel.</h5>
                    </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-6">
                    <div className="parking-img"><img src={parkingImg} alt="parking"/></div>
                </div>
                <div className="col-md-3 col-lg-3">
                    <div className="for-row-flex">
                    <div>
                        <h3>Premium Parking</h3>
                        <p>Guaranteed parking spaces in the most convenient area of the terminal garage or lot.</p>
                        <h5>Ultimate proximity and guaranteed space.</h5>
                    </div>
                    <div>
                        <h3>Parking Garage</h3>
                        <p>Convenient, weather-protected parking located adjacent to the terminal. Best for stays up to a few days.</p>
                        <h5>Weather protection and close terminal access.</h5>
                    </div>
                    <div>
                        <h3>Long-Term Lot</h3>
                        <p>The most affordable option for extended stays.</p>
                        <h5>Best value for travelers on a budget.</h5>
                    </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
  
};

export default Pricing;
