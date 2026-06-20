import * as React from 'react';
// Bootstrap Navbar — satisfies the "use Bootstrap navbars" requirement.
import { Navbar, Container, Button } from 'react-bootstrap';
import AddTaskIcon from '@mui/icons-material/AddTask';
import ChecklistRtlIcon from '@mui/icons-material/ChecklistRtl';

export default function AppNavbar({ onAdd }) {
  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand className="d-flex align-items-center gap-2">
          <ChecklistRtlIcon />
          <span>Task Manager</span>
        </Navbar.Brand>
        <Button
          variant="light"
          className="d-flex align-items-center gap-2"
          onClick={onAdd}
        >
          <AddTaskIcon fontSize="small" />
          <span className="d-none d-sm-inline">Add Task</span>
        </Button>
      </Container>
    </Navbar>
  );
}
