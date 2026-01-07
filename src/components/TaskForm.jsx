import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { TASK_STATUS } from '../utils/constants';

const TaskForm = () => {
    const { addTask } = useTasks();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [deadline, setDeadline] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !assignedTo || !deadline) return;

        addTask({
            title,
            description,
            assignedTo,
            deadline,
            status: TASK_STATUS.TODO,
        });

        // Reset form
        setTitle('');
        setDescription('');
        setAssignedTo('');
        setDeadline('');
    };

    const getTodayString = () => {
        return new Date().toISOString().split('T')[0];
    };

    return (
        <div style={styles.card}>
            <h3 style={styles.heading}>Create New Task</h3>
            <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={styles.input}
                        required
                        placeholder="Task Title"
                    />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Assigned To</label>
                    <input
                        type="text"
                        value={assignedTo}
                        onChange={(e) => setAssignedTo(e.target.value)}
                        style={styles.input}
                        required
                        placeholder="Username"
                    />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Deadline</label>
                    <input
                        type="date"
                        value={deadline}
                        min={getTodayString()}
                        onChange={(e) => setDeadline(e.target.value)}
                        style={styles.input}
                        required
                    />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={{ ...styles.input, minHeight: '80px' }}
                        placeholder="Task Description"
                    />
                </div>
                <button type="submit" style={styles.button}>
                    Create Task
                </button>
            </form>
        </div>
    );
};

const styles = {
    card: {
        backgroundColor: '#fff',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        marginBottom: '2rem',
    },
    heading: {
        marginTop: 0,
        marginBottom: '1rem',
        color: '#333',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    label: {
        fontSize: '0.9rem',
        fontWeight: '600',
        color: '#666',
    },
    input: {
        padding: '0.6rem',
        borderRadius: '4px',
        border: '1px solid #ddd',
        fontSize: '1rem',
    },
    button: {
        padding: '0.8rem',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        marginTop: '0.5rem',
    },
};

export default TaskForm;
