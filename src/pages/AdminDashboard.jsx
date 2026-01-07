import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { TASK_STATUS } from '../utils/constants';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import FilterBar from '../components/FilterBar';

const AdminDashboard = () => {
    const { tasks, metrics } = useTasks();
    const [filter, setFilter] = useState('ALL');

    const filteredTasks = tasks.filter((task) => {
        if (filter === 'ALL') return true;
        return task.status === filter;
    });

    return (
        <div style={styles.page}>
            <Navbar />
            <div style={styles.container}>
                <h2 style={styles.pageTitle}>Admin Dashboard</h2>

                {/* Metrics Cards */}
                <div style={styles.metricsContainer}>
                    <div style={styles.metricCard}>
                        <h3>Total Tasks</h3>
                        <p style={styles.metricValue}>{metrics.total}</p>
                    </div>
                    <div style={styles.metricCard}>
                        <h3>Completed</h3>
                        <p style={{ ...styles.metricValue, color: 'green' }}>{metrics.completed}</p>
                    </div>
                    <div style={styles.metricCard}>
                        <h3>Pending</h3>
                        <p style={{ ...styles.metricValue, color: 'orange' }}>{metrics.pending}</p>
                    </div>
                </div>

                <TaskForm />

                <div style={styles.listSection}>
                    <div style={styles.listHeader}>
                        <h3>All Tasks</h3>
                        <FilterBar currentFilter={filter} onFilterChange={setFilter} />
                    </div>

                    {filteredTasks.length === 0 ? (
                        <p style={styles.empty}>No tasks found.</p>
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
    metricsContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem',
    },
    metricCard: {
        backgroundColor: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        textAlign: 'center',
    },
    metricValue: {
        fontSize: '2rem',
        fontWeight: 'bold',
        margin: '0.5rem 0 0 0',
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

export default AdminDashboard;
