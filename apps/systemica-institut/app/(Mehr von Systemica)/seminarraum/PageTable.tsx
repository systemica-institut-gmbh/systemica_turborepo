import { metroFont } from '@/utils/fonts';

import { tableData } from './data';
import {
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';

const PageTable = () => {
  return (
    <div>
      <div>
        <Stack
          sx={{
            border: '0.05rem solid #e0e0e0',
          }}
          className='rounded-lg'
        >
          <Table aria-label='akute psychische notfalle und krisen tables'>
            <TableHead>
              <TableRow className=''>
                {tableData.headers.map((header, index) => (
                  <TableCell
                    key={index}
                    className={`${metroFont.className} font-[500] text-[#363f4a] text-[1rem] md:text-lg bg-[#f8f9fa]`}
                    sx={
                      index === 0
                        ? {
                            borderTopLeftRadius: '0.5rem',
                          }
                        : {
                            borderLeft:
                              '0.05rem solid #e0e0e0 !important',
                            borderTopRightRadius: '0.5rem',
                          }
                    }
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.rows.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{
                    '&:last-child td, &:last-child th': {
                      borderBottom: 0,
                    },
                  }}
                >
                  {row.map((val, index) => (
                    <TableCell
                      key={index}
                      scope='row'
                      sx={
                        index !== row.length - 1
                          ? {
                              borderRight:
                                '0.05rem solid #e0e0e0 !important',
                            }
                          : {}
                      }
                      className='relative align-top'
                    >
                      <div className='text-[1rem] md:text-lg'>
                        {val}
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Stack>
      </div>
    </div>
  );
};

export default PageTable;
