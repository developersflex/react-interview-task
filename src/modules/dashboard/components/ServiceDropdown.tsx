import '../styles/service-dropdown.scss';
import {MultiSelect} from "primereact/multiselect";
import {generateGuid} from '../../../helpers/helpers'

function ServiceDropdown({value = [], onChange, ...props}) {
    const services = [
        {name: 'Sidewalk Shed', code: 'shed', className: 'category-shed', color: '#67AA3C'},
        {name: 'Scaffold', code: 'scaffold', className: 'category-scaffold', color: '#EFD652'},
        {name: 'Shoring', code: 'shoring', className: 'category-shoring', color: '#9640BE'}
    ];

    const multiSelectValue = services.filter(service => value.some((s) => s.code === service.code));

    const handleMultiSelectChange = (e) => {
        const newCodes = e.value.map(service => (
            {
                id: generateGuid(),
                name: service.name,
                code: service.code
            }
        ));
        onChange(newCodes);
    };

    const handleChipRemove = (codeToRemove) => {
        const newValue = multiSelectValue.filter(code => code !== codeToRemove);
        onChange(newValue);
    };

    const serviceOptionTemplate = (option) => {
        return (
            <div className={`service-option service-option-${option.code}`}>
                <div className="service-option__name">{option.name}</div>
                {multiSelectValue?.some((s) => s.name === option.name) && <div>
                    <i className="pi pi-check"></i>
                </div>}
            </div>
        );
    };

    return (
        <div className="service-container">
            <MultiSelect
                value={multiSelectValue}
                onChange={handleMultiSelectChange}
                options={services}
                optionLabel="name"
                placeholder="Select"
                className="service-dropdown"
                itemTemplate={serviceOptionTemplate}
                optionClassName={(option) => option.className}
                {...props}
            />

            <div className="services">
                {multiSelectValue?.map((item, index) => (
                    <div className="service" key={index}>
                        <span
                            className="service-dot"
                            style={{backgroundColor: item.color}}
                        ></span>
                        <span className="service-name">{item.name}</span>
                        <span
                            className="service-close"
                            onClick={
                                () => handleChipRemove(item)
                            }
                        >
                            <i className="pi pi-times"></i>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ServiceDropdown;
