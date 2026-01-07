import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { ROLES, TASK_STATUS } from '../utils/constants';

const TaskCard = ({ task }) => {
    const { user } = useAuth();
    const { deleteTask, updateTaskStatus } = useTasks();
    const isAdmin = user?.role === ROLES.ADMIN;

    // State for remaining time
    const [timeLeft, setTimeLeft] = useState('');
    const [urgencyColor, setUrgencyColor] = useState('#fff');

    useEffect(() => {
        if (!task.deadline || task.status === TASK_STATUS.DONE) {
            setTimeLeft('');
            setUrgencyColor('#fff');
            return;
        }

        const calculateTimeLeft = () => {
            const now = new Date();
            const deadlineDate = new Date(task.deadline + 'T23:59:59'); // End of that day
            const diff = deadlineDate - now;

            if (diff <= 0) {
                setTimeLeft('Overdue');
                setUrgencyColor('#dc3545'); // Red if overdue
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const days = Math.floor(hours / 24);

            // Urgency Alert Logic
            if (hours < 12) {
                setUrgencyColor('#ffeaea'); // Red tint
            } else if (hours < 24) {
                setUrgencyColor('#fff3cd'); // Yellow tint
            } else {
                setUrgencyColor('#fff');
            }

            if (days > 0) {
                setTimeLeft(`${days} day${days > 1 ? 's' : ''} left`);
            } else {
                setTimeLeft(`${hours} hours left`);
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 60000); // Update every minute

        return () => clearInterval(timer);
    }, [task.deadline, task.status]);


    const handleDelete = (e) => {
        // Prevent event bubbling
        if (e && e.stopPropagation) e.stopPropagation();

        if (window.confirm('Are you sure you want to delete this task?')) {
            deleteTask(task.id);
        }
    };

    const handleStatusChange = (e) => {
        updateTaskStatus(task.id, e.target.value);
    };

    // Status badge color logic
    const getStatusColor = (status) => {
        switch (status) {
            case TASK_STATUS.DONE: return '#d4edda';
            case TASK_STATUS.IN_PROGRESS: return '#fff3cd';
            default: return '#e2e3e5';
        }
    };

    const getStatusTextColor = (status) => {
        switch (status) {
            case TASK_STATUS.DONE: return '#155724';
            case TASK_STATUS.IN_PROGRESS: return '#856404';
            default: return '#383d41';
        }
    };

    return (
        <div style={{ ...styles.card, backgroundColor: urgencyColor }}>
            <div style={styles.header}>
                <h4 style={styles.title}>{task.title}</h4>
                <span style={{
                    ...styles.badge,
                    backgroundColor: getStatusColor(task.status),
                    color: getStatusTextColor(task.status)
                }}>
                    {task.status}
                </span>
            </div>
            <p style={styles.desc}>{task.description}</p>
            <div style={styles.meta}>
                <div style={styles.infoRow}>
                    <small>Assigned to: <strong>{task.assignedTo}</strong></small>
                    {task.deadline && (
                        <small style={styles.deadline}>
                            Deadline: <strong>{task.deadline}</strong>
                            {timeLeft && <span style={styles.timeLeft}> ({timeLeft})</span>}
                        </small>
                    )}
                </div>

                <div style={styles.actions}>
                    {/* Admin sees text status, User sees dropdown */}
                    {isAdmin ? (
                        <div style={styles.adminStatus}>
                            Status: <strong>{task.status}</strong>
                        </div>
                    ) : (
                        <select
                            value={task.status}
                            onChange={handleStatusChange}
                            style={styles.select}
                        >
                            {Object.values(TASK_STATUS).map(status => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    )}

                    {isAdmin && (
                        <button
                            type="button"
                            onClick={handleDelete}
                            style={styles.deleteBtn}
                        >
                            Delete
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const styles = {
    card: {
        backgroundColor: '#fff',
        border: '1px solid #eee',
        borderRadius: '8px',
        padding: '1rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        transition: 'background-color 0.3s',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '0.5rem',
    },
    title: {
        margin: 0,
        fontSize: '1.1rem',
        color: '#333',
    },
    badge: {
        padding: '0.25rem 0.5rem',
        borderRadius: '12px',
        fontSize: '0.75rem',
        fontWeight: 'bold',
    },
    desc: {
        color: '#666',
        marginBottom: '1rem',
        fontSize: '0.95rem',
    },
    meta: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        borderTop: '1px solid #eee',
        paddingTop: '0.5rem',
    },
    infoRow: {
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.5rem',
    },
    deadline: {
        color: '#555',
    },
    timeLeft: {
        color: '#d63384',
        fontWeight: 'bold',
    },
    actions: {
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '0.5rem',
        alignItems: 'center',
    },
    select: {
        padding: '0.3rem',
        borderRadius: '4px',
        border: '1px solid #ccc',
        fontSize: '0.9rem',
    },
    deleteBtn: {
        padding: '0.3rem 0.6rem',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '0.8rem',
    },
    adminStatus: {
        fontSize: '0.9rem',
        color: '#444',
    }
};

export default TaskCard;
