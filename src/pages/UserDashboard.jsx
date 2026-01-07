import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import FilterBar from '../components/FilterBar';

const UserDashboard = () => {
    const { user } = useAuth();
    const { tasks } = useTasks();
    const [filter, setFilter] = useState('ALL');

    // Filter tasks assigned to current user
    const myTasks = tasks.filter(t => t.assignedTo === user.username);

    const filteredTasks = myTasks.filter((task) => {
        if (filter === 'ALL') return true;
        return task.status === filter;
    });

    return (
        <div style={styles.page}>
            <Navbar />
            <div style={styles.container}>
                <h2 style={styles.pageTitle}>My Dashboard</h2>

                <div style={styles.listSection}>
                    <div style={styles.listHeader}>
                        <h3>My Tasks</h3>
                        <FilterBar currentFilter={filter} onFilterChange={setFilter} />
                    </div>

                    {filteredTasks.length === 0 ? (
                        <p style={styles.empty}>No tasks assigned to you or matching filter.</p>
                    ) : (
                        <div style={styles.grid}>
                            {filteredTasks.map((task) => (
                                <TaskCard key={task.id} task={task} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const styles = {
    page: {
        minHeight: '100vh',
        backgroundColor: '#f8f9fa',
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem 2rem 2rem',
    },
    pageTitle: {
        marginBottom: '2rem',
        color: '#333',
    },
    listSection: {
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    },
    listHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1.5rem',
    },
    empty: {
        textAlign: 'center',
        color: '#666',
        marginTop: '2rem',
    },
};

export default UserDashboard;
