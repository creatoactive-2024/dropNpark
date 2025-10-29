// import React, { useState } from "react";
// import { Form, Button, Container, Row, Col } from "react-bootstrap";
// import { Link, useNavigate } from 'react-router-dom';


// const Registration: React.FC = () => {
 
//   return (
//     <div className="registration">
//       {/* Inner banner */}
//       <section className="inner-banner registration-banner">
//         <Container>
//           <Row className="align-items-center text-center">
//             <Col>
//               <h1 className="page-title">Welcome to the New <br></br><span>DropNPark</span> Rewards</h1>
//             </Col>
//           </Row>
//         </Container>
//       </section>


//       <Container>
//         <Row>
//             <Col md={12} className="mx-auto">
//                 <span className="mandatory-warn">
//                     * Mandatory fields
//                 </span>
//                 <div className="registration-form">
//                     <Form>
//                         <Row>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Airport Name *</Form.Label>
//                             <Form.Control
//                                 type="text"
//                                 name="airportName"
//                                 placeholder="Enter Airport name & terminal"
//                                 required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Drop Off Date and Time *</Form.Label>
//                             <Form.Control
//                             type="datetime-local"
//                             name="dropOff"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Pick Up Date and Time *</Form.Label>
//                             <Form.Control
//                             type="datetime-local"
//                             name="pickUp"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                          <Form.Group className="custome-form-group">
//                             <Form.Label>Service</Form.Label>
//                             <Form.Select
//                                 name="service"
//                             >
//                                 <option value="">Select Service</option>
//                                 <option value="valet">Valet Parking</option>
//                                 <option value="premium">Premium Parking</option>
//                                 <option value="longterm">Long Term Parking</option>
//                             </Form.Select>
//                         </Form.Group>
//                         </Col>
//                         </Row>
//                         <h5 className="section-title">Your Information</h5>
//                         <Row>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>First Name *</Form.Label>
//                             <Form.Control
//                             type="text"
//                             name="firstName"
//                             placeholder="Enter your first name"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Last Name *</Form.Label>
//                             <Form.Control
//                             type="text"
//                             name="lastName"
//                             placeholder="Enter your last name"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Postal Code *</Form.Label>
//                             <Form.Control
//                             type="text"
//                             name="postalCode"
//                             placeholder="Enter your postal code"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         </Row>
//                         <h5 className="section-title">Sign In Information</h5>
//                         <Row>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Email Address *</Form.Label>
//                             <Form.Control
//                             type="email"
//                             name="email"
//                             placeholder="Enter your email"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Confirm Email Address *</Form.Label>
//                             <Form.Control
//                             type="email"
//                             name="email"
//                             placeholder="Confirm your email"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Password *</Form.Label>
//                             <Form.Control
//                             type="password"
//                             name="password"
//                             placeholder="Enter your password"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Confirm Password *</Form.Label>
//                             <Form.Control
//                             type="password"
//                             name="password"
//                             placeholder="Confirm password"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Mobile Number *</Form.Label>
//                             <Form.Control
//                             type="phone"
//                             name="mobile"
//                             placeholder="Enter your mobile number"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         </Row>
//                         <h5 className="section-title">Vehicle Information</h5>

