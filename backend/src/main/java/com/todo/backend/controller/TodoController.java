package com.todo.backend.controller;

import com.todo.backend.model.Todo;
import com.todo.backend.service.TodoService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:5173")
public class TodoController {

  private final TodoService todoService;

  public TodoController(TodoService todoService) {
    this.todoService = todoService;
  }

  // GET all tasks
  @GetMapping
  public ResponseEntity<List<Todo>> getAllTodos() {

    return ResponseEntity.ok(
        todoService.getAllTodos());
  }

  // POST create task
  @PostMapping
  public ResponseEntity<Todo> createTodo(
      @RequestBody Todo todo) {

    Todo createdTodo = todoService.createTodo(todo);

    return ResponseEntity
        .status(HttpStatus.CREATED)
        .body(createdTodo);
  }

  // PUT update task
  @PutMapping("/{id}")
  public ResponseEntity<Todo> updateTodo(
      @PathVariable String id,
      @RequestBody Todo todo) {

    return ResponseEntity.ok(
        todoService.updateTodo(id, todo));
  }

  // DELETE task
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteTodo(
      @PathVariable String id) {

    todoService.deleteTodo(id);

    return ResponseEntity.noContent().build();
  }
}