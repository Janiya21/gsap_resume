"use client";
import React from 'react';

import Copy from '../gsap/Copy';
import { ReacrLenis } from "lenis/react";

const NewHome = () => {
    return (
        <div>
            <nav>
                <div className="col">
                    <div className="sub-col">
                        <span className='text-xl'>GreyLoom</span>
                    </div>
                    <div className="sub-col">
                        <span className='text-xl'>Home</span>
                        <span className='text-xl'>Project</span>
                        <span className='text-xl'>About</span>
                        <span className='text-xl'>Lab</span>
                    </div>
                </div>
                <div className="col">
                    <span className='text-xl'>Let's talk</span>
                </div>
            </nav>
            <section className='hero'>
                <div className="hero-img">
                    <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/754c5436-8761-437a-b826-c36e8cc6edd6/d4xmmg4-883c5c3d-2e64-445f-8dc4-a7c4eef8f41c.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzc1NGM1NDM2LTg3NjEtNDM3YS1iODI2LWMzNmU4Y2M2ZWRkNlwvZDR4bW1nNC04ODNjNWMzZC0yZTY0LTQ0NWYtOGRjNC1hN2M0ZWVmOGY0MWMucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.-CeLiQyL44pQWZJOfGmwAT3eMk7QU-HgvTSeKI5JXP8" className='w-full' alt="hero" />
                </div>

                <div className="header my-4">
                    <Copy>
                        <h1 className='font-bold text-8xl'>We craft indentities and experiences that are uniquely yours.</h1>
                    </Copy>
                </div>
            </section>

            <section className="about">
                <span className='my-2 text-xl'>Design a Stretagy for the Vision Driven </span>

                <div className="header my-4">
                    <Copy>
                        <h1 className='font-bold text-5xl'>We craft indentities and experiences that are uniquely yours.
                            We craft indentities and experiences that are uniquely yours.
                            We craft indentities and experiences that are uniquely yours.
                        </h1>
                    </Copy>
                </div>
            </section>
            <section className="about-img">
                <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/754c5436-8761-437a-b826-c36e8cc6edd6/d4xmmg4-883c5c3d-2e64-445f-8dc4-a7c4eef8f41c.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzc1NGM1NDM2LTg3NjEtNDM3YS1iODI2LWMzNmU4Y2M2ZWRkNlwvZDR4bW1nNC04ODNjNWMzZC0yZTY0LTQ0NWYtOGRjNC1hN2M0ZWVmOGY0MWMucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.-CeLiQyL44pQWZJOfGmwAT3eMk7QU-HgvTSeKI5JXP8" alt="gsap logo" className="w-full" />
            </section>
            <section className="story">
                <div className="col">
                    <Copy>
                        <h1 className='text-7xl font-bold my-2'>The Story Behind < br /> Our Stillness</h1>
                    </Copy>
                </div>
                <Copy >
                    <div className="col">
                        <p className='text-xl font-bold mb-4 mt-5'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. .</p>
                        <p className='text-xl font-bold mb-4'>it was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                        <p className='text-xl font-bold mb-4'>it was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                    </div>
                </Copy>
            </section>
            <section className="philosophy my-4">
                <span className='text-xl font-bold'>The Thought Beneath</span>
                <Copy >
                    <div className="header my-4 text-xl font-bold">
                        <h1 className='text-5xl'>it was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                        </h1>
                    </div>
                </Copy>
            </section>
            <footer>
                <div className="col">
                    <div className="sub-col">
                        <span className='text-2xl'>Terms and Conditions</span>
                    </div>
                    <div className="sub-col my-6">
                        <h1 className='font-bold text-4xl my-4'>Twitter</h1>
                        <h1 className='font-bold text-4xl my-4'>LinkedIn</h1>
                        <h1 className='font-bold text-4xl my-4'>Facebook</h1>
                        <h1 className='font-bold text-4xl my-4'>Instagram</h1>
                        <h1 className='font-bold text-4xl my-4'>Email</h1>
                    </div>
                    <div className="sub-col">
                        <span className='text-2xl'>Copyright @2025</span>
                    </div>
                </div>

            </footer>
        </div>
    )
}

export default NewHome
