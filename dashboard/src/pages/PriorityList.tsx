import { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Chip,
  CircularProgress,
  Button,
} from '@mui/material'
import { Download, Refresh } from '@mui/icons-material'
import { usePriorityList, useRecalculatePriority } from '@/hooks/useAPI'
import type { RoadSegment } from '@/types'
import { saveAs } from 'file-saver'

export default function PriorityList() {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(50)
  const [orderBy, setOrderBy] = useState<keyof RoadSegment>('rank')
  const [order, setOrder] = useState<'asc' | 'desc'>('asc')

  const { data, isLoading, refetch } = usePriorityList({
    limit: rowsPerPage,
    offset: page * rowsPerPage,
  })
  const recalculate = useRecalculatePriority()

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const handleSort = (property: keyof RoadSegment) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  const handleRecalculate = async () => {
    await recalculate.mutateAsync()
    refetch()
  }

  const handleExportCSV = () => {
    if (!data) return

    const headers = ['Rank', 'Segment Name', 'Region', 'Total Defects', 'Critical', 'Priority Score', 'Estimated Cost']
    const rows = data.data.map(segment => [
      segment.rank,
      segment.segmentName,
      segment.region,
      segment.totalDefects,
      segment.criticalCount,
      segment.priorityScore.toFixed(2),
      `$${segment.estimatedCost.toFixed(2)}`,
    ])

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    saveAs(blob, `priority-list-${new Date().toISOString().split('T')[0]}.csv`)
  }

  const getSeverityColor = (count: number): 'default' | 'error' | 'warning' | 'success' => {
    if (count === 0) return 'success'
    if (count < 5) return 'default'
    if (count < 10) return 'warning'
    return 'error'
  }

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Priority List</Typography>
        <Box>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={handleRecalculate}
            disabled={recalculate.isPending}
            sx={{ mr: 1 }}
          >
            Recalculate
          </Button>
          <Button variant="contained" startIcon={<Download />} onClick={handleExportCSV}>
            Export CSV
          </Button>
        </Box>
      </Box>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel
                    active={orderBy === 'rank'}
                    direction={orderBy === 'rank' ? order : 'asc'}
                    onClick={() => handleSort('rank')}
                  >
                    Rank
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={orderBy === 'segmentName'}
                    direction={orderBy === 'segmentName' ? order : 'asc'}
                    onClick={() => handleSort('segmentName')}
                  >
                    Segment Name
                  </TableSortLabel>
                </TableCell>
                <TableCell>Region</TableCell>
                <TableCell align="right">
                  <TableSortLabel
                    active={orderBy === 'totalDefects'}
                    direction={orderBy === 'totalDefects' ? order : 'asc'}
                    onClick={() => handleSort('totalDefects')}
                  >
                    Total Defects
                  </TableSortLabel>
                </TableCell>
                <TableCell align="right">Critical</TableCell>
                <TableCell align="right">
                  <TableSortLabel
                    active={orderBy === 'priorityScore'}
                    direction={orderBy === 'priorityScore' ? order : 'asc'}
                    onClick={() => handleSort('priorityScore')}
                  >
                    Priority Score
                  </TableSortLabel>
                </TableCell>
                <TableCell align="right">Estimated Cost</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.data.map(segment => (
                <TableRow key={segment.id} hover>
                  <TableCell>
                    <Chip label={`#${segment.rank}`} size="small" color="primary" />
                  </TableCell>
                  <TableCell>{segment.segmentName}</TableCell>
                  <TableCell>{segment.region}</TableCell>
                  <TableCell align="right">{segment.totalDefects}</TableCell>
                  <TableCell align="right">
                    <Chip
                      label={segment.criticalCount}
                      size="small"
                      color={getSeverityColor(segment.criticalCount)}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <strong>{segment.priorityScore.toFixed(2)}</strong>
                  </TableCell>
                  <TableCell align="right">${segment.estimatedCost.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[25, 50, 100]}
          component="div"
          count={data?.total || 0}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  )
}
