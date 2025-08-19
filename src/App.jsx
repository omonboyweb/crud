import { Container, Stack, Typography } from "@mui/material";
import React from "react";
import { Form } from "./components/form";
import request from "./request/request";
import { useEffect } from "react";
import { Card } from "./components/card";

function App() {
  const [data, setData] = React.useState([]);
  const getData = () => {
    request.get("/todo").then((res) => {
      setData(res.data);
    });
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <Container>
      <Stack pt={"50px"} alignItems={"center"}>
        <Form refetch={getData} />
      </Stack>
      <Stack textAlign={"start"} pt={"50px"}>
        {data.map((item) => (
          <Card
            refetch={getData}
            key={item.id}
            title={item.title}
            description={item.description}
            id={item.id}
          />
        ))}
      </Stack>
    </Container>
  );
}

export default App;
