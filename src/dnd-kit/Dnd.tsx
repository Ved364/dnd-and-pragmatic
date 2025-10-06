import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useState } from "react";
import DndColumn from "./DndColumn";
import { arrayMove } from "@dnd-kit/sortable";
import DndUser from "./DndUser";

export type User = {
  id: string;
  name: string;
};

const USERS = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Doe" },
  { id: "3", name: "Bob Smith" },
  { id: "4", name: "Alice Johnson" },
  { id: "5", name: "Charlie Brown" },
  { id: "6", name: "Emily Davis" },
  { id: "7", name: "Michael Wilson" },
  { id: "8", name: "Olivia Anderson" },
  { id: "9", name: "William Thomas" },
  { id: "10", name: "Sophia Martinez" },
];

const Dnd = () => {
  const [users, setUsers] = useState<User[]>(USERS);
  const [activeId, setActiveId] = useState<string | null>(null);

  const getTakePos = (id: string) => {
    return users.findIndex((user) => user.id === id);
  };

  const handleDragStart = (event: DragStartEvent) => {
    if (!event.active.data.current) return;
    setActiveId(event.active.data.current.name as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = getTakePos(active.id as string);
      const newIndex = getTakePos(over?.id as string);
      const newUsers = arrayMove(users, oldIndex, newIndex);
      setUsers(newUsers);
    }

    setActiveId(null);
  };

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <DndColumn users={users} />
      <DragOverlay>
        {activeId && <DndUser id={activeId} name={activeId} />}
      </DragOverlay>
    </DndContext>
  );
};

export default Dnd;
