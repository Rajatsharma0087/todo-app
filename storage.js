function createLocalStorageRepository(storage) {
    return {
        loadTasks() {
            return JSON.parse(storage.getItem('tasks')) || [];
        },
        saveTasks(tasks) {
            storage.setItem('tasks', JSON.stringify(tasks));
        },
        loadTheme() {
            return storage.getItem('theme') || 'light';
        },
        saveTheme(theme) {
            storage.setItem('theme', theme);
        }
    };
}
