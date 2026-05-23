import React, { useState } from 'react'
export default function Textform(props) {
    const [text, setText] = useState(" ");
    const handleOnChange = (event) => {
        setText(event.target.value);
    }
    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
    }
    const handleLoClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
    }
    const handleClearClick = () => {
        let newText = "";
        setText(newText);
    }





    return (
        <div className="mb-3" >
            <h1>{props.heading}</h1>
            <textarea className="form-control" value={text} id="mybox" rows="8" onChange={handleOnChange} style={{ backgroundColor: props.mode === 'dark' ? 'grey' : 'white' }}></textarea>
            <button className="btn btn-primary my-2 mx-1" onClick={handleUpClick}>Convert to UpperCase</button>
            <button className="btn btn-primary my-2 mx-1" onClick={handleLoClick}>Convert to LowerCase</button>
            <button className="btn btn-primary my-2 mx-1" onClick={handleClearClick}>Clear</button>




            <h2>Your text summary</h2>
            <p>{text.split(" ").filter((element) => { return element.length !== 0 }).length} words and {text.length} characters</p>
            <p>{0.008 * text.split(" ").filter((element) => { return element.length !== 0 }).length} minutes to read</p>
            <h2>Preview</h2>
            <p>{text.length > 0 ? text : "Enter something in the textbox above to preview it here"}</p>
        </div>

    )
}
