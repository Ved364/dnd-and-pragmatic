import { Paper, Typography } from "@mui/material";
import type { ITask } from "../types/drag-drop";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type Props = {
  task: ITask;
};

const DndTask = (props: Props) => {
  const { task } = props;

  const { id, title, description } = task;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, data: { task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <Paper
      elevation={2}
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      sx={{ cursor: "grab", padding: 1, ...style }}
    >
      <Typography variant="subtitle1">{title}</Typography>
      <Typography variant="body2">{description}</Typography>
    </Paper>
  );
};

export default DndTask;
