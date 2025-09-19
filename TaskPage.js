import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom'; // Re-enabled for navigation

// --- Style Objects for the new Professional Dashboard ---
const styles = {
  page: {
    minHeight: '100vh',
    width: '100%',
    background: 'linear-gradient(-45deg, #f3e7e9, #e3d3e4, #fef9c3, #a7d8e8)',
    backgroundSize: '400% 400%',
    animation: 'gradientAnimation 15s ease infinite',
    color: '#1e293b',
    fontFamily: '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", sans-serif',
    display: 'flex',
  },
  mainContentArea: {
    width: '100%',
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem 3rem',
    boxSizing: 'border-box',
    display: 'flex',
  },
  mainContent: { flex: 1 },
  rightSidebar: { width: '300px', marginLeft: '2rem' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  headerTitle: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: '#0f172a',
  },
  headerActions: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  button: {
    padding: '0.6rem 1.25rem',
    borderRadius: '0.5rem',
    border: 'none',
    fontWeight: '500',
    cursor: 'pointer',
    backgroundColor: '#f8fafc',
    color: '#1e293b',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  buttonPrimary: {
    background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
    color: '#ffffff',
    border: 'none',
  },
  welcomeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    background: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(10px)',
    padding: '2rem',
    borderRadius: '1rem',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
  },
  welcomeTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#0f172a',
  },
  welcomeSubtitle: {
    color: '#64748b',
    marginTop: '0.5rem',
    maxWidth: '400px',
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  summaryCard: {
    padding: '1.25rem 1.5rem',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    background: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(10px)',
  },
  summaryIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    color: '#ffffff',
  },
  summaryText: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#111827',
  },
  widgetsGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  widget: {
    background: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(10px)',
    padding: '1.5rem',
    borderRadius: '1rem',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
  },
  widgetTitle: {
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#0f172a',
  },
  calendarContainer: {
    background: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(10px)',
    padding: '1.5rem',
    borderRadius: '1rem',
    border: '1px solid #e2e8f0',
    marginBottom: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  calendarHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    color: 'black',
  },
  calendarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '0.5rem',
    textAlign: 'center',
  },
  calendarDay: {
    width: '100%',
    aspectRatio: '1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '500',
    boxSizing: 'border-box',
    borderRadius: '50%', // Make day containers circular
  },
  allTasksSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(10px)',
    padding: '1.5rem',
    borderRadius: '1rem',
    border: '1px solid #e2e8f0',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
  },
  modalOverlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(10, 10, 10, 0.5)', backdropFilter: 'blur(5px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  },
  modalContent: {
    width: '100%', maxWidth: '500px', padding: '2rem',
    backgroundColor: '#ffffff', borderRadius: '1rem',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  },
  modalTitle: { fontSize: '1.5rem', fontWeight: '600', marginBottom: '2rem' },
  inputGroup: { marginBottom: '1.5rem' },
  label: { display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#334155' },
  input: {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1px solid #cbd5e1',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    boxSizing: 'border-box',
    backgroundColor: '#f9fafb',
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '1rem',
    marginTop: '2rem',
  },
};

// --- Icons ---
const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
const IconTotal = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>;
const IconCompleted = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconInProgress = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3"/></svg>;
const IconPending = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;


const WelcomeIllustration = () => (
    <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="75" cy="75" r="75" fill="#EFF6FF"/>
        {/* Bars representing progress */}
        <rect x="40" y="80" width="20" height="30" rx="4" fill="#BFDBFE"/>
        <rect x="65" y="60" width="20" height="50" rx="4" fill="#93C5FD"/>
        <rect x="90" y="40" width="20" height="70" rx="4" fill="#60A5FA"/>
        {/* Checkmark on the tallest bar symbolizing completion */}
        <path d="M95 50 L100 55 L110 45" stroke="#34D399" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);


