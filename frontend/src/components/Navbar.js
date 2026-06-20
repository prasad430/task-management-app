import * as React from 'react';
// Bootstrap Navbar — satisfies the "use Bootstrap navbars" requirement,
// restyled into the Momentum gradient app bar.
import { Navbar, Container } from 'react-bootstrap';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

export default function AppNavbar({ onAdd }) {
  return (
    <Navbar expand="lg" className="app-header" variant="dark">
      <Container>
        <Navbar.Brand className="p-0">
          <span className="brand-lockup">
            <span className="brand-mark">
              <CheckRoundedIcon fontSize="small" />
            </span>
            <span className="d-flex flex-column">
              <span className="brand-name">Momentum</span>
              <span className="brand-tag">Task Manager</span>
            </span>
          </span>
        </Navbar.Brand>

        <button type="button" className="btn btn-newtask" onClick={onAdd}>
          <AddRoundedIcon fontSize="small" />
          <span>New task</span>
        </button>
      </Container>
    </Navbar>
  );
}
