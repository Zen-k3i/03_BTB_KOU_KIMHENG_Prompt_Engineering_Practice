// Task Manager Application
class TaskManager {
  constructor() {
    this.tasks = this.loadTasks();
    this.currentFilter = "all";
    this.editingTaskId = null;

    this.initializeElements();
    this.bindEvents();
    this.renderTasks();
    this.updateTaskCount();
  }

  initializeElements() {
    // Input elements
    this.taskInput = document.getElementById("taskInput");
    this.addTaskBtn = document.getElementById("addTaskBtn");

    // Filter elements
    this.filterButtons = document.querySelectorAll(".filter-btn");
    this.taskCount = document.getElementById("taskCount");

    // Task list elements
    this.taskList = document.getElementById("taskList");
    this.emptyState = document.getElementById("emptyState");

    // Modal elements
    this.modal = document.getElementById("taskModal");
    this.modalTitle = document.getElementById("modalTaskTitle");
    this.modalDescription = document.getElementById("modalTaskDescription");
    this.modalPriority = document.getElementById("modalTaskPriority");
    this.modalDueDate = document.getElementById("modalTaskDueDate");
    this.saveTaskBtn = document.getElementById("saveTaskBtn");
    this.cancelBtn = document.getElementById("cancelBtn");
    this.closeBtn = document.querySelector(".close");
  }

