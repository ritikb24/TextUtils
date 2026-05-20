import React from 'react';
// import { Link } from 'react-router-dom';

export default function Footer() {
    // Since the background is always black, we lock the text colors to light values
    const headingColor = 'white';
    const textColor = '#f8f9fa'; // Off-white for softer paragraph text
    const backgroundColor = 'black'; // Or '#000000'

    return (
        <footer className="py-5  mt-auto border-top" style={{ backgroundColor: backgroundColor, color: textColor }}>
            <div className="container">
                <div className="row">
                    
                    {/* Brand & Description Column */}
                    <div className="col-12 col-md-4 mb-4 mb-md-0">
                        <h5 className="fw-bold mb-3" style={{ color: headingColor }}>TextUtils</h5>
                        <p style={{ color: textColor }}>
                            A simple, fast, and efficient text analyzer tool. Format, convert, and count your words quickly and easily.
                        </p>
                    </div>

                    {/* Quick Links Column */}
                    <div className="col-6 col-md-4 mb-4 mb-md-0 d-flex flex-column align-items-md-center">
                        <div>
                            <h5 className="fw-bold mb-3" style={{ color: headingColor }}>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <a href="/" className="text-decoration-none" style={{ color: textColor }}>Home</a>
                                </li>
                                <li className="mb-2">
                                    <a href="/about" className="text-decoration-none" style={{ color: textColor }}>About</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Info Column */}
                    <div className="col-6 col-md-4">
                        <h5 className="fw-bold mb-3" style={{ color: headingColor }}>Contact</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2" style={{ color: textColor }}>
                                Support: help@textutils.com
                            </li>
                            <li style={{ color: textColor }}>
                                Built with React & Bootstrap
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright Section */}
                <div className="row mt-4 pt-4 border-top" style={{ borderColor: '#333' }}>
                    <div className="col text-center">
                        <p className="mb-0" style={{ color: textColor }}>
                            © {new Date().getFullYear()} TextUtils. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}