// --- Modal Component (Upgraded for Add/Edit) ---
const AddTaskModal = ({ onClose, onSave, taskToEdit }) => {
    const [task, setTask] = useState({ title: '', description: '', status: 'Pending', dueDate: '', priority: 'Medium' });

    // When 'taskToEdit' changes, pre-fill the form
    useEffect(() => {
        if (taskToEdit) {
            // Ensure dueDate is in YYYY-MM-DD format for the input
            const formattedTask = { ...taskToEdit, dueDate: taskToEdit.dueDate ? new Date(taskToEdit.dueDate).toISOString().split('T')[0] : '' };
            setTask(formattedTask);
        } else {
            // Reset to default when adding a new task
            setTask({ title: '', description: '', status: 'Pending', dueDate: '', priority: 'Medium' });
        }
    }, [taskToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(task);
    };

    return (
        <div style={styles.modalOverlay} onClick={onClose}>
            <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                <h3 style={styles.modalTitle}>{taskToEdit ? 'Edit Task' : 'Add a New Task'}</h3>
                <form onSubmit={handleSubmit}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Title</label>
                        <input
                            style={styles.input}
                            type="text"
                            value={task.title}
                            onChange={(e) => setTask({ ...task, title: e.target.value })}
                            required
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Description</label>
                        <textarea
                            style={{ ...styles.input, height: '80px' }}
                            value={task.description}
                            onChange={(e) => setTask({ ...task, description: e.target.value })}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ ...styles.inputGroup, flex: 1 }}>
                            <label style={styles.label}>Status</label>
                            <select
                                style={styles.input}
                                value={task.status}
                                onChange={(e) => setTask({ ...task, status: e.target.value })}
                            >
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Completed</option>
                            </select>
                        </div>
                        <div style={{ ...styles.inputGroup, flex: 1 }}>
                            <label style={styles.label}>Due Date</label>
                            <input
                                style={styles.input}
                                type="date"
                                value={task.dueDate}
                                onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
                            />
                        </div>
                    </div>
                    <div style={styles.modalActions}>
                        <button type="button" style={styles.button} onClick={onClose}>Cancel</button>
                        <button type="submit" style={{ ...styles.button, ...styles.buttonPrimary }}>
                            {taskToEdit ? 'Update Task' : 'Add Task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- **NEW** Task Detail Modal ---
const TaskDetailModal = ({ task, onClose }) => {
    if (!task) return null;

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Completed': return { color: '#10b981', backgroundColor: '#d1fae5' };
            case 'In Progress': return { color: '#3b82f6', backgroundColor: '#dbeafe' };
            case 'Pending':
            default: return { color: '#f59e0b', backgroundColor: '#fef3c7' };
        }
    };

    const statusStyle = getStatusStyle(task.status);

    return (
        <div style={styles.modalOverlay} onClick={onClose}>
            <div style={{...styles.modalContent, maxWidth: '550px'}} onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                    <h3 style={{...styles.modalTitle, marginBottom: 0, fontSize: '1.25rem' }}>{task.title}</h3>
                    <span style={{
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        ...statusStyle,
                    }}>
                        {task.status}
                    </span>
                </div>
                
                {task.description && (
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontWeight: '600', color: '#475569', marginBottom: '0.5rem' }}>Description</h4>
                        <p style={{ color: '#64748b', lineHeight: '1.6' }}>{task.description}</p>
                    </div>
                )}

                {task.dueDate && (
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontWeight: '600', color: '#475569', marginBottom: '0.5rem' }}>Due Date</h4>
                        <p style={{ color: '#64748b' }}>{new Date(task.dueDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                )}

                <div style={{...styles.modalActions, marginTop: '1rem'}}>
                    <button type="button" style={{ ...styles.button, ...styles.buttonPrimary }} onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
};

// --- Calendar Component (Corrected) ---
const Calendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    const today = new Date();
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // This array will hold only the empty placeholders and the day numbers.
    const dayCells = [];

    // Fill empty cells before the 1st of the month to align the start day
    for (let i = 0; i < firstDayOfMonth; i++) {
        dayCells.push(<div key={`empty-${i}`} style={styles.calendarDay} />);
    }

    // Add actual date cells for the month
    for (let i = 1; i <= daysInMonth; i++) {
        const isToday = i === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

        dayCells.push(
            <div
                key={`day-${i}`}
                style={{
                    ...styles.calendarDay,
                    backgroundColor: isToday ? '#6366f1' : 'transparent',
                    color: isToday ? '#ffffff' : '#1e293b',
                    fontWeight: isToday ? '700' : '500',
                }}
            >
                {i}
            </div>
        );
    }

    // Navigation handlers
    const handlePreviousMonth = () => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    };

    return (
        <div style={styles.calendarContainer}>
            {/* Header with month/year and navigation buttons */}
            <div style={styles.calendarHeader}>
                <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{monthNames[month]} {year}</span>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={handlePreviousMonth} style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: '1.25rem', color: '#94a3b8' }}>&lt;</button>
                    <button onClick={handleNextMonth} style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: '1.25rem', color: '#94a3b8' }}>&gt;</button>
                </div>
            </div>

            {/* SEPARATE grid for the weekday headers */}
            <div style={{...styles.calendarGrid, marginBottom: '0.5rem'}}>
                {daysOfWeek.map(day => (
                    <div key={day} style={{ fontWeight: 'bold', color: '#94a3b8', fontSize: '0.8rem' }}>
                        {day}
                    </div>
                ))}
            </div>

            {/* SEPARATE grid for the actual days of the month */}
            <div style={styles.calendarGrid}>
                {dayCells}
            </div>
        </div>
    );
};


