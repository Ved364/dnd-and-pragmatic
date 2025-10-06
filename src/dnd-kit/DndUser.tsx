import { Paper } from "@mui/material";
import type { User } from "./Dnd";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const DndUser = (props: User) => {
  const { id, name } = props;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, data: { name } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <Paper
      elevation={6}
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      sx={{ margin: 1, padding: 1, cursor: "grab", ...style }}
    >
      {name}
    </Paper>
  );
};

export default DndUser;