//                         <Row>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Make</Form.Label>
//                             <Form.Select
//                                 name="make"
//                             >
//                                 <option value="">Make</option>
//                                 <option value="valet">Valet Parking</option>
//                                 <option value="premium">Premium Parking</option>
//                                 <option value="longterm">Long Term Parking</option>
//                             </Form.Select>
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Type</Form.Label>
//                             <Form.Select
//                                 name="type"
//                             >
//                                 <option value="">Type</option>
//                                 <option value="valet">Valet Parking</option>
//                                 <option value="premium">Premium Parking</option>
//                                 <option value="longterm">Long Term Parking</option>
//                             </Form.Select>
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Color</Form.Label>
//                             <Form.Select
//                                 name="color"
//                             >
//                                 <option value="">Color</option>
//                                 <option value="valet">Valet Parking</option>
//                                 <option value="premium">Premium Parking</option>
//                                 <option value="longterm">Long Term Parking</option>
//                             </Form.Select>
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                        <Form.Group className="custome-form-group">
//                             <Form.Label>License Plate</Form.Label>
//                             <Form.Control
//                             type="text"
//                             name="licensePlate"
//                             placeholder="License Plate"
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Province / State</Form.Label>
//                             <Form.Select
//                                 name="provincestate"
//                             >
//                                 <option value="">Province / State</option>
//                                 <option value="valet">Valet Parking</option>
//                                 <option value="premium">Premium Parking</option>
//                                 <option value="longterm">Long Term Parking</option>
//                             </Form.Select>
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Is this an electric vehicle?</Form.Label>
//                             <Form.Select
//                                 name="elevehicle"
//                             >
//                                 <option value="">Yes</option>
//                                 <option value="valet">No</option>
//                             </Form.Select>
//                         </Form.Group>
//                         </Col>
//                         <Col md={6} lg={4}>
//                         <Form.Group className="custome-form-group">
//                             <Form.Label>Coupon/Redeem Code</Form.Label>
//                             <Form.Control
//                             type="text"
//                             name="coupon"
//                             placeholder="Select Coupon or Enter Redeem Code "
//                             required
//                             />
//                         </Form.Group>
//                         </Col>
//                         </Row>
//                         <div className="d-flex registration-btns">
//                             <Button variant="primary" type="submit" className="me-3 primary-btn">
//                                 ADD VEHICLE
//                             </Button>
//                             <Link to="/login" className="btn btn-secondary secondary-btn">
//                                 REMOVE
//                             </Link>
//                         </div>

//                     </Form>
//                     <hr></hr>
//                         <h5 className="section-title">Notification Settings</h5>
//                         <div className="notificatin-text">
//                         <p>Subscribe to the following communication options by selecting
//                             the appropriate checkbox</p>
//                             <h6>I would like to receive communication relating to my reservation:</h6>
//                             <span>(Must select at least one option)</span>
//                         <div className="d-flex checkbox-group">
//                             <Form.Check
//                                 type="checkbox"
//                                 id="email"
//                                 label="Via Email"
//                                 />

//                                 <Form.Check
//                                     type="checkbox"
//                                     id="sms"
//                                     label="Via SMS"    
//                                 />
//                         </div>
//                         <div className="d-flex registration-btns">
//                             <Button variant="primary" type="submit" className=" primary-btn">
//                                 REGISTER
//                             </Button>
//                         </div>
//                         <p className="mb-32">By registering, you agree to DropNPark<br></br>
// <Link to=''>Terms & Conditions</Link> and <Link to=''>Privacy Policy</Link>.</p>
// <p>Already have an account? <Link to=''>Sign In</Link></p>
//                         </div>
//                 </div>
//             </Col>
//         </Row>
//       </Container>
//     </div>
//   );
  
// };

// export default Registration;




import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const Registration: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const postalCodeRegex = /^[A-Za-z0-9\s\-]{3,10}$/;

  const readCheckbox = (form: HTMLFormElement, id: string) => {
    const el = form.querySelector<HTMLInputElement>(`#${id}`);
    return el ? el.checked : false;
  };

const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i; // simple, strong email validation
//   const mobileRegex = /^\+?[0-9]{8,15}$/;
const mobileRegex = /^[0-9]{10}$/;

const validatePayload = (payload: any) => {
  const err: Record<string, string> = {};

  if (!payload.firstName?.trim()) err.firstName = "First name is required";
  if (!payload.lastName?.trim()) err.lastName = "Last name is required";

  if (!payload.email?.trim()) err.email = "Email is required";
  else if (!emailRegex.test(payload.email)) err.email = "Enter a valid email";

  if (!payload.confirmEmail?.trim()) err.confirmEmail = "Confirm email is required";
  else if (payload.email && payload.confirmEmail && payload.email !== payload.confirmEmail)
    err.confirmEmail = "Emails do not match";

  if (!payload.password) err.password = "Password is required";
  else if (payload.password.length < 6) err.password = "Password must be at least 6 characters";

  if (!payload.confirmPassword) err.confirmPassword = "Confirm password is required";
  else if (payload.password && payload.confirmPassword && payload.password !== payload.confirmPassword)
    err.confirmPassword = "Passwords do not match";

if (!payload.mobile?.trim()) {
  err.mobile = "Mobile number is required";
} else if (!mobileRegex.test(payload.mobile)) {
  err.mobile = "Enter a valid 10-digit mobile number";
}


  if (!payload.airportName?.trim()) err.airportName = "Airport name required";

  if (!payload.postalCode?.trim()) err.postalCode = "Postal code is required";
  else if (!postalCodeRegex.test(payload.postalCode)) err.postalCode = "Enter a valid postal code";

  if (!payload.dropOff) err.dropOff = "Drop-off date & time required";
  if (!payload.pickUp) err.pickUp = "Pick-up date & time required";

  if (payload.dropOff && payload.pickUp) {
    const d = new Date(payload.dropOff);
    const p = new Date(payload.pickUp);
    if (isNaN(d.getTime()) || isNaN(p.getTime())) err.pickUp = "Invalid date/time";
    else if (p <= d) err.pickUp = "Pick-up must be after drop-off";
  }

  if (!payload.viaEmail && !payload.viaSMS) err.notifications = "Select at least one notification option";

  return err;
};

