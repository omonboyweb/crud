import { Button, Stack, TextField } from "@mui/material";
// import request from "../request/request";
import { useForm } from "react-hook-form";
import request from "../request/request";
export const Form = ({ setOpen, refetch, defaultValue }) => {
  const { handleSubmit, register, reset } = useForm({
    defaultValues: {
      title: defaultValue?.title,
      description: defaultValue?.description,
    },
  });

  const submit = (data) => {
    if (!defaultValue) {
      request.post("/todo", data).then(() => {
        refetch();
      });
    } else {
      request.put(`/todo/${defaultValue.id}`, data).then(() => {
        setOpen(false);
        refetch();
      });
    }
    reset();
  };
  return (
    <form onSubmit={handleSubmit(submit)}>
      <Stack gap={"30px"} maxWidth={"500px"}>
        <TextField
          {...register("title")}
          variant="outlined"
          placeholder="Enter your task"
        />
        <TextField
          {...register("description")}
          variant="outlined"
          placeholder="Enter your task description"
        />
        <Button type="submit" variant="outlined" color="primary">
          {defaultValue ? "Edit" : "Send"}
        </Button>
      </Stack>
    </form>
  );
};
