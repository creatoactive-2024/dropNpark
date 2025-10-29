import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from 'react-router-dom';
import { PiCaretRight } from "react-icons/pi";
import parkingImg from "../../../src/img/parking.jpg";
const PaymentSuccessful: React.FC = () => {
 
  return (
    <div className="registration">
      {/* Inner banner */}
      <section className="inner-banner registration-banner">
        <Container>
          <Row className="align-items-center text-center">
            <Col>
              <h1 className="page-title">Welcome to the New <br></br><span>DropNPark</span> Rewards</h1>
            </Col>
          </Row>
        </Container>
      </section>


      <Container>
        <Row>
            <Col md={12} className="mx-auto">
                
                <p className="navigation-links">View Rates <PiCaretRight /> Parking Options</p>
            
            </Col>
        </Row>
      </Container>

      
    </div>
  );
  
};

export default PaymentSuccessful;
