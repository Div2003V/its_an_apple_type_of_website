import React, { useRef } from 'react'
import { PresentationControls } from "@react-three/drei"; // Fixed typo: Presenttation -> Presentation
import MacbookModel16 from "../models/Macbook-16.jsx"; // Removed curly braces (likely default exports)
import MacbookModel14 from "../models/Macbook-14.jsx";

const ModelSwitcher = ({ scale, isMobile }) => {
    const smallMacbookRef = useRef();
    const largeMacbookRef = useRef();

    const showLargeMacbook = scale === 0.08 || scale === 0.05;

    return (
        <group>
            <PresentationControls
                global
                config={{ mass: 2, tension: 500 }}
                snap={{ mass: 4, tension: 1500 }}
                rotation={[0, 0.3, 0]}
                polar={[-Math.PI / 3, Math.PI / 3]}
                azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
            >
                <group
                    ref={largeMacbookRef}
                    visible={showLargeMacbook}
                >
                    <MacbookModel16 scale={isMobile ? 0.05 : 0.08} />
                </group>
            </PresentationControls>

            <PresentationControls
                global
                config={{ mass: 2, tension: 500 }}
                snap={{ mass: 4, tension: 1500 }}
                rotation={[0, 0.3, 0]}
                polar={[-Math.PI / 3, Math.PI / 3]}
                azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
            >
                <group
                    ref={smallMacbookRef}
                    visible={!showLargeMacbook}
                >
                    <MacbookModel14 scale={isMobile ? 0.03 : 0.06} />
                </group>
            </PresentationControls>
        </group>
    )
}

export default ModelSwitcher;