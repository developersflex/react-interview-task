import '../styles/category-option.scss'

function CategoryOption({ text, code, isActive, onClick }) {
    const activeClass = isActive ? 'active' : '';

    return (
        <div
            className={`category-option ${code} ${activeClass}`}
            onClick={() => onClick(code)}
        >
            <span></span>
            <p>{text}</p>
            <span>
                {isActive && <i className="pi pi-check"></i>}
            </span>
        </div>
    )
}

export default CategoryOption