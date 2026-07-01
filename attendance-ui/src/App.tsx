import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Team from './pages/Team';
import Compliance from './pages/Compliance';
import Leaves from './pages/Leaves';
import Employees from './pages/Employees';

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
            element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/team"
          element={<Team />}
        />

        <Route
          path="/compliance"
          element={<Compliance />}
        />

        <Route
          path="/leaves"
          element={<Leaves />}
        />

        <Route
    path="/employees"
    element={<Employees />}
/>

      </Routes>

    </BrowserRouter>

  );
}