// --- Donut Chart Component (Corrected) ---
const DonutChart = ({ completed, inProgress, pending }) => {
    const radius = 60;
    const stroke = 12;
    const normalizedRadius = radius - stroke / 2;
    const circumference = 2 * Math.PI * normalizedRadius;

    // Calculate the stroke length for each segment
    const completedStroke = (completed / 100) * circumference;
    const inProgressStroke = (inProgress / 100) * circumference;
    const pendingStroke = (pending / 100) * circumference;

    // Calculate the correct offsets for each segment
    const completedOffset = 0;
    const inProgressOffset = completedStroke;
    const pendingOffset = completedStroke + inProgressStroke;

    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ position: 'relative', width: '180px', height: '180px', margin: '0 auto' }}>
                <svg width="180" height="180" viewBox="0 0 144 144">
                    {/* Background circle */}
                    <circle
                        stroke="#e2e8f0"
                        fill="transparent"
                        strokeWidth={stroke}
                        r={normalizedRadius}
                        cx="72"
                        cy="72"
                    />

                    {/* Completed segment */}
                    <circle
                        stroke="#10b981" // Green
                        fill="transparent"
                        strokeWidth={stroke}
                        strokeDasharray={`${completedStroke} ${circumference}`}
                        strokeDashoffset={-completedOffset}
                        r={normalizedRadius}
                        cx="72"
                        cy="72"
                        transform="rotate(-90 72 72)"
                        strokeLinecap="round"
                    />

                    {/* In Progress segment */}
                    <circle
                        stroke="#3b82f6" // Blue
                        fill="transparent"
                        strokeWidth={stroke}
                        strokeDasharray={`${inProgressStroke} ${circumference}`}
                        strokeDashoffset={-inProgressOffset}
                        r={normalizedRadius}
                        cx="72"
                        cy="72"
                        transform="rotate(-90 72 72)"
                        strokeLinecap="round"
                    />

                    {/* Pending segment */}
                    <circle
                        stroke="#f59e0b" // Yellow
                        fill="transparent"
                        strokeWidth={stroke}
                        strokeDasharray={`${pendingStroke} ${circumference}`}
                        strokeDashoffset={-pendingOffset}
                        r={normalizedRadius}
                        cx="72"
                        cy="72"
                        transform="rotate(-90 72 72)"
                        strokeLinecap="round"
                    />
                </svg>

                {/* Center label */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#334155'
                }}>
                    Status
                </div>
            </div>

            {/* Legends */}
            <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#475569' }}>
                <div><span style={{ color: '#10b981', fontWeight: 'bold' }}>●</span> Completed: {completed.toFixed(1)}%</div>
                <div><span style={{ color: '#3b82f6', fontWeight: 'bold' }}>●</span> In Progress: {inProgress.toFixed(1)}%</div>
                <div><span style={{ color: '#f59e0b', fontWeight: 'bold' }}>●</span> Pending: {pending.toFixed(1)}%</div>
            </div>
        </div>
    );
};

