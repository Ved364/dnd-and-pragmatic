import { Paper, Typography } from "@mui/material";
import type { User } from "./Dnd";
import { SortableContext } from "@dnd-kit/sortable";
import DndUser from "./DndUser";

type Props = {
  users: User[];
};

const DndColumn = (props: Props) => {
  const { users } = props;

  return (
    <Paper elevation={4} sx={{ width: 280, padding: 1, margin: 1 }}>
      <Typography variant="h3">Users</Typography>
      <SortableContext items={users}>
        {users.map((user) => (
          <DndUser key={user.id} {...user} />
        ))}
      </SortableContext>
    </Paper>
  );
};

export default DndColumn;
