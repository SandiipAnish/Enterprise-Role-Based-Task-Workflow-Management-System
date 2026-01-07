import { createContext, useContext, useReducer, useEffect } from 'react';
import { STORAGE_KEYS, TASK_STATUS } from '../utils/constants';

const TaskContext = createContext(null);

const taskReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TASK':
            return [...state, action.payload];
        case 'DELETE_TASK':
            return state.filter((task) => task.id !== action.payload);
        case 'UPDATE_STATUS':
            return state.map((task) =>
                task.id === action.payload.id
                    ? { ...task, status: action.payload.status }
                    : task
            );
        case 'EDIT_TASK':
            return state.map((task) =>
                task.id === action.payload.id ? { ...task, ...action.payload.updates } : task
            );
        case 'LOAD_TASKS':
            return action.payload;
        default:
            return state;
    }
};

export const TaskProvider = ({ children }) => {
    // Initialize state lazy-ly
    const [tasks, dispatch] = useReducer(taskReducer, [], () => {
        try {
            const localData = window.localStorage.getItem(STORAGE_KEYS.TASKS);
            return localData ? JSON.parse(localData) : [];
        } catch (e) {
            console.error('Error loading tasks', e);
            return [];
        }
    });

    // Persist tasks whenever they change
    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        dispatch({ type: 'ADD_TASK', payload: { ...task, id: Date.now().toString() } });
    };

    const deleteTask = (id) => {
        dispatch({ type: 'DELETE_TASK', payload: id });
    };

    const updateTaskStatus = (id, status) => {
        dispatch({ type: 'UPDATE_STATUS', payload: { id, status } });
    };

    const editTask = (id, updates) => {
        dispatch({ type: 'EDIT_TASK', payload: { id, updates } });
    };

    // Derived state for metrics
    const toMetrics = () => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.status === TASK_STATUS.DONE).length;
        const pending = tasks.filter(t => t.status === TASK_STATUS.TODO || t.status === TASK_STATUS.IN_PROGRESS).length;
        return { total, completed, pending };
    };

    const value = {
        tasks,
        addTask,
        deleteTask,
        updateTaskStatus,
        editTask,
        metrics: toMetrics(),
    };

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTasks must be used within a TaskProvider');
    }
    return context;
};
