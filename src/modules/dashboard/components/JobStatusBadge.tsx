import '../styles/job-status-badge.scss'

const colorMap = {
    red: {
        background: 'rgba(254, 76, 74, 1)',
    },
    green: {
        background: 'rgba(122, 193, 77, 1)'
    },
    yellow: {
        background: 'rgba(236, 222, 124, 1)'
    },
    lightGreen: {
        background: 'rgba(179, 217, 155, 1)'
    }
};
function JobStatusCard({text, color}) {
    const { background } = colorMap[color] || colorMap.lightGreen;
    return (
        <div className="status-badge" style={{backgroundColor: background}}>
            <p>{text}</p>
        </div>
    )
}

export default JobStatusCard