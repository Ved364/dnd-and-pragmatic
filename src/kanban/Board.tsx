import { Stack } from "@mui/material";
import Column from "./Column";
import { useEffect, useState } from "react";
import type { ITask } from "../types/drag-drop";
import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { reorder } from "@atlaskit/pragmatic-drag-and-drop/reorder";
const COLUMNS = [
  { id: "TODO", title: "To Do" },
  { id: "IN_PROGRESS", title: "Work in Progress" },
  { id: "DONE", title: "Completed" },
];

const INITIAL_TASKS = [
  {
    id: "1",
    title: "Brainstorm Features",
    description: "Identify key features to include in the project.",
    status: "TODO",
  },
  {
    id: "2",
    title: "Design Wireframes",
    description: "Sketch out basic layouts for the application.",
    status: "DONE",
  },
  {
    id: "3",
    title: "Develop Core Components",
    description: "Build and test the main components of the app.",
    status: "IN_PROGRESS",
  },
  {
    id: "4",
    title: "Deploy Application",
    description: "Set up hosting and deploy the final build.",
    status: "TODO",
  },
  {
    id: "5",
    title: "HTML and CSS",
    description: "HTML creates structure, CSS designs style for webpages.",
    status: "TODO",
  },
  {
    id: "6",
    title: "JavaScript",
    description: "JavaScript adds interactivity and functionality to webpages.",
    status: "IN_PROGRESS",
  },
  {
    id: "7",
    title: "React",
    description: "React is a JavaScript library for building user interfaces.",
    status: "DONE",
  },
  {
    id: "8",
    title: "Redux",
    description: "Redux is a state management library for JavaScript apps.",
    status: "TODO",
  },
];

const Board = () => {
  const [tasks, setTasks] = useState<ITask[]>(INITIAL_TASKS);

  useEffect(() => {
    monitorForElements({
      onDrop: ({ source, location }) => {
        if (!location.current.dropTargets.length) {
          return;
        }

        const sourceData = source.data;
        const startIndex = sourceData.index as number;
        const sourceStatus = sourceData.status;

        const targetIndex = location.current.dropTargets[0].data
          .index as number;
        const targetStatus = location.current.dropTargets[0].data
          .status as string;

        const columnId = location.current.dropTargets[0].data
          .columnId as string;

        if (sourceStatus === targetStatus) {
          const newOrder = reorder({
            list: tasks.filter((task) => task.status === source.data.status),
            startIndex,
            finishIndex: targetIndex,
          });

          const updatedTasks = tasks.filter(
            (task) => task.status !== sourceStatus
          );

          setTasks(newOrder.concat(updatedTasks));
        } else {
          const taskToMove = tasks.find((t) => t.id === sourceData.id);
          if (!taskToMove) return;

          const remainingTasks = tasks.filter((t) => t.id !== taskToMove.id);

          const destinationTask = remainingTasks.filter(
            (t) => t.status === (targetStatus ?? columnId)
          );

          const updatedTask = {
            ...taskToMove,
            status: targetStatus ?? columnId,
          };

          destinationTask.splice(
            (targetIndex as number) ?? destinationTask.length,
            0,
            updatedTask
          );

          const otherTasks = remainingTasks.filter(
            (t) => t.status !== (targetStatus ?? columnId)
          );

          setTasks([...otherTasks, ...destinationTask]);
        }
      },
    });
  }, [tasks]);

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      gap={2}
      padding={2}
      sx={{ backgroundColor: "#f4f4f4" }}
    >
      {COLUMNS.map((column) => (
        <Column
          key={column.id}
          column={column}
          tasks={tasks.filter((task) => task.status === column.id)}
        />
      ))}
    </Stack>
  );
};

export default Board;
