// The repository supplies loadTasks() and saveTasks(tasks).
function createTaskStore(repository) {
    let tasks = repository.loadTasks();

    return {
        add(text) {
            const task = {
                id: Date.now(),
                text,
                completed: false,
                createdAt: new Date().toISOString()
            };

            tasks.unshift(task); // Add to beginning
            repository.saveTasks(tasks);
        },
        toggle(id) {
            tasks = tasks.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            );
            repository.saveTasks(tasks);
        },
        remove(id) {
            tasks = tasks.filter(task => task.id !== id);
            repository.saveTasks(tasks);
        },
        update(id, text) {
            tasks = tasks.map(task =>
                task.id === id ? { ...task, text } : task
            );
            repository.saveTasks(tasks);
        },
        find(id) {
            return tasks.find(task => task.id === id);
        },
        filter(currentFilter) {
            switch(currentFilter) {
                case 'active':
                    return tasks.filter(task => !task.completed);
                case 'completed':
                    return tasks.filter(task => task.completed);
                default:
                    return tasks;
            }
        },
        clearCompleted() {
            tasks = tasks.filter(task => !task.completed);
            repository.saveTasks(tasks);
        },
        clearAll() {
            tasks = [];
            repository.saveTasks(tasks);
        },
        getStats() {
            return {
                total: tasks.length,
                active: tasks.filter(task => !task.completed).length,
                completed: tasks.filter(task => task.completed).length
            };
        }
    };
}
