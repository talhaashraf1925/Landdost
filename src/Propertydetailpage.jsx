import React from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

const PropertydetailPage = () => {
  return (
    <section className="py-4">
      <Container>
        <Row>
          {/* Left Side: Image & Property Info */}
          <Col md={8}>
            {/* Main Image */}
            <div className="border rounded">
              <img
                src="images/about1.jpg"
                alt="Property"
                className="img-fluid rounded w-100"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            {/* Image Controls */}
            <div className="d-flex justify-content-between mt-2">
              <small>
                <i className="bi bi-camera"></i> 11
              </small>
              <small>
                <i className="bi bi-map"></i> Map
              </small>
              <small className="badge bg-light text-dark border">Verified</small>
            </div>

            {/* Property Details */}
            <div className="mt-3 d-flex gap-4">
              <div>
                <strong>3</strong> Beds
              </div>
              <div>
                <strong>3</strong> Baths
              </div>
              <div>
                <strong>200</strong> Sq. Yd.
              </div>
            </div>
          </Col>

          {/* Right Side: Price & Contact Form */}
          <Col md={4}>
            <div className="p-3 border rounded shadow-sm">
              <h4 className="fw-bold">PKR 2.9 Crore</h4>

              <div className="d-flex gap-2 my-3">
                <Button
                  variant="success"
                  className="flex-fill d-flex align-items-center justify-content-center"
                >
                  <FaWhatsapp className="me-2" /> WhatsApp
                </Button>
                <Button
                  variant="success"
                  className="flex-fill d-flex align-items-center justify-content-center"
                >
                  <FaPhoneAlt className="me-2" /> Call
                </Button>
              </div>

              {/* Contact Form */}
              <Form>
                <Form.Group className="mb-2">
                  <Form.Label className="small fw-bold">Name*</Form.Label>
                  <Form.Control type="text" placeholder="Your Name" />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label className="small fw-bold">Email*</Form.Label>
                  <Form.Control type="email" placeholder="Your Email" />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label className="small fw-bold">Phone*</Form.Label>
                  <Form.Control type="text" placeholder="+92" />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label className="small fw-bold">Message*</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    defaultValue="I would like to inquire about your property..."
                  />
                </Form.Group>

                <div className="mb-2">
                  <Form.Check
                    inline
                    label="Buyer/Tenant"
                    name="role"
                    type="radio"
                  />
                  <Form.Check inline label="Agent" name="role" type="radio" />
                  <Form.Check inline label="Other" name="role" type="radio" />
                </div>

                <Form.Check
                  type="checkbox"
                  label="Keep me informed about similar properties."
                  className="mb-3"
                  defaultChecked
                />

                <Button
                  type="submit"
                  variant="success"
                  className="w-100 fw-semibold"
                >
                  SEND EMAIL
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default PropertydetailPage;
