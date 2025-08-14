import '../styles/job-site-table.scss'
import {DataTable} from 'primereact/datatable';
import {Column} from 'primereact/column';
import JobStatusBadge from "./JobStatusBadge";
import ActionButton from "../../../components/buttons/ActionButton";
import CreateJobSitePopup from "../popups/CreateJobSitePopup";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import api from '../../../axios/api'
import {Skeleton} from "primereact/skeleton";
import CustomizedInput from '../../../components/fields/CustomizedInput';
import SearchInput from '../../../components/fields/SearchInput';

function JobSiteTable({onEmit}) {
    const navigate = useNavigate()
    const [jobsites, setJobsites] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const statusData = {
        completed: {
            color: 'green',
            text: 'Completed'
        },
        onHold: {
            color: 'red',
            text: 'On Hold'
        },
        onRoad: {
            color: 'yellow',
            text: 'On Road'
        },
        inProgress: {
            color: 'lightgreen',
            text: 'In Progress'
        }
    };

    const sendDataToParent = (data) => {
        onEmit(data)
    }

    const goToInventory = (id) => {
        navigate(`/inventory/${id}`)
    }

    const convertColors = (param) => {
        return statusData[param] ? statusData[param].color : null;
    };

    const convertTexts = (param) => {
        return statusData[param] ? statusData[param].text : null;
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const filteredJobsites = jobsites.filter(jobsite =>
        jobsite.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        convertTexts(jobsite.status).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const nameBodyTemplate = (rowData) => {
        return loading ? (
            <div style={{padding: '10px'}}>
                <Skeleton/>
            </div>
        ) : (
            <p className="navigation-column" onClick={() => goToInventory(rowData.id)}>{rowData.name}</p>
        );
    };

    const statusBodyTemplate = (rowData) => {
        return loading ? (
            <div style={{textAlign: 'center', width: '100%', padding: '10px'}}>
                <Skeleton/>
            </div>
        ) : (
            <div style={{textAlign: 'center', width: '100%'}}>
                <JobStatusBadge text={convertTexts(rowData.status)} color={convertColors(rowData.status)}/>
            </div>
        );
    };

    const skeletonData = Array.from({length: 8})

    const getJobSites = () => {
        setLoading(true)
        api.get("/jobsites")
            .then((res) => {
                sendDataToParent(res.data)
                setJobsites(res.data)
                setLoading(false)
            })
            .catch((err) => {
                setLoading(false)
                console.error(err)
            })
    }

    useEffect(() => {
        getJobSites()
    }, []);

    return (
        <div className="job-table__container">
            <div className="job-table__header">
                <p>Title</p>
            </div>

            <div className="job-table__actions">
                <div className="job-table__actions--info">
                    <span>
                        <i className="pi pi-info-circle"></i>
                    </span>
                    <p>
                        Informative piece of text that can be used regarding this modal.
                    </p>
                </div>
                <div className="job-table__actions--search">
                    <SearchInput
                        icon="pi pi-search"
                        placeholder="Search"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                    <CreateJobSitePopup
                        trigger={<ActionButton name="Create" icon="pi pi-plus" color="green"/>}
                        data={{}}
                        onJobSiteCreated={getJobSites}
                    />
                </div>

            </div>

            <DataTable value={loading ? skeletonData : filteredJobsites} tableStyle={{minWidth: '50rem'}}
                       className="job-table"
                       stripedRows>
                <Column header="Jobsite Name" bodyStyle={{textAlign: 'center'}}
                        body={nameBodyTemplate}></Column>
                <Column field="status" header="Status"
                        body={statusBodyTemplate}
                        bodyStyle={{textAlign: 'center'}}></Column>
            </DataTable>
        </div>
    )
}

export default JobSiteTable