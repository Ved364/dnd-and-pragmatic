import invariant from "tiny-invariant";
import { createPortal } from "react-dom";
import type { ITask } from "../types/drag-drop";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Box, Card, Paper, Typography } from "@mui/material";
import { combine } from "@atlaskit/pragmatic-drag-and-drop/combine";
import {
  draggable,
  dropTargetForElements,
} from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import {
  attachClosestEdge,
  extractClosestEdge,
} from "@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge";
import { setCustomNativeDragPreview } from "@atlaskit/pragmatic-drag-and-drop/element/set-custom-native-drag-preview";
import { preserveOffsetOnSource } from "@atlaskit/pragmatic-drag-and-drop/element/preserve-offset-on-source";

type Props = {
  task: ITask;
  index: number;
};

const Task = (props: Props) => {
  const { task, index } = props;

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [aboutToDrop, setAboutToDrop] = useState<boolean>(false);
  const [preview, setPreview] = useState<HTMLElement | null>(null);
  const [closestEdge, setClosestEdge] = useState<"top" | "bottom" | null>(null);
  const [draggingHeight, setDraggingHeight] = useState<number>(0);

  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    invariant(outer && inner);

    const cleanup = combine(
      draggable({
        element: inner,
        getInitialData: () => {
          return { ...task, index };
        },
        onDragStart: () => {
          setIsDragging(true);
        },
        onDrop: () => {
          setIsDragging(false);
          setPreview(null);
          setAboutToDrop(false);
          setClosestEdge(null);
        },
        onGenerateDragPreview: ({ nativeSetDragImage, location, source }) => {
          const data = source.data;
          invariant(data);
          setCustomNativeDragPreview({
            nativeSetDragImage,
            getOffset: preserveOffsetOnSource({
              element: inner,
              input: location.current.input,
            }),
            render({ container }: { container: HTMLElement }) {
              setPreview(container);
            },
          });
        },
      }),
      dropTargetForElements({
        element: outer,
        getIsSticky: () => true,
        getData: ({ input, element }) => {
          const data = { ...task, index };
          return attachClosestEdge(data, {
            input,
            element,
            allowedEdges: ["top", "bottom"],
          });
        },
        canDrop: ({ source }) => {
          return source.element !== outer;
        },
        onDragEnter: ({ source, self }) => {
          if (source.data.id === task.id) return;

          const Edge = extractClosestEdge(self.data);
          if (!Edge) return;

          setClosestEdge(Edge as "bottom" | "top");
          setAboutToDrop(true);
        },
        onDrag: ({ self }) => {
          const Edge = extractClosestEdge(self.data);
          if (!Edge) return;

          setClosestEdge(Edge as "bottom" | "top");
        },
        onDragLeave: () => {
          setAboutToDrop(false);
          setClosestEdge(null);
        },
        onDrop: () => {
          setAboutToDrop(false);
          setClosestEdge(null);
        },
      })
    );

    return () => cleanup();
  }, [index, task]);

  useLayoutEffect(() => {
    if (innerRef.current) {
      setDraggingHeight(innerRef.current.getBoundingClientRect().height);
    }
  }, [task]);

  return (
    <>
      <Box ref={outerRef}>
        {closestEdge === "top" && (
          <CardShadow draggingHeight={draggingHeight} />
        )}
        <Paper
          elevation={aboutToDrop ? 6 : 2}
          sx={{
            padding: 1.5,
            cursor: "grab",
            userSelect: "none",
            display: isDragging ? "none" : "block",
            transition: "all 0.2s ease",
          }}
          ref={innerRef}
        >
          <Typography variant="subtitle1" fontWeight={600}>
            {task.title}
          </Typography>
          <Typography variant="body2">{task.description}</Typography>
        </Paper>
        {closestEdge === "bottom" && (
          <CardShadow draggingHeight={draggingHeight} />
        )}
      </Box>
      {preview && createPortal(<CardPreview task={task} />, preview)}
    </>
  );
};

export default Task;

const CardPreview = ({ task }: { task: ITask }) => {
  return (
    <Card
      elevation={24}
      sx={{
        padding: 1,
        backgroundColor: "red",
      }}
    >
      <Typography variant="subtitle1">{task.title}</Typography>
      <Typography variant="body2">{task.description}</Typography>
    </Card>
  );
};

export const CardShadow = ({ draggingHeight }: { draggingHeight: number }) => {
  if (!draggingHeight) return;

  return (
    <Box
      sx={{
        flexShrink: 0,
        borderRadius: 1,
        bgcolor: "#e2e8f0",
        height: draggingHeight,
        my: 0.5,
        border: `2px dashed black`,
        transition: "background-color 0.2s ease",
      }}
    />
  );
};
