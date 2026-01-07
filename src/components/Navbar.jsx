import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav style={styles.nav}>
            <h1 style={styles.logo}>Task Master</h1>
            <div style={styles.userSection}>
                {user && (
                    <>
                        <span style={styles.userInfo}>
                            {user.username} ({user.role})
                        </span>
                        <button onClick={logout} style={styles.logoutBtn}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem',
    },
    logo: {
        margin: 0,
        color: '#333',
        fontSize: '1.5rem',
    },
    userSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    userInfo: {
        fontWeight: '500',
        color: '#555',
    },
    logoutBtn: {
        padding: '0.5rem 1rem',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};

export default Navbar;
