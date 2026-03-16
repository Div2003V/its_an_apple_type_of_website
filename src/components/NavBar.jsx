import React from 'react'

// const NavBar = () => {
//     return (
//         <div>NavBar</div>
//     )
// }

import { navLinks } from "../constants"

const App = () => {
    return (
        // <main>NavBar</main>
        // <h1>Hello, it's wonderful!</h1>
        // <div>App</div>
        <header>
            <nav>
                <img src="/logo.svg" alt="Apple's Logo"/>
                <ul>
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a herf = {link.label}>{link.label}</a>
                        </li>
                    ))}
                </ul>

                <div className="flex-center gap-3">
                    <button>
                        <img src="/search.svg" alt ="Search"/>
                    </button>
                    <button>
                        <img src="/cart.svg" alt ="Cart"/>
                    </button>
                </div>
            </nav>
        </header>
    )
}
export default App
// export default NavBar
