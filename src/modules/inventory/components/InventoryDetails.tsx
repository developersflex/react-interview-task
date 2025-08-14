import '../styles/inventory-details.scss'
import ActionButton from "../../../components/buttons/ActionButton";
import CategoryOption from "./CategoryOption";
import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import emptyBox from '../../../assets/empty-box.png'
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import api from '../../../axios/api'
import Loading from "../../../components/Loading";
import {generateGuid} from '../../../helpers/helpers'
import EditCategoryItemPopup from "../popups/EditCategoryItemPopup";
import SearchInput from '../../../components/fields/SearchInput';

function InventoryDetails() {
    const [activeCode, setActiveCode] = useState(null);
    const [jobsites, setJobsites] = useState([]);
    const [items, setItems] = useState([]);
    const [categoryId, setCategoryId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [rowId, setRowId] = useState(null);
    const [rowData, setRowData] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate()
    const {id} = useParams()

    const truncateText = (text, maxLength = 60) => {
        if (!text || text.length <= maxLength) {
            return text || '';
        }
        return text.substring(0, maxLength) + '...';
    };

    const truncatedBodyTemplate = (rowData, field, maxLength = 60) => {
        const text = rowData[field];
        const truncated = truncateText(text, maxLength);

        return (
            <div
                title={text && text.length > maxLength ? text : ''}
                style={{cursor: text && text.length > maxLength ? 'help' : 'default'}}
            >
                {truncated}
            </div>
        );
    };

    const handleOptionClick = (code, categoryId) => {
        setActiveCode(code);
        getItemByCategory(categoryId);
        setCategoryId(categoryId)
    };

    const goBack = () => {
        navigate('/dashboard')
    }

    const getJobSitesById = () => {
        setLoading(true)
        api.get(`/jobsites/${id}`)
            .then((res) => {
                setJobsites(res.data)
                setLoading(false)
            })
            .catch((err) => {
                setLoading(false)
                console.error(err)
            })
    }

    const getItemByCategory = (categoryId) => {
        setLoading(true)
        api.get(`/inventory/${categoryId}`)
            .then((res) => {
                setItems(res.data)
                setLoading(false)
            })
            .catch((err) => {
                setLoading(false)
                console.error(err)
            })
    }

    useEffect(() => {
        getJobSitesById()
    }, []);

    const onRowSelect = (event) => {
        setRowId(event.data.id)
        setRowData(event.data)
        setIsEditPopupVisible(true);
    };

    const [isEditPopupVisible, setIsEditPopupVisible] = useState(false);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleXClick = () => {
        setSearchTerm('');
        setActiveCode(null);
    };

    const filteredItems = items?.items?.filter((item) => item.item.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="inventory-details">
            {loading && <Loading/>}
            <div className="inventory-details__left-side">
                <div onClick={generateGuid} className="inventory-details__left-side-header">
                    Title
                </div>
                <div className="inventory-details__left-side-body">
                    <div className="options">
                        {jobsites?.category_included?.map((el) => (
                            <CategoryOption
                                key={el.id}
                                text={el.name}
                                code={el.code}
                                isActive={activeCode === el.code}
                                onClick={() => handleOptionClick(el.code, el.id)}
                            />
                        ))}
                    </div>
                    <div className="action-buttons">
                        <ActionButton color="blue" name="Go Back" icon="pi pi-arrow-left" onClick={goBack}/>
                    </div>
                </div>
            </div>
            <div className="inventory-details__right-side">
                <div className="inventory-details__right-side-header">
                    <div className="inventory-details__right-side-header-title">
                        <p>Data Grid</p>
                    </div>
                    <div className="inventory-details__right-side-header-search">
                        <SearchInput placeholder="Search" value={searchTerm} onChange={handleSearch}/>
                        {activeCode && (
                            <span onClick={handleXClick}>
                                <i className="pi pi-times"></i>
                            </span>
                        )}
                    </div>
                </div>
                <div className="inventory-details__right-side-body">
                    {activeCode ? <DataTable value={filteredItems}
                                             stripedRows selectionMode="single"
                                             onRowSelect={onRowSelect}
                                             className="inventory-table">
                        <Column field="nr" header="Nr."></Column>
                        <Column field="item" header="Item"></Column>
                        <Column field="quantity" header="Quantity"></Column>
                        <Column
                            field="description"
                            header="Description"
                            body={(rowData) => truncatedBodyTemplate(rowData, 'description', 60)}
                        ></Column>
                        <Column
                            field="note"
                            header="Notes"
                            body={(rowData) => truncatedBodyTemplate(rowData, 'note', 60)}
                        ></Column>
                    </DataTable> : <div className="no-service">
                        <img src={emptyBox}/>
                        <div className="no-service__text">
                            <p className="no-service__text--title">No Service Selected</p>
                            <p className="no-service__text--subtitle">Please select a service on your left to
                                proceed.</p>
                        </div>
                    </div>}
                </div>
            </div>

            {isEditPopupVisible && (
                <EditCategoryItemPopup
                    visible={isEditPopupVisible}
                    onItemUpdated={() => getItemByCategory(categoryId)}
                    onHide={() => {
                        setIsEditPopupVisible(false);
                    }}
                    data={{
                        inventoryId: items?.id,
                        inventoryItems: items,
                        name: activeCode,
                        rowId: rowId,
                        rowData: rowData
                    }}
                />
            )}
        </div>
    )
}

export default InventoryDetails