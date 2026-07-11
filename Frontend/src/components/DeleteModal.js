import Button from "./Button";

function DeleteModal({

    isOpen,

    title = "Delete Record",

    message = "Are you sure?",

    onConfirm,

    onCancel

}) {

    if (!isOpen) return null;

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>{title}</h2>

                <p>{message}</p>

                <div className="modal-buttons">

                    <Button
                        text="Delete"
                        className="btn-danger"
                        onClick={onConfirm}
                    />

                    <Button
                        text="Cancel"
                        className="btn-secondary"
                        onClick={onCancel}
                    />

                </div>

            </div>

        </div>

    );

}

export default DeleteModal;