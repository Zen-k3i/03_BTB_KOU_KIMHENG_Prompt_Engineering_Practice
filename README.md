# Task Manager Web Application

A fully functional, responsive task management web application built with vanilla HTML, CSS, and JavaScript.

## Features

### Core Functionality

- ✅ **Add new tasks** - Create tasks with titles, descriptions, priority levels, and due dates
- ✅ **Edit existing tasks** - Modify task details through a modal interface
- ✅ **Delete tasks** - Remove tasks with confirmation dialog
- ✅ **View task details** - See comprehensive task information including priority and due dates
- ✅ **Mark tasks as completed** - Toggle task completion status with checkboxes
- ✅ **Filter tasks by status** - View All, Active, or Completed tasks

### Additional Features

- 📱 **Responsive design** - Works seamlessly on desktop, tablet, and mobile devices
- 💾 **Local storage** - Tasks persist between browser sessions
- 🎨 **Clean, modern UI** - Beautiful gradient design with smooth animations
- 🔔 **Notifications** - User feedback for all actions
- ⚡ **Real-time updates** - Instant UI updates when tasks are modified
- 🎯 **Priority levels** - Low, Medium, High priority with color coding
- 📅 **Due dates** - Set and track task deadlines with overdue highlighting
- 📊 **Task counter** - Dynamic count display based on current filter

## File Structure

```
task-manager/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## How to Use

1. **Open the application** by opening `index.html` in your web browser
2. **Add a task** by typing in the input field and clicking "Add Task" or pressing Enter
3. **Edit a task** by clicking the "Edit" button on any task
4. **Mark as complete** by checking the checkbox next to a task
5. **Delete a task** by clicking the "Delete" button (with confirmation)
6. **Filter tasks** using the All/Active/Completed buttons
7. **View task details** in the modal when editing

## Technical Details

### HTML Structure

- Semantic HTML5 elements
- Accessible form controls
- Modal dialog for task editing
- Responsive layout structure

### CSS Features

- CSS Grid and Flexbox for layout
- CSS Custom Properties for theming
- Smooth animations and transitions
- Mobile-first responsive design
- Modern gradient backgrounds

### JavaScript Features

- ES6+ class-based architecture
- Local Storage API for data persistence
- Event delegation for dynamic content
- Input validation and error handling
- Notification system
- Date handling and formatting

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Installation

No installation required! Simply download the files and open `index.html` in your web browser.

## Customization

The application is built with vanilla web technologies, making it easy to customize:

- **Colors**: Modify CSS custom properties in `styles.css`
- **Layout**: Adjust the responsive breakpoints and grid layouts
- **Functionality**: Extend the `TaskManager` class in `script.js`
- **Styling**: Update the CSS classes and animations

## Future Enhancements

Potential features that could be added:

- Task categories/tags
- Drag and drop reordering
- Task search functionality
- Export/import to JSON/CSV
- Dark mode toggle
- Task templates
- Recurring tasks
- Task sharing/collaboration

## License

This project is open source and available under the MIT License.
