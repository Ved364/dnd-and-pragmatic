import { Box, Paper, Stack, Typography } from "@mui/material";
import type { IColumn, ITask } from "../types/drag-drop";
import Task from "./Task";
import { useEffect, useRef, useState } from "react";
import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import invariant from "tiny-invariant";

type Props = {
  column: IColumn;
  tasks: ITask[];
};
const Column = (props: Props) => {
  const { column, tasks } = props;

  const { id: columnId, title } = column;

  const [showBottomShadow, setShowBottomShadow] = useState(false);

  const columnRef = useRef(null);

  useEffect(() => {
    const element = columnRef.current;
    invariant(element);

    const cleanup = dropTargetForElements({
      element,
      getData: () => ({ columnId }),
      onDragEnter: () => {
        if (tasks.length === 0) setShowBottomShadow(true);
      },
      onDragLeave: () => {
        setShowBottomShadow(false);
      },
      onDrop: () => {
        setShowBottomShadow(false);
      },
    });

    return () => cleanup();
  }, [columnId, tasks.length]);

  return (
    <Paper
      elevation={4}
      sx={{
        flex: 1,
        padding: 2,
        border: "1px solid #e0e0e0",
      }}
      data-column-id={columnId}
      ref={columnRef}
    >
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Stack gap={2}>
        {tasks.map((task, idx) => (
          <Task key={task.id} task={task} index={idx} />
        ))}

        {showBottomShadow && <CardShadow />}
      </Stack>
    </Paper>
  );
};

export default Column;

const CardShadow = () => (
  <Box
    sx={{
      flexShrink: 0,
      borderRadius: 1,
      bgcolor: "#e2e8f0",
      height: 60, // match task height
      my: 0.5,
      border: `2px dashed black`,
      transition: "background-color 0.2s ease",
    }}
  />
);
