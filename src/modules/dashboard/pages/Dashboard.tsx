import JobSiteTable from "../components/JobSiteTable";
import '../styles/dashboard.scss'
import JobStatusCard from "../components/JobStatusCard";
import {useState} from "react";

function Dashboard() {
    const [jobSiteData, setJobSiteData] = useState(null)
    const onRoad = jobSiteData?.filter((e) => e.status === 'onRoad')?.length || 0
    const completed = jobSiteData?.filter((e) => e.status === 'completed')?.length || 0
    const onHold = jobSiteData?.filter((e) => e.status === 'onHold')?.length || 0

    const handleEmit = (data) => {
        setJobSiteData(data);
    };

    return (
        <div className="dashboard">
            <div className="dashboard__header">
                <JobStatusCard color="yellow" text={onRoad + ' On Road'} />
                <JobStatusCard color="green" text={completed + ' Completed'} />
                <JobStatusCard color="red" text={onHold + ' On Hold'} />
            </div>
            <JobSiteTable onEmit={handleEmit} />
        </div>
    )
}

export default Dashboard