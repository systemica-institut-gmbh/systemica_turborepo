import { Box } from '@mui/material';
import { AddCircle, RemoveCircle } from '@mui/icons-material';

const AccordionExpandIcon = () => {
 return (
   <Box
     sx={{
       '.Mui-expanded & > .collapsIconWrapper': {
         display: 'none',
       },
       '.expandIconWrapper': {
         display: 'none',
       },
       '.Mui-expanded & > .expandIconWrapper': {
         display: 'block',
       },
     }}
   >
     <div className='collapsIconWrapper'>
       <AddCircle className='text-[#363f4a]' />
     </div>
     <div className='expandIconWrapper'>
       <RemoveCircle className='mb-1' />
     </div>
   </Box>
 );
}

export default AccordionExpandIcon