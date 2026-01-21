function TextCell(props: { text: string }) {
    return (
        <div className="col-sm-4 px-3 py-2 bg-light fw-bold border-end">
            {props.text}
        </div>
    );
}

export default TextCell;