import Button from "./Button";
import EmptyState from "./EmptyState";

function DataTable({

    columns = [],

    data = [],

    idField,

    onEdit,

    onDelete

}) {

    if (data.length === 0)
        return <EmptyState />;

    return (

        <table>

            <thead>

                <tr>

                    {
                        columns.map((column) => (

                            <th key={column.key}>
                                {column.label}
                            </th>

                        ))
                    }

                    <th width="170">Actions</th>

                </tr>

            </thead>

            <tbody>

                {

                    data.map((row) => (

                        <tr key={row[idField]}>

                            {

                                columns.map((column) => (

                                    <td key={column.key}>

                                        {
                                            column.render
                                                ? column.render(row)
                                                : row[column.key]
                                        }

                                    </td>

                                ))

                            }

                            <td>

                                <Button
                                    text="Edit"
                                    className="btn-warning"
                                    onClick={() => onEdit(row[idField])}
                                />

                                {" "}

                                <Button
                                    text="Delete"
                                    className="btn-danger"
                                    onClick={() => onDelete(row[idField])}
                                />

                            </td>

                        </tr>

                    ))

                }

            </tbody>

        </table>

    );

}

export default DataTable;