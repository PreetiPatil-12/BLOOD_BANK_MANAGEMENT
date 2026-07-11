function StatusBadge({ status }) {

    const badgeClass =
        status === "Active" ||
        status === "Available" ||
        status === "Approved"
            ? "badge badge-success"
            : status === "Pending"
            ? "badge badge-warning"
            : "badge badge-danger";

    return (

        <span className={badgeClass}>
            {status}
        </span>

    );

}

export default StatusBadge;