import React, {useState} from 'react';



export default function TextForm(props) {

    const [text, setText] = useState("");

    const handleUpClick = ()=>{
        // console.log("Uppercase was clicked" + text);
        let newText = text.toUpperCase(); 
        setText(newText)
        // props.showAlert("Converted to UpperCase!", "success")
    }
    const handleLowClick = ()=>{
        // console.log("Lowercase was clicked" + text);
        let newText = text.toLowerCase(); 
        setText(newText)
       // props.showAlert("Converted to LowerCase!", "success")
    }
     const handleSenClick = ()=>{
        // console.log("SentenceCase was clicked" + text);
        let newText = text.toLowerCase().replace(/(^\s*\w|[.?!]\s*\w)/g, function(match) {
            return match.toUpperCase();
        });
        setText(newText);
        // props.showAlert("Converted to SentenceCase!", "success")
    }
    const handleCapitalized = ()=>{
        // console.log("CapitalizedCase was clicked" + text);
        let newText = text.split(" ").map(word => {
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        }).join(" ");
        setText(newText);
        // props.showAlert("Converted to Capitalized!", "success")
    }
    const handleTitleClick = () => {
        if (text.length === 0) return;

        // List of minor words that should usually remain lowercase
        const minorWords = ['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'from', 'by', 'in', 'of'];
        
        // Split the text into an array of lowercase words
        let words = text.toLowerCase().split(' ');
        
        let newText = words.map((word, index) => {
            // Capitalize if it's the first word, the last word, or NOT a minor word
            if (index === 0 || index === words.length - 1 || !minorWords.includes(word)) {
                return word.charAt(0).toUpperCase() + word.slice(1);
            } else {
                // Leave it lowercase if it's a middle minor word
                return word;
            }
        }).join(' ');   
        setText(newText);
        // props.showAlert("Converted to Title Case!", "success")
    }
     const handleClearClick = ()=>{
        // console.log("Clear was clicked" + text);
        let newText = (''); 
        setText(newText)
        // props.showAlert("All clear!", "success")
    }
    const handleExtraSpace = ()=>{
        // console.log("EtraSpace was clicked" + text);
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "))
        // props.showAlert("Extra Space removed!", "success")
    }

    const handleOnChange = (event)=>{
        // console.log("On change");
        setText(event.target.value)
    }


    return (
        <>
        <div className='container' style={{color: props.mode==='dark'?'white':'#002441'}}>
            <h1>{props.heading}</h1>
            <div className="mb-3">
                <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white',
                     color: props.mode==='dark'?'white':'#002441' }} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary mx-2 my-2 " onClick={handleUpClick} > Upper Case</button>
            <button className="btn btn-primary mx-2 my-2 " onClick={handleLowClick}> Lower Case</button>
            <button className="btn btn-primary mx-2 my-2 " onClick={handleSenClick}> Sentence Case</button>
            <button className="btn btn-primary mx-2 my-2 " onClick={handleCapitalized}> Capitalized Case</button>
            <button className="btn btn-primary mx-2 my-2 " onClick={handleTitleClick}> Title Case</button>
            <button className="btn btn-primary mx-2 my-2 " onClick={handleExtraSpace}> Remove Extra Space</button>
            <button className="btn btn-primary mx-2 my-2 " onClick={handleClearClick}> Clear Text</button>
        </div>

        <div className="container my-3" style={{color: props.mode==='dark'?'white':'#002441'}}>
            <h2>Your Text Summary</h2>
            <p> {text.split(/\s+/).filter((element) => {return element.length !== 0}).length} Words and {text.length} Characters</p>
            <p> {0.008 * text.split(" ").length} Minutes to Read </p>
            <h3>Preview</h3>
            <p>{text.length>0?text:"Enter something to above text box to preview it here."}</p>

        </div>
        </>
    )
}