// --- **UPDATED** Work Progress Line Chart Component ---
const WorkProgressChart = ({ data }) => {
    const width = 500;
    const height = 200;
    const margin = { top: 30, right: 20, bottom: 30, left: 40 }; // Increased top and left margin
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const maxCount = Math.max(...data.map(d => d.count), 0);
    // Create a "nice" top value for the Y axis, e.g., round up to the nearest 5 or 10.
    const niceMaxCount = maxCount > 0 ? Math.ceil(maxCount / 5) * 5 : 5; 

    const xScale = (index) => (index / (data.length - 1)) * chartWidth;
    const yScale = (count) => chartHeight - (count / niceMaxCount) * chartHeight;

    const points = data.map((d, i) => `${xScale(i)},${yScale(d.count)}`).join(' ');

    // Find the peak point for the label
    const peakData = data.reduce((max, current) => (current.count >= max.count ? current : max), data[0] || { count: 0 });
    const peakIndex = data.findIndex(d => d === peakData);

    // Generate Y-axis ticks
    const numTicks = 5;
    const yAxisTicks = Array.from({ length: numTicks + 1 }, (_, i) => {
        const value = (i / numTicks) * niceMaxCount;
        return Math.round(value);
    });

    return (
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
            <g transform={`translate(${margin.left}, ${margin.top})`}>
                {/* Y-axis labels and grid lines */}
                {yAxisTicks.map(tick => (
                    <g key={tick} transform={`translate(0, ${yScale(tick)})`}>
                        <text x="-10" y="5" textAnchor="end" fontSize="10" fill="#94a3b8">
                            {tick}
                        </text>
                        <line x1="0" x2={chartWidth} stroke="#e2e8f0" strokeDasharray="2,2" />
                    </g>
                ))}

                {/* X-axis labels */}
                {data.map((d, i) => (
                    <text key={d.month} x={xScale(i)} y={chartHeight + 20} textAnchor="middle" fontSize="10" fill="#94a3b8">
                        {d.month}
                    </text>
                ))}

                {/* Line */}
                <polyline
                    fill="none"
                    stroke="#4f46e5"
                    strokeWidth="2"
                    points={points}
                />
                {/* Points */}
                {data.map((d, i) => (
                    <circle
                        key={i}
                        cx={xScale(i)}
                        cy={yScale(d.count)}
                        r="4"
                        fill="#4f46e5"
                    />
                ))}

                {/* Peak Label */}
                {peakData.count > 0 && (
                    <g transform={`translate(${xScale(peakIndex)}, ${yScale(peakData.count)})`}>
                        <line x1="0" y1="0" x2="-20" y2="-20" stroke="#a5b4fc" strokeWidth="1" />
                        <g transform="translate(-20, -20)">
                             <rect x="-35" y="-15" width="60" height="25" rx="5" fill="#ffffff" stroke="#e2e8f0" />
                             <text x="0" y="0" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="bold" fill="#4f46e5">
                                {peakData.count} Tasks
                             </text>
                        </g>
                    </g>
                )}
            </g>
        </svg>
    );
};


export default function App() {
    // --- STATE MANAGEMENT ---
    // const [tasks, setTasks] = useState(() => {
    //     // Initialize tasks from localStorage
    //     const saved = localStorage.getItem('user_tasks');
    //     return saved ? JSON.parse(saved) : [];
    // });
    const [tasks, setTasks] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [taskToEdit, setTaskToEdit] = useState(null); // State for the task being edited
    const [hoveredEdit, setHoveredEdit] = useState(null); // State for edit icon hover
    const [hoveredDelete, setHoveredDelete] = useState(null); // State for delete icon hover
    const [selectedTask, setSelectedTask] = useState(null); // State for the task detail view


    // --- NAVIGATION and AUTHENTICATION ---
    const navigate = useNavigate();


    const handleLogout = () => {
    // Clear all user-related data from localStorage on logout
    sessionStorage.removeItem("token");
        localStorage.removeItem("username");
        navigate("/");
        };

    // On component mount, check for an auth token. Redirect if not found.
    useEffect(() => {
        const token = sessionStorage.getItem("token"); // Get token from sessionStorage
        if (!token) {
          console.error("No token found. Please log in.");
          return;
        }
      
        fetch("http://localhost:8082/tasks", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}` // Pass token to backend
          }
        })
          .then(response => {
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
          })
          .then(data => setTasks(data))
          .catch(error => console.error("Error fetching tasks:", error));
      }, []);
      
    // --- PERSISTENCE ---
    

    // --- CRUD and MODAL LOGIC ---
    // Handles both adding a new task and updating an existing one
    // Function to save a task (either new or edited)
const handleSaveTask = async (taskToSave) => {
    const token = sessionStorage.getItem("token");
    if (!token) {
        console.error("Authentication token is missing.");
        return;
    }

    try {
        let response;
        if (taskToSave._id) { // Check for '_id' (from MongoDB) to determine if it's an update
            // Send a PUT request for an existing task
            response = await fetch(`http://localhost:8082/tasks/${taskToSave._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(taskToSave)
            });
        } else {
            // Send a POST request for a new task
            response = await fetch("http://localhost:8082/tasks", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(taskToSave)
            });
        }

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // After successful save, fetch the tasks again to update the UI
        fetchTasks();
        closeModal();
    } catch (error) {
        console.error("Error saving task:", error);
        // Handle error, e.g., show a notification to the user
    }
};
// Define a new async function to fetch tasks
const fetchTasks = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
        console.error("No token found. Please log in.");
        navigate("/"); // Redirect to login if no token
        return;
    }

    try {
        const response = await fetch("http://localhost:8082/tasks", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setTasks(data); // Update state with fetched tasks
    } catch (error) {
        console.error("Error fetching tasks:", error);
    }
};

