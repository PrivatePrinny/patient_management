function DataCell(props: { data: string }) {
    return (
        <div className="col-sm-8 px-3 py-2 border-start">
            <span className="text-muted">{props.data}</span>
        </div>
    );
}

export default DataCell;