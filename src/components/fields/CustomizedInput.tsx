import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import "../../styles/customized-input.scss";

function CustomizedInput({ type, placeholder, ...props }) {
    return (
        <>
            {type === 'input' ? (
                <InputText className="customized-input" placeholder={placeholder} {...props} />
            ) : (
                <InputTextarea className="customized-textarea" autoResize placeholder={placeholder} {...props} />
            )}
        </>
    );
}

export default CustomizedInput;
