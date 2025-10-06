import { useState } from "react";
import type { ITask } from "../types/drag-drop";
import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import DndThreeColumn from "./DndThreeColumn";
import { Stack } from "@mui/material";
import DndTask from "./DndTask";
import { arrayMove } from "@dnd-kit/sortable";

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

const DndBoard = () => {
  const [tasks, setTasks] = useState<ITask[]>(INITIAL_TASKS);
  const [activeId, setActiveId] = useState<ITask | null>(null);

  const getTakePos = (id: string) => {
    return tasks.findIndex((task) => task.id === id);
  };

  const handleDragStart = (event: DragStartEvent) => {
    if (!event.active.data.current) return;
    setActiveId(event.active.data.current.task);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = getTakePos(active.id as string);
      const newIndex = getTakePos(over?.id as string);
      const newUsers = arrayMove(tasks, oldIndex, newIndex);
      setTasks(newUsers);
      console.log(over?.id);
      console.log("active", active);
      console.log("over", over);
    }

    setActiveId(null);
  };

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <Stack direction="row" gap={2} padding={2}>
        {COLUMNS.map((column) => (
          <DndThreeColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.id)}
          />
        ))}
      </Stack>
      <DragOverlay>{<DndTask task={activeId!} />}</DragOverlay>
    </DndContext>
  );
};

export default DndBoard;
