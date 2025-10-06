import { Paper, Stack, Typography } from "@mui/material";
import type { IColumn, ITask } from "../types/drag-drop";
import DndTask from "./DndTask";
import { SortableContext } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";

type Props = {
  column: IColumn;
  tasks: ITask[];
};

const DndThreeColumn = (props: Props) => {
  const { column, tasks } = props;

  const { id, title } = column;

  const { setNodeRef } = useDroppable({ id });
  return (
    <Paper ref={setNodeRef} elevation={4} sx={{ flex: 1, padding: 2 }}>
      <Typography variant="h5">{title}</Typography>
      <SortableContext items={tasks}>
        <Stack gap={1.5} mt={1}>
          {tasks.map((task) => (
            <DndTask key={task.id} task={task} />
          ))}
        </Stack>
      </SortableContext>
    </Paper>
  );
};

export default DndThreeColumn;