const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  const newFormData = { ...formData, [name]: value };
  setFormData(newFormData);

  const updatedErrors = { ...errors };

  // Remove required error if field has value
  if (value.trim()) delete updatedErrors[name];

  // Email validation
  if ((name === "email" || name === "confirmEmail") && newFormData.email && newFormData.confirmEmail) {
    if (!emailRegex.test(newFormData.email)) updatedErrors.email = "Enter a valid email";
    else delete updatedErrors.email;

    if (newFormData.email !== newFormData.confirmEmail) updatedErrors.confirmEmail = "Emails do not match";
    else delete updatedErrors.confirmEmail;
  }

  // Password mismatch
  if ((name === "password" || name === "confirmPassword") && newFormData.password && newFormData.confirmPassword) {
    if (newFormData.password !== newFormData.confirmPassword) updatedErrors.confirmPassword = "Passwords do not match";
    else delete updatedErrors.confirmPassword;
  }

  // Postal code
  if (name === "postalCode" && postalCodeRegex.test(value.trim())) delete updatedErrors.postalCode;

  if (name === "mobile") {
  if (!mobileRegex.test(value.trim())) {
    updatedErrors.mobile = "Enter a valid mobile number 10 digits";
  } else {
    delete updatedErrors.mobile;
  }
}


  setErrors(updatedErrors);
};


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nativeEvent: any = (e as any).nativeEvent;
    const submitter: HTMLButtonElement | null = nativeEvent?.submitter || null;
    const submitText = submitter?.textContent?.trim().toUpperCase() || "";

    if (!submitText.includes("REGISTER")) return;

    const form = e.currentTarget;
    const fd = new FormData(form);

    const emailValues = fd.getAll("email").map((v) => String(v));
    const passwordValues = fd.getAll("password").map((v) => String(v));

    const payload: any = {
        role: "customer",
  airportName: String(fd.get("airportName") || "").trim(),
  dropOff: String(fd.get("dropOff") || ""),
  pickUp: String(fd.get("pickUp") || ""),
  service: String(fd.get("service") || ""),
  firstName: String(fd.get("firstName") || "").trim(),
  lastName: String(fd.get("lastName") || "").trim(),
  postalCode: String(fd.get("postalCode") || "").trim(),
  email: String(fd.get("email") || "").trim(),
  confirmEmail: String(fd.get("confirmEmail") || "").trim(),
  password: String(fd.get("password") || ""),
  confirmPassword: String(fd.get("confirmPassword") || ""),
  mobile: String(fd.get("mobile") || "").trim(),
      vehicle: {
        make: String(fd.get("make") || "").trim(),
        type: String(fd.get("type") || "").trim(),
        color: String(fd.get("color") || "").trim(),
        licensePlate: String(fd.get("licensePlate") || "").trim(),
        provinceOrState: String(fd.get("provincestate") || "").trim(),
        isElectric: String(fd.get("elevehicle") || "").toLowerCase() === "yes",
      },
      coupon: String(fd.get("coupon") || "").trim(),
      viaEmail: readCheckbox(form, "email"),
      viaSMS: readCheckbox(form, "sms"),
      dropOffDateTime: String(fd.get("dropOff") || ""),
      pickUpDateTime: String(fd.get("pickUp") || ""),
      serviceSelected: String(fd.get("service") || ""),
      servicePrice: Number(fd.get("servicePrice") || 0),
      totalAmount: Number(fd.get("totalAmount") || 0),
    };

    const validationErrors = validatePayload(payload);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      const el = form.querySelector<HTMLInputElement | HTMLSelectElement>(
        `[name="${firstKey}"], #${firstKey}`
      );
      if (el) el.focus();
      return;
    }

    const body = {
      role: payload.role,
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      password: payload.password,
      phone: payload.mobile,
      postalCode: payload.postalCode,
      vehicle: payload.vehicle,
      airportName: payload.airportName || undefined,
      dropOffDateTime: payload.dropOffDateTime || undefined,
      pickUpDateTime: payload.pickUpDateTime || undefined,
      serviceSelected: payload.serviceSelected || undefined,
      servicePrice: payload.servicePrice || undefined,
      addons: {},
      paymentMethod: fd.get("paymentMethod") ? String(fd.get("paymentMethod")) : undefined,
      totalAmount: payload.totalAmount || undefined,
      notificationSettings: {
        receiveReservationEmails: payload.viaEmail,
        receiveReservationSMS: payload.viaSMS,
      },
    };

    try {
      setSubmitting(true);
      const res = await fetch("http://localhost:5009/api/users/register-or-update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      navigate("/signin");
    } catch (err) {
      console.error("Registration error:", err);
      alert("Server error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="registration">
      <section className="inner-banner registration-banner">
        <Container>
          <Row className="align-items-center text-center">
            <Col>
              <h1 className="page-title">
                Welcome to the New <br />
                <span>DropNPark</span> Rewards
              </h1>
            </Col>
          </Row>
        </Container>
      </section>

      <Container>
        <Row>
          <Col md={12} className="mx-auto">
            <span className="mandatory-warn">* Mandatory fields</span>
            <div className="registration-form">
              <Form onSubmit={handleSubmit} noValidate>
                <Row>
                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Airport Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="airportName"
                        placeholder="Enter Airport name & terminal"
                        onChange={handleInputChange}
                        required
                        // value managed by DOM/FormData, not component state (keeps markup unchanged)
                      />
                      {errors.airportName && <div className="text-danger">{errors.airportName}</div>}
                    </Form.Group>
                  </Col>
                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Drop Off Date and Time *</Form.Label>
                      <Form.Control type="datetime-local" name="dropOff" onChange={handleInputChange} required />
                      {errors.dropOff && <div className="text-danger">{errors.dropOff}</div>}
                    </Form.Group>
                  </Col>
                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Pick Up Date and Time *</Form.Label>
                      <Form.Control type="datetime-local" name="pickUp" onChange={handleInputChange} required />
                      {errors.pickUp && <div className="text-danger">{errors.pickUp}</div>}
                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Service</Form.Label>
                      <Form.Select name="service">
                        <option value="">Select Service</option>
                        <option value="valet">Valet Parking</option>
                        <option value="premium">Premium Parking</option>
                        <option value="longterm">Long Term Parking</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <h5 className="section-title">Your Information</h5>
                <Row>
                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>First Name *</Form.Label>
                      <Form.Control type="text" name="firstName" placeholder="Enter your first name" onChange={handleInputChange} required />
                      {errors.firstName && <div className="text-danger">{errors.firstName}</div>}

                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Last Name *</Form.Label>
                      <Form.Control type="text" name="lastName" placeholder="Enter your last name" onChange={handleInputChange} required />
                      {errors.lastName && <div className="text-danger">{errors.lastName}</div>}

                    </Form.Group>
                  </Col>

                 <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Postal Code *</Form.Label>
                      <Form.Control
                        type="text"
                        name="postalCode"
                        placeholder="Enter your postal code"
                        required
                       onChange={handleInputChange}
                      />
                      {errors.postalCode && <div className="text-danger">{errors.postalCode}</div>}
                    </Form.Group>
                  </Col>
                </Row>

                <h5 className="section-title">Sign In Information</h5>
                <Row>
                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Email Address *</Form.Label>
<Form.Control
  type="email"
  name="email"
  placeholder="Enter your email"
  value={formData.email || ""}
  onChange={handleInputChange}
  required
/>                      {errors.email && <div className="text-danger">{errors.email}</div>}
                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Confirm Email Address *</Form.Label>
                      {/* duplicate name kept intentionally to match your markup; we use getAll() */}
<Form.Control
  type="email"
  name="confirmEmail"
  placeholder="Confirm your email"
  value={formData.confirmEmail || ""}
  onChange={handleInputChange}
  required
/>                      {errors.confirmEmail && <div className="text-danger">{errors.confirmEmail}</div>}

                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Password *</Form.Label>
<Form.Control
  type="password"
  name="password"
  placeholder="Enter your password"
  value={formData.password || ""}
  onChange={handleInputChange}
  required
/>                       {errors.password && <div className="text-danger">{errors.password}</div>}

                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Confirm Password *</Form.Label>
                      {/* duplicate name kept intentionally */}
<Form.Control
  type="password"
  name="confirmPassword"
  placeholder="Confirm password"
  value={formData.confirmPassword || ""}
  onChange={handleInputChange}
  required
/>                      {errors.confirmPassword  && <div className="text-danger">{errors.confirmPassword }</div>}
                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Mobile Number *</Form.Label>
<Form.Control
  type="text"
  name="mobile"
  placeholder="Enter your mobile number"
  value={formData.mobile || ""}
  onChange={handleInputChange}
  onKeyPress={(e) => {
    const char = String.fromCharCode(e.which);
    // Only allow digits
    if (!/[0-9]/.test(char)) e.preventDefault();
  }}
  maxLength={10} // limit to 10 digits
  required
/>

                      {errors.mobile && <div className="text-danger">{errors.mobile}</div>}
                    </Form.Group>
                  </Col>
                </Row>

                <h5 className="section-title">Vehicle Information</h5>
                <Row>
                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Make</Form.Label>
                      <Form.Select name="make">
                        <option value="">Make</option>
                        <option value="valet">Valet Parking</option>
                        <option value="premium">Premium Parking</option>
                        <option value="longterm">Long Term Parking</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Type</Form.Label>
                      <Form.Select name="type">
                        <option value="">Type</option>
                        <option value="valet">Valet Parking</option>
                        <option value="premium">Premium Parking</option>
                        <option value="longterm">Long Term Parking</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Color</Form.Label>
                      <Form.Select name="color">
                        <option value="">Color</option>
                        <option value="valet">Valet Parking</option>
                        <option value="premium">Premium Parking</option>
                        <option value="longterm">Long Term Parking</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>License Plate</Form.Label>
                      <Form.Control type="text" name="licensePlate" placeholder="License Plate" required />
                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Province / State</Form.Label>
                      <Form.Select name="provincestate">
                        <option value="">Province / State</option>
                        <option value="valet">Valet Parking</option>
                        <option value="premium">Premium Parking</option>
                        <option value="longterm">Long Term Parking</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6} lg={4}>
                    <Form.Group className="custome-form-group">
                      <Form.Label>Is this an electric vehicle?</Form.Label>
                      <Form.Select name="elevehicle">
                        <option value="">Yes</option>
                        <option value="valet">No</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <div className="d-flex registration-btns">
                  {/* ADD VEHICLE kept as submit; form handler will ignore it unless REGISTER clicked */}
                  <Button variant="primary" type="submit" className="me-3 primary-btn">
                    ADD VEHICLE
                  </Button>
                  <Link to="/login" className="btn btn-secondary secondary-btn">
                    REMOVE
                  </Link>
                </div>

                <hr />

                <h5 className="section-title">Notification Settings</h5>

                <div className="notificatin-text">
                  <p>Subscribe to the following communication options by selecting the appropriate checkbox</p>
                  <h6>I would like to receive communication relating to my reservation:</h6>
                  <span>(Must select at least one option)</span>
                  <div className="d-flex checkbox-group">
                    {/* IDs kept as in your UI; names omitted in original so we read by id */}
                    <Form.Check type="checkbox" id="email" label="Via Email" />
                    <Form.Check type="checkbox" id="sms" label="Via SMS" />
                  </div>

                  <div className="d-flex registration-btns">
                    <Button variant="primary" type="submit" className="primary-btn">
                      REGISTER
                    </Button>
                  </div>

                  {errors.notifications && <div className="text-danger">{errors.notifications}</div>}

                  <p className="mb-32">
                    By registering, you agree to DropNPark<br />
                    <Link to=''>Terms & Conditions</Link> and <Link to=''>Privacy Policy</Link>.
                  </p>
                  <p>Already have an account? <Link to='/signin'>Sign In</Link></p>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Registration;
