import {
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Chip,
  Button,
} from '@mui/material';

import {
  useEffect,
  useState,
} from 'react';

import api from '../services/api';
import MainLayout from '../layouts/MainLayout';

export default function Leaves() {

  const [leaves, setLeaves] =
    useState<any[]>([]);

  useEffect(() => {
    loadLeaves();
  }, []);

  const loadLeaves = async () => {

    try {

      const response =
        await api.get('/leaves');

      setLeaves(
        response.data,
      );

    } catch (error) {

      console.error(
        'Leave Load Error',
        error,
      );
    }
  };

  const approveLeave =
    async (id: string) => {

      try {

        await api.put(
          `/leaves/${id}/approve`,
        );

        loadLeaves();

      } catch (error) {

        console.error(
          'Approve Error',
          error,
        );
      }
    };

  const rejectLeave =
    async (id: string) => {

      try {

        await api.put(
          `/leaves/${id}/reject`,
        );

        loadLeaves();

      } catch (error) {

        console.error(
          'Reject Error',
          error,
        );
      }
    };

  const getStatusChip =
    (status: string) => {

      switch (status) {

        case 'APPROVED':
          return (
            <Chip
              label="APPROVED"
              color="success"
            />
          );

        case 'REJECTED':
          return (
            <Chip
              label="REJECTED"
              color="error"
            />
          );

        default:
          return (
            <Chip
              label="PENDING"
              color="warning"
            />
          );
      }
    };

  return (
    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Leave Management
      </Typography>

      <Paper>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>
                Leave Type
              </TableCell>

              <TableCell>
                Start Date
              </TableCell>

              <TableCell>
                End Date
              </TableCell>

              <TableCell>
                Reason
              </TableCell>

              <TableCell>
                Status
              </TableCell>

              <TableCell>
                Actions
              </TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {leaves.map(
              (leave) => (

                <TableRow
                  key={leave.id}
                >

                  <TableCell>
                    {leave.leave_type}
                  </TableCell>

                  <TableCell>
                    {
                      new Date(
                        leave.start_date,
                      ).toLocaleDateString()
                    }
                  </TableCell>

                  <TableCell>
                    {
                      new Date(
                        leave.end_date,
                      ).toLocaleDateString()
                    }
                  </TableCell>

                  <TableCell>
                    {leave.reason}
                  </TableCell>

                  <TableCell>
                    {
                      getStatusChip(
                        leave.status,
                      )
                    }
                  </TableCell>

                  <TableCell>

                    {leave.status ===
                    'PENDING' ? (
                      <>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          onClick={() =>
                            approveLeave(
                              leave.id,
                            )
                          }
                          sx={{
                            mr: 1,
                          }}
                        >
                          Approve
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                          onClick={() =>
                            rejectLeave(
                              leave.id,
                            )
                          }
                        >
                          Reject
                        </Button>
                      </>
                    ) : (
                      '-'
                    )}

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