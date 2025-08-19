import { Button, Dialog, Stack, Typography } from "@mui/material";
import React from "react";
import { Form } from "./form";
import request from "../request/request";

export const Card = ({ title, description, id, refetch }) => {
  const [open, setOpen] = React.useState(false);
  const delateData = () => {
    request.delete(`/todo/${id}`).then(() => {
      refetch();
    });
  };

  return (
    <Stack>
      <Stack
        p={"15px"}
        m={"10px"}
        border={"1px solid #ccc"}
        borderRadius={"16px"}
        direction={"row"}
        justifyContent={"space-between"}
      >
        <Stack gap={"20px"}>
          <Typography variant="h4">{title}</Typography>
          <Typography variant="h6">{description}</Typography>
        </Stack>
        <Stack gap={"10px"}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpen(true)}
          >
            Edit
          </Button>
          <Button variant="contained" color="error" onClick={delateData}>
            Delate
          </Button>
          <Dialog open={open} onClose={() => setOpen(false)}>
            <Stack p={"15px"} borderRadius={"16px"}>
              <Form
                setOpen={setOpen}
                refetch={refetch}
                defaultValue={{ title, description, id }}
              />
            </Stack>
          </Dialog>
        </Stack>
      </Stack>
    </Stack>
  );
};