  bindEvents() {
    // Add task events
    this.addTaskBtn.addEventListener("click", () => this.addTask());
    this.taskInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.addTask();
    });

    // Filter events
    this.filterButtons.forEach((btn) => {
      btn.addEventListener("click", (e) =>
        this.setFilter(e.target.dataset.filter)
      );
    });

    // Modal events
    this.saveTaskBtn.addEventListener("click", () => this.saveTask());
    this.cancelBtn.addEventListener("click", () => this.closeModal());
    this.closeBtn.addEventListener("click", () => this.closeModal());

    // Close modal when clicking outside
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) this.closeModal();
    });

    // Close modal with Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.closeModal();
    });
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  addTask() {
    const title = this.taskInput.value.trim();
    if (!title) {
      this.showNotification("Please enter a task title", "error");
      return;
    }

    const task = {
      id: this.generateId(),
      title: title,
      description: "",
      priority: "medium",
      dueDate: "",
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this.tasks.unshift(task);
    this.saveTasks();
    this.taskInput.value = "";
    this.renderTasks();
    this.updateTaskCount();
    this.showNotification("Task added successfully!", "success");
  }

  editTask(taskId) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (!task) return;

    this.editingTaskId = taskId;
    this.modalTitle.value = task.title;
    this.modalDescription.value = task.description;
    this.modalPriority.value = task.priority;
    this.modalDueDate.value = task.dueDate;
    this.modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  saveTask() {
    if (!this.editingTaskId) return;

    const title = this.modalTitle.value.trim();
    if (!title) {
      this.showNotification("Please enter a task title", "error");
      return;
    }

    const task = this.tasks.find((t) => t.id === this.editingTaskId);
    if (task) {
      task.title = title;
      task.description = this.modalDescription.value.trim();
      task.priority = this.modalPriority.value;
      task.dueDate = this.modalDueDate.value;
      task.updatedAt = new Date().toISOString();
    }

    this.saveTasks();
    this.closeModal();
    this.renderTasks();
    this.showNotification("Task updated successfully!", "success");
  }

  deleteTask(taskId) {
    if (confirm("Are you sure you want to delete this task?")) {
      this.tasks = this.tasks.filter((t) => t.id !== taskId);
      this.saveTasks();
      this.renderTasks();
      this.updateTaskCount();
      this.showNotification("Task deleted successfully!", "success");
    }
  }

  toggleTaskCompletion(taskId) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      task.updatedAt = new Date().toISOString();
      this.saveTasks();
      this.renderTasks();
      this.updateTaskCount();

      const message = task.completed
        ? "Task marked as completed!"
        : "Task marked as active!";
      this.showNotification(message, "success");
    }
  }

  setFilter(filter) {
    this.currentFilter = filter;

    // Update active filter button
    this.filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      if (btn.dataset.filter === filter) {
        btn.classList.add("active");
      }
    });

    this.renderTasks();
  }

  getFilteredTasks() {
    switch (this.currentFilter) {
      case "active":
        return this.tasks.filter((task) => !task.completed);
      case "completed":
        return this.tasks.filter((task) => task.completed);
      default:
        return this.tasks;
    }
  }

  renderTasks() {
    const filteredTasks = this.getFilteredTasks();

    if (filteredTasks.length === 0) {
      this.taskList.style.display = "none";
      this.emptyState.style.display = "block";

      // Update empty state message based on filter
      const emptyMessage = this.getEmptyStateMessage();
      this.emptyState.querySelector("h3").textContent = emptyMessage.title;
      this.emptyState.querySelector("p").textContent = emptyMessage.description;
    } else {
      this.taskList.style.display = "block";
      this.emptyState.style.display = "none";

      this.taskList.innerHTML = filteredTasks
        .map((task) => this.createTaskHTML(task))
        .join("");

      // Bind events to task elements
      this.bindTaskEvents();
    }
  }

  getEmptyStateMessage() {
    switch (this.currentFilter) {
      case "active":
        return {
          title: "No active tasks",
          description: "All tasks are completed! Great job!",
        };
      case "completed":
        return {
          title: "No completed tasks",
          description: "Complete some tasks to see them here.",
        };
      default:
        return {
          title: "No tasks yet",
          description: "Add your first task to get started!",
        };
    }
  }

  createTaskHTML(task) {
    const priorityClass = task.priority.toLowerCase();
    const completedClass = task.completed ? "completed" : "";
    const dueDateText = task.dueDate
      ? new Date(task.dueDate).toLocaleDateString()
      : "";
    const isOverdue =
      task.dueDate && !task.completed && new Date(task.dueDate) < new Date();
    const overdueClass = isOverdue ? "overdue" : "";

    return `
            <div class="task-item ${completedClass}" data-task-id="${task.id}">
                <div class="task-header">
                    <div>
                        <h3 class="task-title">${this.escapeHtml(
                          task.title
                        )}</h3>
                        <div class="task-meta">
                            <span class="task-priority ${priorityClass}">${
      task.priority
    }</span>
                            ${
                              dueDateText
                                ? `<span class="task-due-date ${overdueClass}">Due: ${dueDateText}</span>`
                                : ""
                            }
                        </div>
                    </div>
                    <input type="checkbox" class="task-checkbox" ${
                      task.completed ? "checked" : ""
                    }>
                </div>
                
                ${
                  task.description
                    ? `<div class="task-description">${this.escapeHtml(
                        task.description
                      )}</div>`
                    : ""
                }
                
                <div class="task-actions">
                    <button class="btn btn-sm btn-primary" onclick="taskManager.editTask('${
                      task.id
                    }')">
                        Edit
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="taskManager.deleteTask('${
                      task.id
                    }')">
                        Delete
                    </button>
                </div>
            </div>
        `;
  }

  bindTaskEvents() {
    // Bind checkbox events
    document.querySelectorAll(".task-checkbox").forEach((checkbox) => {
      checkbox.addEventListener("change", (e) => {
        const taskId = e.target.closest(".task-item").dataset.taskId;
        this.toggleTaskCompletion(taskId);
      });
    });
  }

  updateTaskCount() {
    const totalTasks = this.tasks.length;
    const activeTasks = this.tasks.filter((task) => !task.completed).length;
    const completedTasks = this.tasks.filter((task) => task.completed).length;

    let countText = "";
    switch (this.currentFilter) {
      case "active":
        countText = `${activeTasks} active task${activeTasks !== 1 ? "s" : ""}`;
        break;
      case "completed":
        countText = `${completedTasks} completed task${
          completedTasks !== 1 ? "s" : ""
        }`;
        break;
      default:
        countText = `${totalTasks} total task${totalTasks !== 1 ? "s" : ""}`;
    }

    this.taskCount.textContent = countText;
  }

  closeModal() {
    this.modal.style.display = "none";
    document.body.style.overflow = "auto";
    this.editingTaskId = null;

    // Clear form
    this.modalTitle.value = "";
    this.modalDescription.value = "";
    this.modalPriority.value = "medium";
    this.modalDueDate.value = "";
  }

  showNotification(message, type = "info") {
    // Create notification element
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    Object.assign(notification.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      padding: "15px 20px",
      borderRadius: "8px",
      color: "white",
      fontWeight: "600",
      zIndex: "10000",
      transform: "translateX(100%)",
      transition: "transform 0.3s ease",
      maxWidth: "300px",
      wordWrap: "break-word",
    });

    // Set background color based on type
    const colors = {
      success: "#28a745",
      error: "#dc3545",
      info: "#17a2b8",
      warning: "#ffc107",
    };
    notification.style.backgroundColor = colors[type] || colors.info;

    // Add to DOM
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = "translateX(0)";
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = "translateX(100%)";
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Local Storage Methods
  saveTasks() {
    try {
      localStorage.setItem("taskManagerTasks", JSON.stringify(this.tasks));
    } catch (error) {
      console.error("Error saving tasks:", error);
      this.showNotification("Error saving tasks to local storage", "error");
    }
  }

  loadTasks() {
    try {
      const savedTasks = localStorage.getItem("taskManagerTasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Error loading tasks:", error);
      this.showNotification("Error loading tasks from local storage", "error");
      return [];
    }
  }

  // Utility Methods
  clearAllTasks() {
    if (
      confirm(
        "Are you sure you want to delete all tasks? This action cannot be undone."
      )
    ) {
      this.tasks = [];
      this.saveTasks();
      this.renderTasks();
      this.updateTaskCount();
      this.showNotification("All tasks cleared!", "success");
    }
  }

  exportTasks() {
    const dataStr = JSON.stringify(this.tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `tasks-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    this.showNotification("Tasks exported successfully!", "success");
  }

  importTasks(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedTasks = JSON.parse(e.target.result);
        if (Array.isArray(importedTasks)) {
          this.tasks = importedTasks;
          this.saveTasks();
          this.renderTasks();
          this.updateTaskCount();
          this.showNotification("Tasks imported successfully!", "success");
        } else {
          throw new Error("Invalid file format");
        }
      } catch (error) {
        console.error("Error importing tasks:", error);
        this.showNotification(
          "Error importing tasks. Please check the file format.",
          "error"
        );
      }
    };
    reader.readAsText(file);
  }
}

// Initialize the application when the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.taskManager = new TaskManager();
});

// Add some CSS for notifications
const notificationStyles = `
    .notification {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .notification-success {
        background-color: #28a745 !important;
    }
    
    .notification-error {
        background-color: #dc3545 !important;
    }
    
    .notification-info {
        background-color: #17a2b8 !important;
    }
    
    .notification-warning {
        background-color: #ffc107 !important;
        color: #212529 !important;
    }
    
    .overdue {
        color: #dc3545 !important;
        font-weight: bold;
    }
`;

// Inject notification styles
const styleSheet = document.createElement("style");
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
