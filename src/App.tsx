import { Box, Stack, Typography } from "@mui/material";
import OneColumn from "./single-column/OneColumn";
import Dnd from "./dnd-kit/Dnd";
// import DndBoard from "./dnd-three-column-kit/DndBoard";

const App = () => {
  return (
    <Stack direction="row" justifyContent="space-evenly">
      <Box>
        <Typography variant="h4" textAlign="center">
          Pragmatic Drag and Drop
        </Typography>
        <OneColumn />
      </Box>
      <Box>
        <Typography variant="h4" textAlign="center">
          DnD Kit
        </Typography>
        <Dnd />
      </Box>
    </Stack>
    // <DndBoard />
  );
};

export default App;
