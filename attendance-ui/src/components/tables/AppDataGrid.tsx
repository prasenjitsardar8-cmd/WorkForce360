import {
  DataGrid,
  GridColDef,
} from '@mui/x-data-grid';

interface Props {

  rows: any[];

  columns: GridColDef[];

}

export default function AppDataGrid({
  rows,
  columns,
}: Props) {

  return (

    <DataGrid

      rows={rows}

      columns={columns}

      pageSizeOptions={[
        5,
        10,
        20,
      ]}

      initialState={{
        pagination: {
          paginationModel: {
            pageSize: 5,
          },
        },
      }}

      disableRowSelectionOnClick

      sx={{
        border: 0,
      }}

    />

  );

}