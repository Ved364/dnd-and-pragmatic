import { Card, CardContent, CardHeader } from "@mui/material";
import { useEffect, useState } from "react";
import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { reorder } from "@atlaskit/pragmatic-drag-and-drop/reorder";
import Item from "./Item";

const INITIAL_DATA = [
  {
    id: "task-1",
    label: "Organize a team-building event",
  },
  {
    id: "task-2",
    label: "Create and maintain office inventory",
  },
  {
    id: "task-3",
    label: "Update company website content",
  },
  {
    id: "task-4",
    label: "Plan and execute marketing campaigns",
  },
  {
    id: "task-5",
    label: "Coordinate employee training sessions",
  },
  {
    id: "task-6",
    label: "Manage facility maintenance",
  },
  {
    id: "task-7",
    label: "Organize customer feedback surveys",
  },
  {
    id: "task-8",
    label: "Coordinate travel arrangements",
  },
];

const OneColumn = () => {
  const [data, setData] = useState(INITIAL_DATA);

  useEffect(() => {
    return monitorForElements({
      onDrop: ({ source, location }) => {
        if (!location.current.dropTargets.length) return;

        const newOrder = reorder({
          list: data,
          startIndex: source.data.index as number,
          finishIndex: location.current.dropTargets[0].data.index as number,
        });

        setData(newOrder);
      },
    });
  }, [data]);

  return (
    <Card sx={{ maxWidth: 400 }}>
      <CardHeader title="Tasks" />
      <CardContent>
        {data.map((task, idx) => (
          <Item key={task.id} id={task.id} task={task.label} index={idx} />
        ))}
      </CardContent>
    </Card>
  );
};

export default OneColumn;
