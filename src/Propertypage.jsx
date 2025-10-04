import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaBed, FaBath, FaFire } from "react-icons/fa";
import axios from "axios";
import { Link } from "react-router-dom";

function Propertypage() {
    const [formData, setFormData] = useState({
        propertyType: "",
        city: "",
        location: "",
        bedrooms: "",
        priceRange: "",
        areaRange: "",
        purpose: "", // Optional: Sale/Rent
    });

    const [results, setResults] = useState([]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Parse price range like "5000000-15000000"
    const parsePriceRange = (range) => {
        if (!range) return {};
        const [min, max] = range.split("-").map(Number);
        return { min, max };
    };

    // Parse area range like "5-10"
    const parseAreaRange = (range) => {
        if (!range) return {};
        const [minArea, maxArea] = range.split("-").map(Number);
        return { minArea, maxArea };
    };

    // Fetch properties based on selected filters
    const fetchProperties = async () => {
        const { city, location, propertyType, bedrooms, priceRange, areaRange, purpose } = formData;

        if (!city) {
            alert("Please select a city");
            return;
        }

        let url = `https://bostangroupinc.com/api/properties?city=${city}`;

        if (location) url += `&location=${location}`;
        if (propertyType) url += `&propertyType=${propertyType}`;
        if (bedrooms) url += `&bedrooms=${bedrooms}`;
        if (purpose) url += `&purpose=${purpose}`;

        const { min, max } = parsePriceRange(priceRange);
        if (min !== undefined) url += `&minPrice=${min}`;
        if (max !== undefined) url += `&maxPrice=${max}`;

        const { minArea, maxArea } = parseAreaRange(areaRange);
        if (minArea !== undefined) url += `&minArea=${minArea}`;
        if (maxArea !== undefined) url += `&maxArea=${maxArea}`;

        try {
            const response = await axios.get(url, { headers: { "Content-Type": "application/json" } });
            const apiData = Array.isArray(response.data) ? response.data : [];
            setResults(apiData);
            console.log("API Data:", apiData);
        } catch (err) {
            console.error("API Error:", err);
            setResults([]);
        }
    };

    return (
        <>
            {/* Search Form */}
            <section className="py-4">
                <Container>
                    <Row className="g-2 align-items-center justify-content-center">
                        {/* Property Type */}
                        <Col xs={12} sm={6} md={3}>
                            <Form.Select name="propertyType" value={formData.propertyType} onChange={handleChange}>
                                <option value="">Select Property Type</option>
                                <option>House</option>
                                <option>Plot</option>
                                <option>Commercial</option>
                            </Form.Select>
                        </Col>

                        {/* City */}
                        <Col xs={12} sm={6} md={3}>
                            <Form.Select name="city" value={formData.city} onChange={handleChange}>
                                <option value="">Select City</option>
                                <option>Islamabad</option>
                                <option>Lahore</option>
                                <option>Karachi</option>
                            </Form.Select>
                        </Col>

                        {/* Location */}
                        <Col xs={12} sm={6} md={3}>
                            <Form.Control
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Type Area Name..."
                            />
                        </Col>

                        {/* Bedrooms */}
                        <Col xs={12} sm={6} md={2}>
                            <Form.Select name="bedrooms" value={formData.bedrooms} onChange={handleChange}>
                                <option value="">Beds</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4+">4+</option>
                            </Form.Select>
                        </Col>

                        {/* Search Button */}
                        <Col xs={12} sm={6} md={1}>
                            <Button
                                type="button"
                                variant="success"
                                className="w-100 fw-bold"
                                style={{ background: "#33A137", border: "none" }}
                                onClick={fetchProperties}
                            >
                                Search
                            </Button>
                        </Col>
                    </Row>

                    {/* Results Section */}
                    {results.length > 0 && (
                        <Row className="mt-4">
                            {results.map((property, i) => (
                                <Col md={8} className="mx-auto" key={property.id || property._id || property.slug || i}>
                                    <Link to={`/Propertydetailpage/${property.id}`} className="text-decoration-none">
                                        <Card className="mb-3 shadow-sm">
                                            <Row className="g-0">
                                                {/* Image Section */}
                                                <Col md={5} className="position-relative">
                                                    <Card.Img
                                                        src={property.image || "images/about1.jpg"}
                                                        alt={property.title}
                                                        className="img-fluid"
                                                    />
                                                    <span
                                                        className="position-absolute top-0 start-0 bg-danger text-white px-2 py-1"
                                                        style={{ fontSize: "12px", borderRadius: "3px" }}
                                                    >
                                                        SUPER HOT
                                                    </span>
                                                    <span
                                                        className="position-absolute top-0 start-50 translate-middle-x bg-white text-danger px-2 py-1 d-flex align-items-center justify-content-center"
                                                        style={{ fontSize: "12px", borderRadius: "3px" }}
                                                    >
                                                        <FaFire />
                                                    </span>
                                                    <div
                                                        className="position-absolute bottom-0 start-0 bg-dark text-white px-2 py-1 d-flex gap-2"
                                                        style={{ fontSize: "12px", borderRadius: "0 3px 0 0" }}
                                                    >
                                                        <span>📷 {property.photosCount || 0}</span>
                                                        <span>🎥 {property.videosCount || 0}</span>
                                                        <span>✔ Verified</span>
                                                    </div>
                                                </Col>

                                                {/* Details Section */}
                                                <Col md={7}>
                                                    <Card.Body>
                                                        <h5 className="text-dark fw-bold">{property.price || "PKR 2.9 Crore"}</h5>
                                                        <p className="text-muted mb-1">{property.location || "N/A"}</p>
                                                        <div className="d-flex gap-3 mb-2">
                                                            <span><FaBed /> {property.bedrooms || "-"}</span>
                                                            <span><FaBath /> {property.bathrooms || "-"}</span>
                                                            <span>{property.area ? property.area + " Sq. Yd." : "-"}</span>
                                                        </div>
                                                        <Card.Text style={{ fontSize: "14px" }}>
                                                            {property.description?.slice(0, 100)}...{" "}
                                                            <span style={{ cursor: "pointer", color: "#0d6efd" }}>more</span>
                                                        </Card.Text>
                                                        <p className="text-muted" style={{ fontSize: "12px" }}>
                                                            Added: {property.addedTime || "N/A"}
                                                        </p>
                                                        <div className="d-flex gap-2">
                                                            <Button variant="success" size="sm" className="flex-fill">WhatsApp</Button>
                                                            <Button variant="success" size="sm" className="flex-fill">Call</Button>
                                                        </div>
                                                    </Card.Body>
                                                </Col>
                                            </Row>
                                        </Card>
                                    </Link>
                                </Col>
                            ))}
                        </Row>
                    )}
                </Container>
            </section>
        </>
    );
}

export default Propertypage;
