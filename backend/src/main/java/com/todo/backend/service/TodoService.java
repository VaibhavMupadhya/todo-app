package com.todo.backend.service;

import com.todo.backend.model.Todo;
import com.todo.backend.repository.TodoRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {

  private final TodoRepository todoRepository;

  public TodoService(TodoRepository todoRepository) {
    this.todoRepository = todoRepository;
  }

  // Get all tasks
  public List<Todo> getAllTodos() {
    return todoRepository.findAll();
  }

  // Create a task
  public Todo createTodo(Todo todo) {

    if (todo.getTitle() == null ||
        todo.getTitle().trim().isEmpty()) {
      throw new IllegalArgumentException(
          "Task title cannot be empty");
    }

    Todo newTodo = new Todo(todo.getTitle().trim());

    return todoRepository.save(newTodo);
  }

  // Update a task
  public Todo updateTodo(String id, Todo updatedTodo) {

    Todo existingTodo = todoRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Todo not found"));

    if (updatedTodo.getTitle() == null ||
        updatedTodo.getTitle().trim().isEmpty()) {
      throw new IllegalArgumentException(
          "Task title cannot be empty");
    }

    existingTodo.setTitle(updatedTodo.getTitle().trim());
    existingTodo.setCompleted(updatedTodo.isCompleted());

    return todoRepository.save(existingTodo);
  }

  // Delete a task
  public void deleteTodo(String id) {

    if (!todoRepository.existsById(id)) {
      throw new RuntimeException("Todo not found");
    }

    todoRepository.deleteById(id);
  }
}