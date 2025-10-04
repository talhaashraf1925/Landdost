import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Dropdown, Accordion } from "react-bootstrap";

const PRIMARY = "#33A137";

const sampleJobs = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Frontend Developer ${i + 1}`,
    company: ["Landdost Tech", "Zameen Studios", "Freelance"][i % 3],
    location: ["Lahore", "Islamabad", "Karachi"][i % 3],
    salary: ["Rs 40,000", "Rs 80,000", "Rs 25,000"][i % 3],
    posted: `${i + 1} days ago`,
    description:
        "We are looking for a motivated frontend developer with React experience to join our team.",
   image: `/images/jobs${(i % 3) + 1}.jpg`

}));


export default function JobsPage() {
    const [query, setQuery] = useState("");
    const [city, setCity] = useState("");
    const [sort, setSort] = useState("Newly listed");

    const filteredJobs = sampleJobs.filter(
        (job) =>
            (query === "" ||
                job.title.toLowerCase().includes(query.toLowerCase()) ||
                job.company.toLowerCase().includes(query.toLowerCase())) &&
            (city === "" || job.location === city)
    );

    // Categories Data'
    const [show, setShow] = useState(false);
    const categories = [
        {
            title: "Property for Sale",
            items: [
                // Residential Section
                {
                    section: "Residential", subItems: [
                        "Houses",
                        "Ground Portion",
                        "Upper Portion",
                        "Basement Portion",
                        "Villas",
                        "Apartment & Flats",
                        "Farmhouse",
                        "Guesthouse",
                        "Hotels",
                        "Roommates",
                        "Host Residence",
                        "Hostel Rooms",
                    ]
                },
                // Commercial Section
                {
                    section: "Commercial", subItems: [
                        "Office",
                        "Shop",
                        "Warehouse",
                        "Factory",
                        "Building",
                        "Marriage Hall",
                        "School Building",
                        "Hostel Building",
                        "Hotel Building",
                        "Guest House",
                        "Hospital Building",
                        "Business",
                    ]
                },
                // Plots & Lands Section
                {
                    section: "Plots & Lands", subItems: [
                        "Residential Plots",
                        "Commercial Plots",
                        "Agricultural Land",
                        "Commercial Land",
                        "Plot File",
                        "Plot Form",
                    ]
                },
            ],
        },
        {
            title: "Property for Rent",
            items: [
                // Residential Section
                {
                    section: "Residential", subItems: [
                        "Houses",
                        "Ground Portion",
                        "Upper Portion",
                        "Basement Portion",
                        "Villas",
                        "Apartment & Flats",
                        "Farmhouse",
                        "Guesthouse",
                        "Hotels",
                        "Roommates",
                        "Host Residence",
                        "Hostel Rooms",
                    ]
                },
                // Commercial Section
                {
                    section: "Commercial", subItems: [
                        "Office",
                        "Shop",
                        "Warehouse",
                        "Factory",
                        "Building",
                        "Marriage Hall",
                        "School Building",
                        "Hostel Building",
                        "Hotel Building",
                        "Guest House",
                        "Hospital Building",
                        "Business",
                    ]
                },
                // Plots & Lands Section
                {
                    section: "Plots & Lands", subItems: [
                        "Residential Plots",
                        "Commercial Plots",
                        "Agricultural Land",
                        "Commercial Land",
                        "Plot File",
                        "Plot Form",
                    ]
                },
            ],
        },
        {
            title: "Projects",
            items: [
                // Projects Section
                {
                    subItems: [
                        "Residential",
                        "Home ",
                        "Villas ",
                        "Basement Portion",
                        "Apartment & Flats",
                        "Farmhouse ",
                        "Apartment ",
                        "Plots ",
                        "Penthouse ",
                        "Agricultural Land",
                    ]
                },
                // Commercial Section
                {
                    section: "Commercial", subItems: [
                        "Office",
                        "Shop",
                        "Floors ",
                        "Building",
                        "Plots ",
                        "Industrial Land",
                        "Commercial Plots",
                    ]
                },
            ],
        },
        {
            title: "Business For Sale",
            items: [
                "Running Businesses",
                "Shops for Sale",
                "Restaurants for Sale",
                "Franchise Opportunities",
                "Industrial Units",
            ],
        },
        {
            title: "Construction Services",
            items: [
                // Building Material Section
                {
                    section: "Building Materials Manufacturers", subItems: [
                        "Cement companies",
                        "Brick and block manufacturers",
                        "Concrete manufacturers",
                        "Steel and rebar producers",
                        "Glass manufacturers",
                        "Gypsum board / drywall manufacturers",
                        "Roofing material producers",
                    ]
                },
                // Construction Material Section
                {
                    section: "Construction Material Suppliers / Distributors", subItems: [
                        "Construction supply companies (wholesale & retail)",
                        "Hardware and building supply stores (e.g., Home Depot, Bunnings)",
                        "Electrical and plumbing supplies distributors",
                        "Timber and lumber yards",
                        "Stone and tile distributors",

                    ]
                },
                // Specialized Material Section
                {
                    section: "Specialized Material Companies", subItems: [
                        "Timber and wood products",
                        "Insulation materials (e.g., fiberglass, foam)",
                        "Flooring (vinyl, hardwood, laminate, carpet)",
                        "Paint and coatings",
                        "Glass and glazing systems",
                        "Adhesives, sealants, and waterproofing materials",
                    ]
                },
                // Construction Chemicals & Additives Section
                {
                    section: "Construction Chemicals & Additives", subItems: [
                        "Concrete admixtures",
                        "Waterproofing chemicals",
                        "Sealants and bonding agents",
                        "Epoxy and grouting materials",
                        "Fireproofing products",
                    ]
                },
                // Prefabricated Materials & Systems Section
                {
                    section: "Prefabricated Materials & Systems", subItems: [
                        "Precast concrete systems",
                        "Modular building systems",
                        "Steel frames and trusses",
                        "Panelized wall systems",
                    ]
                },
                // Importers & Traders Section
                {
                    section: "Importers & Traders", subItems: [
                        "Bulk material importers",
                        "Multi-brand construction product traders",
                        "Export/import firms for specialized items (e.g., marble, tiles)",
                    ]
                },
                // Retail Chains / Outlets Section
                {
                    section: "Retail Chains / Outlets", subItems: [
                        "Large-scale retailers (e.g., Ace Hardware, Wickes)",
                        "Franchise hardware stores",
                        "Local building supply depots",
                    ]
                },
            ],
        },
        {
            title: "Jobs Opportunities",
            items: [
                "Receptionist",
                "Executive Assistant",
                "Office Manager",
                "Data Entry Clerk",
                "Property Manager",
                "Assistant Property Manager",
                "Lease Administrator",
                "Tenancy Coordinator",
                "Facilities Coordinator",
                "Leasing Consultant",
                "Sales Administrator",
                "Client Relationship Manager",
                "Transaction Coordinator",
                "Accountant / Property Accountant",
                "Accounts Payable/Receivable Clerk",
                "Financial Analyst",
                "Payroll Specialist",
                "Billing Coordinator",
                "Marketing Coordinator",
                "Digital Marketing Specialist",
                "Social Media Manager",
                "Content Writer",
                "Graphic Designer",
                "Project Manager (Property Development)",
                "Development Coordinator",
                "Planning Analyst",
                "Construction Administrator",
                "IT Support Specialist",
                "Systems Administrator",
                "Property Management Software Specialist",
                "Data Analyst",
                "Legal Assistant",
                "Contract Administrator",
                "Compliance Officer",
                "Risk Analyst",
                "HR Coordinator",
                "Talent Acquisition Specialist",
                "Payroll & Benefits Officer",
                "Training & Development Manager",
                "Asset Manager",
                "Investment Analyst",
                "Portfolio Analyst",
                "Research Associate",
            ],
        },
    ];



    return (
        <Container fluid className="bg-light min-vh-100">
            {/* Top Search Bar */}
            <div className="bg-white border-bottom py-3">
                <Container>
                    <Row className="align-items-center">
                        <Col md={3}>
                            <Form.Select>
                                <option>Pakistan</option>
                                <option>Lahore</option>
                                <option>Islamabad</option>
                                <option>Karachi</option>
                            </Form.Select>
                        </Col>
                        <Col md={7}>
                            <Form.Control
                                type="text"
                                placeholder="Find jobs, titles or companies..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </Col>
                        <Col md={2}>
                            <Button
                                className="w-100"
                                style={{ backgroundColor: PRIMARY, border: "none" }}
                            >
                                Search
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Categories Section */}
            <Container className="py-3">
                <div className="mega-menu-wrapper">
                    <button className="mega-menu-toggle mb-3 fs-4 fw-bold" onClick={() => setShow(!show)}>
                        Explore Categories {show ? "▲" : "▼"}
                    </button>

                    {show && (
                        <div className="mega-menu">
                            {categories.map((cat, index) => (
                                <div key={index} className="mega-menu-column">
                                    <h6>{cat.title}</h6>
                                    <ul>
                                        {cat.items.map((item, idx) => (
                                            typeof item === "string" ? (
                                                <li key={idx}>{item}</li>
                                            ) : (
                                                <li key={idx}>
                                                    <strong>{item.section}</strong>
                                                    <ul style={{ paddingLeft: "15px", marginTop: "5px" }}>
                                                        {item.subItems.map((sub, subIdx) => (
                                                            <li key={subIdx}>{sub}</li>
                                                        ))}
                                                    </ul>
                                                </li>
                                            )
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </Container>

            {/* Main Content */}
            <Container>
                <Row>
                    {/* Sidebar Filters */}
                    <Col md={3}>
                        <div className="mt-5">
                            {/* Categories Filter */}
                            <Card className="mb-3">
                                <Card.Body>
                                    <Card.Title className="h6">Categories</Card.Title>
                                    <Accordion flush>
                                        {categories.map((cat, idx) => (
                                            <Accordion.Item eventKey={idx.toString()} key={idx}>
                                                {/* Safely render title */}
                                                <Accordion.Header>
                                                    {typeof cat.title === "string" ? cat.title : cat.title?.section || "Untitled"}
                                                </Accordion.Header>

                                                <Accordion.Body className="p-0">
                                                    <ul className="list-unstyled ps-3 small mb-0">
                                                        {Array.isArray(cat.items) &&
                                                            cat.items.slice(0, 5).map((item, i) => (
                                                                <li key={i}>
                                                                    <a href="#" className="text-decoration-none text-dark">
                                                                        {typeof item === "string" ? item : item?.name || "Item"} (
                                                                        {Math.floor(Math.random() * 5000)})
                                                                    </a>
                                                                </li>
                                                            ))}

                                                        {Array.isArray(cat.items) && cat.items.length > 5 && (
                                                            <li>
                                                                <Button variant="link" className="p-0 small text-primary">
                                                                    View more
                                                                </Button>
                                                            </li>
                                                        )}
                                                    </ul>
                                                </Accordion.Body>
                                            </Accordion.Item>
                                        ))}
                                    </Accordion>
                                </Card.Body>
                            </Card>

                            {/* Location Filter */}
                            <Card className="mb-3">
                                <Card.Body>
                                    <Card.Title className="h6">Location</Card.Title>
                                    <Form.Select value={city} onChange={(e) => setCity(e.target.value)}>
                                        <option value="">Pakistan</option>
                                        <option>Lahore</option>
                                        <option>Islamabad</option>
                                        <option>Karachi</option>
                                    </Form.Select>

                                    <ul className="mt-3 list-unstyled small text-muted ps-2">
                                        <li>Punjab (507,390)</li>
                                        <li>Sindh (212,286)</li>
                                        <li>Islamabad (112,480)</li>
                                        <li>KPK (74,203)</li>
                                        <li>Balochistan (44,536)</li>
                                    </ul>
                                </Card.Body>
                            </Card>
                        </div>
                    </Col>


                    {/* Jobs List */}
                    <Col md={9}>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <div>
                                <strong>{filteredJobs.length}</strong> jobs found
                            </div>
                            <Dropdown onSelect={(e) => setSort(e)}>
                                <Dropdown.Toggle
                                    variant="light"
                                    className="border"
                                    id="sort-dropdown"
                                >
                                    Sort by: {sort}
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item eventKey="Newly listed">
                                        Newly listed
                                    </Dropdown.Item>
                                    <Dropdown.Item eventKey="Highest salary">
                                        Highest salary
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>

                        {filteredJobs.map((job) => (
                            <Card
                                key={job.id}
                                className="mb-3 shadow-sm border-0"
                                style={{ borderRadius: "8px" }}
                            >
                                <Card.Body>
                                    <Row>
                                        {/* Image Column */}
                                        <Col md={3} className="d-flex align-items-center">
                                            {job.image ? (
                                                <img
                                                    src={job.image}
                                                    alt={job.company}
                                                    style={{
                                                        width: "100%",
                                                        height: "150px",
                                                        objectFit: "cover",
                                                        borderRadius: "8px",
                                                    }}
                                                />
                                            ) : (
                                                <div
                                                    className="bg-light d-flex align-items-center justify-content-center"
                                                    style={{ width: "100%", height: "150px", borderRadius: "8px" }}
                                                >
                                                    <span className="text-muted">No Image</span>
                                                </div>
                                            )}
                                        </Col>

                                        {/* Job Details Column */}
                                        <Col md={9}>
                                            <div className="d-flex justify-content-between">
                                                <h5 style={{ color: PRIMARY }}>{job.salary}</h5>
                                                <small className="text-muted">{job.posted}</small>
                                            </div>
                                            <h6 className="fw-bold mt-1">{job.title}</h6>
                                            <p className="text-muted small mb-1">
                                                {job.company} • {job.location}
                                            </p>
                                            <p className="text-muted small">{job.description}</p>
                                            <div className="d-flex gap-2 mt-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline-dark"
                                                    className="rounded-pill"
                                                >
                                                    Call
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    style={{ backgroundColor: PRIMARY, border: "none" }}
                                                    className="rounded-pill"
                                                >
                                                    Chat
                                                </Button>
                                            </div>
                                        </Col>
                                    </Row>

                                </Card.Body>
                            </Card>
                        ))}
                    </Col>
                </Row>
            </Container>
        </Container>
    );
}
