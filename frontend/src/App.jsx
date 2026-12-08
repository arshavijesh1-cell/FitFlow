
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import MemberDashboard from './pages/MemberDashboard';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/member-dashboard" element={<MemberDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
