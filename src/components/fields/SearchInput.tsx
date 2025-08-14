import { InputText } from "primereact/inputtext";
import "../../styles/search-input.scss";

function SearchInput({ placeholder, ...props }) {
    return (
        <div className="search-input">
            <span className="search-input__icon">
                <i className="pi pi-search"></i>
            </span>
            <InputText className="search-input__input" type="text" placeholder={placeholder} {...props} />
        </div>
    )
}

export default SearchInput;