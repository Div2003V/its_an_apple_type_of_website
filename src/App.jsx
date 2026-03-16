import NavBar from './components/NavBar';
import Hero from './components/Hero';
import ProductViewer from './components/ProductViewer';
import Showcase from './components/Showcase';

const App = () => {
    return (
        <main className="bg-black">
            <NavBar />
            <Hero />
            <ProductViewer />
            <Showcase />
        </main>
    )
}

export default App;