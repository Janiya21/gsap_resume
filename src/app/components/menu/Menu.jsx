"use client";

import React, { useState, useRef, useEffect } from 'react'
import "./menu.css";
import Link from 'next/link';
import path from 'path';


const menuLinks = [
    { path: "/home", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
]

const Menu = () => {

    const container = useRef(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    return (
        <div className='menu-container' ref={container}>
            <div className='menu-bar'>
                <div className="menu-logo">
                    <Link href="/">CodeGrid</Link>
                </div>
                <div className="menu-open" onClick={toggleMenu}>
                    <p>Menu</p>
                </div>
            </div>
            <div className="menu-overlay">
                <div className="menu-overlay-bar">
                    <div className="menu-logo">
                        <Link href={"/"}>CodeGrid</Link>
                    </div>
                    <div className="menu-close" onClick={toggleMenu}>
                        <p>close</p>
                    </div>
                </div>
                <div className="menu-close-icon">
                    <p>&#x2715;</p>
                </div>
                <div className="menu-copy">
                    <div className="menu-links">
                        {menuLinks.map((link, index) => (
                            <div className="menu-link-item" key={index}>
                                <div className="menu-link-item-holder">
                                    <Link href={link.path} className='menu-link' onClick={toggleMenu}>
                                        {link.label}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="menu-info">
                        <div className="menu-info-col">
                            <a href="#">X</a>
                            <a href="#">Instagram</a>
                            <a href="#">LinkedIn</a>
                            <a href="#">Youtube</a>
                            <a href="#">Email</a>
                        </div>
                        <div className="menu-info-col">
                            <p>Copyright @2025</p>
                            <p>All rights reserved</p>
                        </div>
                    </div>
                </div>
                <div className="menu-preview">
                    <p>Preview</p>
                </div>
            </div>
        </div>
    )
}

export default Menu
