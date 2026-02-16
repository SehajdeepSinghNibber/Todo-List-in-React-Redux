import React, { useState } from "react";
import {
  Box,
  Button,
  Input,
  Heading,
  VStack,
  HStack,
  Text,
  IconButton,
  useToast,
  Container,
} from "@chakra-ui/react";

import { FiPlus, FiEdit, FiTrash2, FiCheck, FiX } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, updateTodo, toggleTodo } from "../src/redux/todoSlice.js";

const Todo = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todo.todo_list);

  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  const toast = useToast();

  const handleSubmit = () => {
    if (!text.trim()) {
      toast({
        title: "Please enter a todo",
        status: "warning",
        duration: 2000,
        isClosable: true,
        position: "top",
      });
      return;
    }

    if (editingId) {
      dispatch(updateTodo({ id: editingId, text }));
      setEditingId(null);

      toast({
        title: "Todo updated",
        status: "success",
        duration: 2000,
        isClosable: true,
        position: "top",
      });
    } else {
      dispatch(addTodo(text));

      toast({
        title: "Todo added",
        status: "success",
        duration: 2000,
        isClosable: true,
        position: "top",
      });
    }

    setText("");
  };

  const startEdit = (todo) => {
    setText(todo.text);
    setEditingId(todo.id);
  };

  return (
    <Container maxW="xl" py={10}>
      <VStack spacing={6} align="stretch">

        <Heading textAlign="center">Todo List</Heading>

        <HStack>
          <Input
            placeholder="Add a todo"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />

          <Button colorScheme="blue" onClick={handleSubmit}>
            {editingId ? <FiEdit /> : <FiPlus />}
          </Button>
        </HStack>

        <VStack spacing={3} align="stretch">
          {todos.map((todo) => (
            <Box
              key={todo.id}
              p={3}
              borderWidth="1px"
              borderRadius="md"
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Text
                flex="1"
                textDecoration={todo.completed ? "line-through" : "none"}
                color={todo.completed ? "gray.400" : "inherit"}
              >
                {todo.text}
              </Text>

              <HStack>
                <IconButton
                  icon={<FiEdit />}
                  onClick={() => startEdit(todo)}
                  aria-label="Edit"
                />

                <IconButton
                  icon={<FiTrash2 />}
                  colorScheme="red"
                  aria-label="Delete"
                  onClick={() => {
                    dispatch(deleteTodo(todo.id));
                    toast({
                      title: "Todo deleted",
                      status: "error",
                      duration: 2000,
                      isClosable: true,
                      position: "top",
                    });
                  }}
                />

                <IconButton
                  icon={todo.completed ? <FiX /> : <FiCheck />}
                  colorScheme={todo.completed ? "yellow" : "green"}
                  aria-label="Toggle"
                  onClick={() => dispatch(toggleTodo(todo.id))}
                />
              </HStack>
            </Box>
          ))}
        </VStack>

      </VStack>
    </Container>
  );
};

export default Todo;
