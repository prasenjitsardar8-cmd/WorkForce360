import {
  Card,
  CardContent,
  Typography,
} from '@mui/material';

import {
  useEffect,
  useState,
} from 'react';

import api from '../services/api';
import MainLayout from '../layouts/MainLayout';

export default function Dashboard() {

  const [data, setData] =
    useState<any>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {

    try {

      const response =
        await api.get(
          '/attendance/dashboard',
        );

      setData(
        response.data,
      );

    } catch (error) {

      console.error(
        'Dashboard Error:',
        error,
      );
    }
  };

  if (!data) {

    return (
      <MainLayout>
        <Typography sx={{ p: 3 }}>
          Loading Dashboard...
        </Typography>
      </MainLayout>
    );
  }

  return (
    <MainLayout>

      <div
        style={{
          padding: '20px',
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
        >
          Attendance Dashboard
        </Typography>

        <div
          style={{
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >

          <Card sx={{ width: 250 }}>
            <CardContent>
              <Typography>
                Total Employees
              </Typography>

              <Typography variant="h4">
                {data.totalEmployees}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ width: 250 }}>
            <CardContent>
              <Typography>
                WFO
              </Typography>

              <Typography variant="h4">
                {data.wfo}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ width: 250 }}>
            <CardContent>
              <Typography>
                WFH
              </Typography>

              <Typography variant="h4">
                {data.wfh}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ width: 250 }}>
            <CardContent>
              <Typography>
                Leave
              </Typography>

              <Typography variant="h4">
                {data.leave}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ width: 250 }}>
            <CardContent>
              <Typography>
                Pending Leaves
              </Typography>

              <Typography variant="h4">
                {data.pendingLeaves}
              </Typography>
            </CardContent>
          </Card>

        </div>

      </div>

    </MainLayout>
  );
}