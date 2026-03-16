import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Hero = () => {
    const videoRef = useRef();

    useGSAP(() => {
        gsap.to('#hero-title', { opacity: 1, delay: 1.5 });
        // This makes the 'Buy' section slide up and fade in
        gsap.to('#cta', { opacity: 1, y: -50, delay: 2 });
    }, []);

    useEffect(() => {
        if (videoRef.current) videoRef.current.playbackRate = 2.0;
    }, []);

    return (
        <section id="hero" className="w-full h-screen bg-black relative flex flex-col items-center justify-between py-20">

            <div className="flex flex-col items-center justify-center w-full">
                <p id="hero-title" className="hero-title opacity-0">MacBook Pro</p>

                <div className="md:w-10/12 w-9/12">
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        className="pointer-events-none"
                    >
                        <source src="/videos/hero.mp4" type="video/mp4" />
                    </video>
                </div>
            </div>

            <div id="cta" className="flex flex-col items-center opacity-0 translate-y-20">
                <a href="#highlights" className="btn mb-4">Buy</a>
                <p className="font-normal text-xl text-gray-100">
                    From ₹1,89,900 or ₹29,990/mo for 12 months
                </p>
            </div>

        </section>
    );
};

export default Hero;