import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Nature from './pages/Nature'
import Technology from './pages/Technology'
import Space from './pages/Space'

export default function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Nature />} />

                <Route path="/technology" element={<Technology />} />

                <Route path="/space" element={<Space />} />

            </Routes>

        </BrowserRouter>

    )
}