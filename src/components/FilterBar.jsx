import { TASK_STATUS } from '../utils/constants';

const FilterBar = ({ currentFilter, onFilterChange }) => {
    return (
        <div style={styles.container}>
            <label style={styles.label}>Filter by Status:</label>
            <select
                value={currentFilter}
                onChange={(e) => onFilterChange(e.target.value)}
                style={styles.select}
            >
                <option value="ALL">All</option>
                {Object.values(TASK_STATUS).map((status) => (
                    <option key={status} value={status}>
                        {status}
                    </option>
                ))}
            </select>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1.5rem',
    },
    label: {
        fontWeight: '600',
        color: '#444',
    },
    select: {
        padding: '0.5rem',
        borderRadius: '4px',
        border: '1px solid #ccc',
    },
};

export default FilterBar;
