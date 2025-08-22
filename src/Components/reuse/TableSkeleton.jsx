import React from 'react';
import {
  TableRow,
  TableCell,
  Skeleton,
  Box
} from '@mui/material';

const TableSkeleton = ({ rows = 5, columns = 6 }) => {
  // Define different widths for different column types
  const getColumnWidth = (colIndex) => {
    switch (colIndex) {
      case 0: return '70%'; // Date column
      case 1: return '60%'; // Agent column
      case 2: return '40%'; // Duration column
      case 3: return '30%'; // Messages column
      case 4: return '50%'; // Status column
      case 5: return '85%'; // Title column
      default: return '60%';
    }
  };

  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <TableRow key={`skeleton-row-${index}`}>
          {Array.from({ length: columns }).map((_, colIndex) => (
            <TableCell key={`skeleton-cell-${index}-${colIndex}`}>
              <Skeleton 
                variant="text" 
                width={getColumnWidth(colIndex)}
                height={24}
                sx={{ 
                  bgcolor: '#f3f4f6',
                  borderRadius: 1,
                  animation: 'pulse 1.5s ease-in-out infinite',
                  '@keyframes pulse': {
                    '0%': { opacity: 0.6 },
                    '50%': { opacity: 1 },
                    '100%': { opacity: 0.6 }
                  }
                }}
              />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
};

export default TableSkeleton;
