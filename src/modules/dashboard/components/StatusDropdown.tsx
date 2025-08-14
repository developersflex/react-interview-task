import { Dropdown } from "primereact/dropdown";
import '../styles/status-dropdown.scss';

function StatusDropdown({value, onChange, ...props}) {
    const statuses = [
        { name: 'Completed', code: 'completed', color: '#7AC14D', className: 'status-option-completed' },
        { name: 'In Progress', code: 'inProgress', color: '#B3D99B', className: 'status-option-inProgress' },
        { name: 'On Hold', code: 'onHold', color: '#FE4C4A', className: 'status-option-onHold' },
        { name: 'On Road', code: 'onRoad', color: '#ECDE7C', className: 'status-option-onRoad' }
    ];

    const statusOptionTemplate = (option) => {
        return (
            <div className={`status-option status-option-${option.code}`}>
                <span className="status-option__name">{option.name}</span>
            </div>
        );
    };

    const selectedStatusTemplate = (option, props) => {
        if (option) {
            return (
                <div className="status-option">
                    <span className="status-dot" style={{ backgroundColor: option.color }}></span>
                    <span>{option.name}</span>
                </div>
            );
        }
        return <span>{props.placeholder}</span>;
    };

    return (
        <Dropdown
            value={statuses.find(option => option.code === value)}
            onChange={(e) => onChange(e.value.code)}
            options={statuses}
            optionLabel="name"
            placeholder="Select one"
            className="status-dropdown"
            valueTemplate={selectedStatusTemplate}
            itemTemplate={statusOptionTemplate}
            optionClassName={(option) => option.className}
            {...props}
        />

    );
}

export default StatusDropdown;
