import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import './App.css';
import {Navigate, Route, Routes} from "react-router-dom";
import Dashboard from "./modules/dashboard/pages/Dashboard";
import Inventory from "./modules/inventory/pages/Inventory";

function App() {
    return (
        <div className="app">
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace/>}
                />
                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />
                <Route
                    path="/inventory/:id"
                    element={<Inventory />}
                />
            </Routes>
        </div>
    )
}

export default App