// Use this function in your useEffect hook
// useEffect(() => {
//     fetchTasks();
// }, []); // Empty dependency array ensures this runs only once on mount

    // Deletes a task after confirmation
    const handleDeleteTask = async (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            const token = sessionStorage.getItem("token");
            if (!token) {
                console.error("Authentication token is missing.");
                return;
            }
    
            try {
                const response = await fetch(`http://localhost:8082/tasks/${taskId}`, {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                // After successful deletion, re-fetch the tasks to update the UI
                fetchTasks();
            } catch (error) {
                console.error("Error deleting task:", error);
            }
        }
    };

    // Opens the modal for adding a new task
    const openAddTaskModal = () => {
        setTaskToEdit(null); // Ensure no task is being edited
        setIsModalOpen(true);
    };

    // Opens the modal for editing an existing task
    const openEditTaskModal = (task) => {
        setTaskToEdit(task);
        setIsModalOpen(true);
    };

    // Closes the modal and resets the editing state
    const closeModal = () => {
        setTaskToEdit(null);
        setIsModalOpen(false);
    };

    // --- DATA DERIVATION (MEMOIZED) ---
    // Memoized calculation for task statistics
    const taskStats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.status === 'Completed').length;
        const inProgress = tasks.filter(t => t.status === 'In Progress').length;
        const pending = tasks.filter(t => t.status === 'Pending').length;
        return {
            total,
            completed,
            inProgress,
            pending,
            completedPercentage: total > 0 ? (completed / total) * 100 : 0,
            inProgressPercentage: total > 0 ? (inProgress / total) * 100 : 0,
            pendingPercentage: total > 0 ? (pending / total) * 100 : 0,
        };
    }, [tasks]);

    // **UPDATED**: Memoized data for the work progress line chart
    const workProgressData = useMemo(() => {
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const data = [];
        const today = new Date();

        for (let i = 5; i >= 0; i--) {
            const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
            const month = d.getMonth();
            const year = d.getFullYear();
            
            const tasksInMonth = tasks.filter(task => {
                if (!task.dueDate) return false;
                const taskDate = new Date(task.dueDate);
                return taskDate.getMonth() === month && taskDate.getFullYear() === year;
            }).length;

            data.push({ month: monthNames[month], count: tasksInMonth });
        }
        return data;
    }, [tasks]);

    // This list is now used to display the results of the search, sorted by most recent.
    const filteredTasks = useMemo(() => {
        return tasks
            .filter(task => 
                task.title.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .sort((a, b) => b.id - a.id); // Sort by ID (timestamp) in descending order
    }, [tasks, searchTerm]);

    return (
        <div style={styles.page}>
            <style>
                {`
                    @keyframes gradientAnimation {
                        0% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                        100% { background-position: 0% 50%; }
                    }
                `}
            </style>
            <div style={styles.mainContentArea}>
                <div style={styles.mainContent}>
                    <header style={styles.header}>
                        <h2 style={{...styles.headerTitle, display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                            <DashboardIcon />
                            <span><b>TaskTracker Pro!</b></span>
                        </h2>
                        <div style={styles.headerActions}>
                            <input
                                type="text"
                                placeholder="Search tasks..."
                                style={{ ...styles.input, maxWidth: '200px' }}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button style={{ ...styles.button, ...styles.buttonPrimary }} onClick={openAddTaskModal}>
                                <PlusIcon /><span>Add Task</span>
                            </button>
                            <button style={styles.button} onClick={handleLogout}>
                                <LogoutIcon /><span>Logout</span>
                            </button>
                        </div>
                    </header>

                    <main>
                        <div style={styles.welcomeHeader}>
                            <div>
                                <h3 style={styles.welcomeTitle}>Turn Your Goals into Achievements 🚀</h3>
                                <p style={styles.welcomeSubtitle}>
                                    Stay organized, stay focused, and watch your productivity soar. You've got this! 💪
                                </p>
                            </div>
                            <WelcomeIllustration />
                        </div>

                        <div style={styles.summaryGrid}>
                            <div style={{ ...styles.summaryCard, background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)' }}>
                                <div style={{ ...styles.summaryIcon, backgroundColor: '#8b5cf6' }}><IconTotal /></div>
                                <div><h4 style={{ color: '#64748b' }}>Total Task</h4><p style={styles.summaryText}>{taskStats.total}</p></div>
                            </div>
                            <div style={{ ...styles.summaryCard, background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)' }}>
                                <div style={{ ...styles.summaryIcon, backgroundColor: '#f472b6' }}><IconPending /></div>
                                <div><h4 style={{ color: '#64748b' }}>Pending</h4><p style={styles.summaryText}>{taskStats.pending}</p></div>
                            </div>
                            <div style={{ ...styles.summaryCard, background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)' }}>
                                <div style={{ ...styles.summaryIcon, backgroundColor: '#38bdf8' }}><IconInProgress /></div>
                                <div><h4 style={{ color: '#64748b' }}>In Progress</h4><p style={styles.summaryText}>{taskStats.inProgress}</p></div>
                            </div>
                            <div style={{ ...styles.summaryCard, background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)' }}>
                                <div style={{ ...styles.summaryIcon, backgroundColor: '#34d399' }}><IconCompleted /></div>
                                <div><h4 style={{ color: '#64748b' }}>Completed</h4><p style={styles.summaryText}>{taskStats.completed}</p></div>
                            </div>
                        </div>

                        <div style={styles.widgetsGrid}>
                            <div style={styles.widget}>
                                <h4 style={styles.widgetTitle}>Total Work</h4>
                                <WorkProgressChart data={workProgressData} />
                            </div>
                            <div style={styles.widget}>
                                <h4 style={styles.widgetTitle}>Overall Status</h4>
                                <DonutChart completed={taskStats.completedPercentage} inProgress={taskStats.inProgressPercentage} pending={taskStats.pendingPercentage} />
                            </div>
                        </div>
                    </main>
                </div>

                <div style={styles.rightSidebar}>
                    <Calendar />
                    {/* The "Upcoming" section is now the searchable "All Tasks" list */}
                    <div style={styles.allTasksSection}>
                        <h4 style={styles.widgetTitle}>All Tasks</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '400px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                            {filteredTasks.length > 0 ? (
                                filteredTasks.map(task => {
                                    const statusColor = task.status === 'In Progress' ? '#3b82f6' : task.status === 'Completed' ? '#10b981' : '#f59e0b';
                                    return (
                                        <div key={task.id} style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', cursor: 'pointer' }} onClick={() => setSelectedTask(task)}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                    <span style={{ height: '10px', width: '10px', backgroundColor: statusColor, borderRadius: '50%' }} title={task.status}></span>
                                                    <div>
                                                        <p style={{ fontWeight: '600', margin: 0 }}>{task.title}</p>
                                                        {task.dueDate && (
                                                            <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0.25rem 0 0 0' }}>
                                                                Due: {new Date(task.dueDate).toLocaleDateString()}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                                    <button 
                                                        onClick={(e) => { e.stopPropagation(); openEditTaskModal(task); }} 
                                                        onMouseEnter={() => setHoveredEdit(task.id)}
                                                        onMouseLeave={() => setHoveredEdit(null)}
                                                        style={{ 
                                                            background: 'none', 
                                                            border: 'none', 
                                                            cursor: 'pointer', 
                                                            padding: 0,
                                                            color: hoveredEdit === task.id ? '#1d4ed8' : '#64748b',
                                                            transition: 'color 0.2s ease-in-out',
                                                        }}
                                                    >
                                                        <EditIcon />
                                                    </button>
                                                    <button 
                                                        onClick={(e) => { e.stopPropagation(); handleDeleteTask(task.id); }}
                                                        onMouseEnter={() => setHoveredDelete(task.id)}
                                                        onMouseLeave={() => setHoveredDelete(null)}
                                                        style={{ 
                                                            background: 'none', 
                                                            border: 'none', 
                                                            cursor: 'pointer', 
                                                            padding: 0,
                                                            color: hoveredDelete === task.id ? '#b91c1c' : '#64748b',
                                                            transition: 'color 0.2s ease-in-out',
                                                        }}
                                                    >
                                                        <TrashIcon />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <p style={{ color: '#64748b', fontSize: '0.9rem', textAlign: 'center' }}>
                                    {searchTerm ? 'No tasks found.' : 'No tasks yet.'}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {isModalOpen && <AddTaskModal onClose={closeModal} onSave={handleSaveTask} taskToEdit={taskToEdit} />}
            <TaskDetailModal task={selectedTask} onClose={() => setSelectedTask(null)} />
        </div>
    );
}
