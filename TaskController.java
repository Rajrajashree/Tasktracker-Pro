package com.tasktracker.task_service.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tasktracker.task_service.entity.Task;
import com.tasktracker.task_service.repository.TaskRepository;
import com.tasktracker.task_service.security.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;
@CrossOrigin(origins = {"http://localhost:3002", "http://localhost:3002/tasktrackerpro"})
@RestController
@RequestMapping("/tasks")
public class TaskController {

    @Autowired
    private TaskRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    // ✅ Extract userId from Authorization header (JWT token)
    private Long extractUserId(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            return jwtUtil.extractUserId(header); // expects full "Bearer ..." string
            
        }
        throw new RuntimeException("Missing or invalid Authorization header");
    }

    // ✅ Get all tasks for authenticated user
   
    @GetMapping
    public List<Task> getTasks(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        Long userId = jwtUtil.extractUserId(header);
        System.out.println("🔍 Fetching tasks for userId: " + userId);
        return repo.findByUserId(userId);
    }

    // ✅ Create new task for authenticated user
    @PostMapping
    public Task createTask(@RequestBody Task task, HttpServletRequest request) {
        Long userId = extractUserId(request);
        task.setUserId(userId);
        return repo.save(task);
    }

    // ✅ Update task (only if owned by user)
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id, @RequestBody Task taskUpdate, HttpServletRequest request) {
        Long userId = extractUserId(request);
        Task task = repo.findById(id).orElseThrow();

        if (!task.getUserId().equals(userId)) throw new SecurityException("Access Denied");

        task.setTitle(taskUpdate.getTitle());
        task.setDescription(taskUpdate.getDescription());
        task.setStatus(taskUpdate.getStatus());
        task.setDueDate(taskUpdate.getDueDate());

        return repo.save(task);
    }

    // ✅ Delete task (only if owned by user)
    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id, HttpServletRequest request) {
        Long userId = extractUserId(request);
        Task task = repo.findById(id).orElseThrow();

        if (task.getUserId().equals(userId)) {
            repo.deleteById(id);
        } else {
            throw new SecurityException("Access Denied");
        }
    }
}
