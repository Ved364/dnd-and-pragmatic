import { combine } from "@atlaskit/pragmatic-drag-and-drop/combine";
import { setCustomNativeDragPreview } from "@atlaskit/pragmatic-drag-and-drop/element/set-custom-native-drag-preview";
import {
  draggable,
  dropTargetForElements,
} from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { Box, Card } from "@mui/material";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import invariant from "tiny-invariant";
import { preserveOffsetOnSource } from "@atlaskit/pragmatic-drag-and-drop/element/preserve-offset-on-source";
import { createPortal } from "react-dom";
import {
  attachClosestEdge,
  extractClosestEdge,
} from "@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge";

type Props = {
  id: string;
  task: string;
  index: number;
};

const Item = (props: Props) => {
  const { id, task, index } = props;

  const [preview, setPreview] = useState<HTMLElement | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [closestEdge, setClosestEdge] = useState<"top" | "bottom" | null>(null);
  const [draggingHeight, setDraggingHeight] = useState<number>(0);

  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    invariant(outer && inner);

    return combine(
      draggable({
        element: inner,
        getInitialData: () => {
          return { id, task, index };
        },
        onDragStart: () => {
          setIsDragging(true);
        },
        onDrop: () => {
          setPreview(null);
          setIsDragging(false);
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
          const data = { id, task, index };
          return attachClosestEdge(data, {
            input,
            element,
            allowedEdges: ["top", "bottom"],
          });
        },
        onDrag: ({ self }) => {
          const Edge = extractClosestEdge(self.data);
          if (!Edge) return;

          setClosestEdge(Edge as "bottom" | "top");
        },
        onDragEnter: ({ self }) => {
          const Edge = extractClosestEdge(self.data);
          if (!Edge) return;

          setClosestEdge(Edge as "bottom" | "top");
        },
        onDragLeave: () => {
          setClosestEdge(null);
        },
        onDrop: () => {
          setClosestEdge(null);
        },
      })
    );
  }, [id, index, task]);

  useLayoutEffect(() => {
    if (innerRef.current) {
      setDraggingHeight(innerRef.current.getBoundingClientRect().height);
    }
  }, [id, task]);

  return (
    <>
      <Box ref={outerRef}>
        {closestEdge === "top" && (
          <CardShadow draggingHeight={draggingHeight} />
        )}
        <Card
          sx={{
            margin: 1,
            padding: 1,
            display: isDragging ? "none" : "block",
            transition: "0.2s ease",
            cursor: "grab",
          }}
          ref={innerRef}
        >{`${id}. ${task}`}</Card>
        {closestEdge === "bottom" && (
          <CardShadow draggingHeight={draggingHeight} />
        )}
      </Box>
      {preview && createPortal(<CardPreview id={id} task={task} />, preview)}
    </>
  );
};

export default Item;

const CardPreview = ({ id, task }: { id: string; task: string }) => {
  return (
    <Card
      elevation={24}
      sx={{ margin: 1, padding: 1, backgroundColor: "red" }}
    >{`${id}. ${task}`}</Card>
  );
};

const CardShadow = ({ draggingHeight }: { draggingHeight: number }) => {
  if (!draggingHeight) return;

  return (
    <Box
      sx={{
        flexShrink: 0,
        borderRadius: 1,
        bgcolor: "#e2e8f0",
        height: draggingHeight,
        my: 0.5,
        // border: `2px dashed #475569`,
        transition: "background-color 0.2s ease",
      }}
    />
  );
};
