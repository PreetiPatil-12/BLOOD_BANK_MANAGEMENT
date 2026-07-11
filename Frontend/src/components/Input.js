function Input({
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder = "",
    required = false
}) {
    return (
        <div className="form-group">

            <label>{label}</label>

            <input
                type={type}
                name={name}
                value={value}
                placeholder={placeholder}
                required={required}
                onChange={onChange}
            />

        </div>
    );
}

export default Input;