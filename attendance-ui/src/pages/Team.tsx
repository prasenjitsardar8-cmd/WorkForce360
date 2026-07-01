import {
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from '@mui/material';

import {
  useEffect,
  useState,
} from 'react';

import api from '../services/api';
import MainLayout from '../layouts/MainLayout';

export default function Team() {

  const [team, setTeam] =
    useState<any[]>([]);

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = async () => {

    try {

      const response =
        await api.get(
          '/attendance/team',
        );

      setTeam(
        response.data,
      );

    } catch (error) {

      console.error(
        'Team Error:',
        error,
      );
    }
  };

  return (
    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Team Attendance
      </Typography>

      <Paper>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>
                Employee Code
              </TableCell>

              <TableCell>
                Employee Name
              </TableCell>

              <TableCell>
                Status
              </TableCell>

              <TableCell>
                Office Minutes
              </TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {team.map(
              (employee) => (

                <TableRow
                  key={
                    employee.employee_code
                  }
                >

                  <TableCell>
                    {
                      employee.employee_code
                    }
                  </TableCell>

                  <TableCell>
                    {
                      employee.employee_name
                    }
                  </TableCell>

                  <TableCell>
                    {
                      employee.status
                    }
                  </TableCell>

                  <TableCell>
                    {
                      employee.office_minutes
                    }
                  </TableCell>

                </TableRow>

              ),
            )}

          </TableBody>

        </Table>

      </Paper>

    </MainLayout>
  );
}