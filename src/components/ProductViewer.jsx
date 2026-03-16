import React, { Suspense } from 'react'; // FIXED: Added Suspense
import clsx from 'clsx';
import useMacbookStore from "../store/index.js";
import { useMediaQuery } from 'react-responsive';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Html, Loader } from "@react-three/drei"; // FIXED: Added Html
import MacbookModel14 from "./Models/Macbook-14.jsx";
import ModelSwitcher from "./three/ModelSwitcher";



const ProductViewer = () => {
    const { color, scale, setColor, setScale } = useMacbookStore();

    const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

    return (
        <section id="product-viewer" className="common-padding bg-black min-h-screen">
            <div className="screen-max-width">
                <h2 className="section-heading text-white">Take a closer look.</h2>

                <div className="flex flex-col items-center mt-5">
                    <div className="w-full h-[60vh] md:h-[75vh] flex-center relative bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl">

                        <Canvas shadows camera={{ position: [0, 0, 20], fov: 50 }}>
                            <ambientLight intensity={2} />
                            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />

                            <Suspense fallback={<Html center className="text-white">Loading 3D Model...</Html>}>
                                <Stage environment="city" intensity={0.5} contactShadow={false}>
                                    <MacbookModel14
                                        scale={scale ? scale * 20 : 1.2}
                                        position={[0, 0, 0]}
                                    />
                                </Stage>
                            </Suspense>

                            <ModelSwitcher scale={isMobile ? scale - 0.03 : scale} isMobile={ isMobile }/>

                            <OrbitControls enableZoom={false} makeDefault />
                        </Canvas>
                    </div>

                    <div className="flex flex-col items-center mt-10">
                        <p className="text-sm font-light mb-5 text-gray-400">
                            MacBook Pro in {color === '#adb5db' ? 'Silver' : 'Space Black'}
                        </p>

                        <div className="flex-center p-4 bg-zinc-800 rounded-full gap-4">
                            <div
                                onClick={() => setColor('#adb5db')}
                                className={clsx(
                                    'w-6 h-6 rounded-full cursor-pointer transition-all border-2',
                                    color === '#adb5db' ? 'border-white scale-125' : 'border-transparent'
                                )}
                                style={{ backgroundColor: '#adb5db' }}
                            />
                            <div
                                onClick={() => setColor('#2e2c2e')}
                                className={clsx(
                                    'w-6 h-6 rounded-full cursor-pointer transition-all border-2',
                                    color === '#2e2c2e' ? 'border-white scale-125' : 'border-transparent'
                                )}
                                style={{ backgroundColor: '#2e2c2e' }}
                            />
                        </div>

                        <div className="flex gap-4 mt-8 bg-zinc-800 p-2 rounded-xl">
                            <button
                                onClick={() => setScale(0.06)}
                                className={clsx("px-4 py-2 rounded-lg text-sm transition-all", scale === 0.06 ? "bg-white text-black font-bold" : "text-white")}
                            >
                                14-inch
                            </button>
                            <button
                                onClick={() => setScale(0.08)}
                                className={clsx("px-4 py-2 rounded-lg text-sm transition-all", scale === 0.08 ? "bg-white text-black font-bold" : "text-white")}
                            >
                                16-inch
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <Loader />
        </section>
    );
};

export default ProductViewer;