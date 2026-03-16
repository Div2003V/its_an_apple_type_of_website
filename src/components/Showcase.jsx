import React from 'react';
import { useMediaQuery } from "react-responsive";
import gsap from "gsap"; // 1. Added missing imports
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Showcase = () => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)' });

    useGSAP(() => {
        if (!isTablet) {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '#showcase',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                    pin: true,
                }
            });

            timeline
                .to('.mask img', {
                    scale: 1.1,
                    duration: 2
                })
                .to('.content', {
                    opacity: 1,
                    y: 0,
                    ease: 'power1.in'
                });
        }
    }, [isTablet]);

    return (
        <section id="showcase" className="relative w-full h-full bg-black overflow-hidden">
            <div className="media relative w-full h-screen overflow-hidden">
                <video
                    src="/videos/game.mp4"
                    loop
                    muted
                    autoPlay
                    playsInline
                    className="object-cover w-full h-full"
                />

                <div className="mask absolute inset-0 flex-center pointer-events-none">
                    <img src="/mask-logo.svg" alt="mask" className="w-full h-full object-contain" />
                </div>
            </div>

            <div className="content opacity-0 translate-y-20 px-10 py-20">
                <div className="wrapper screen-max-width">
                    <div className="lg:max-w-md">
                        <h2 className="section-heading">Rocket Chip.</h2>
                        <div className="space-y-5 mt-7 pe-10">
                            <p className="feature-text">
                                Introducing {" "}
                                <span className="text-white">
                                    M4, the next generation of Apple Silicon
                                </span>
                                . M4 powers the most demanding workflows with ease.
                            </p>
                            <p className="text-primary cursor-pointer hover:underline transition-all">
                                Learn more about Apple Intelligence {'>'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Showcase;