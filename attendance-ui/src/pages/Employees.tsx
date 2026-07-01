import {
  Button,
} from '@mui/material';

import {
  Add,
} from '@mui/icons-material';

import MainLayout
from '../layouts/MainLayout';

import PageHeader
from '../components/layout/PageHeader';

export default function Employees() {

  return (

    <MainLayout>

      <PageHeader

        title="Employee Directory"

        subtitle="Manage employees across the organization"

        action={

          <Button
            variant="contained"
            startIcon={<Add />}
          >

            Add Employee

          </Button>

        }

      />

    </MainLayout>

  );

}