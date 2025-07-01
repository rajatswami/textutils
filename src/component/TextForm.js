import React,{useState} from 'react'
export default function TextForm(props) {
  const[text,setText]= useState('');
 

  const handleUpClick = ()=>{ 
   console.log("uppercase was clicked"+ text);
    let newText = text.toUpperCase();
   setText(newText);
   props.showAlert("Converted to uppercase","success");
  }

  const handleDownClick = ()=>{
    //console.log("lowercase was clicked"+ text);
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to lowercse","success");
  }
  const handleClearClick = ()=>{
    //console.log("lowercase was clicked"+ text);
    let newText =('');
    setText(newText);
    props.showAlert("Text is Cleared ","success")
  }
  const handleBackspaceClick = ()=>{
    //console.log("lowercase was clicked"+ text);
    let newText =text.slice(0,-1);
    setText(newText);
  }
  const handleCopyClick = ()=>{
    //console.log("lowercase was clicked"+ text);
    navigator.clipboard.writeText(text);
    alert("Text copied to clipboard!");
  }
  const speak=()=>{
    let msg=new SpeechSynthesisUtterance();
    msg.text=text;
    window.speechSynthesis.speak(msg);
  }
  

  const handleOnChange =()=>{
    //console.log("on change");
    setText(event.target.value);
  }

 return (
  <React.Fragment>
   <div className="container" style={{color: props.mode==='dark'?'white':'black'}}>
   <h3>{props.heading} </h3>
    <div className="mb-3">
     
      <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode==='dark'?'grey':'white',color: props.mode==='dark'?'white':'black'}}id="myBox" rows="9" ></textarea>
    </div>
    <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button> 
    <button className="btn btn-primary mx-2" onClick={handleDownClick}>Convert to lowercase</button>
    <button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear Text</button>
    <button className="btn btn-primary mx-2" onClick={handleBackspaceClick}>Back space</button>
    <button className="btn btn-primary mx-2" onClick={handleCopyClick}>Copy</button>
    <button className="btn btn-warning mx-2" onClick={speak}>Speak</button>
    
    
    </div>
    <div className="container my-3" style={{color: props.mode==='dark'?'white':'black'}}>
      <h1>Your Text Summary</h1>
      <p> {text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008*text.split(" ").length}Minutes read</p>
      <h>Preview</h>
      <p>{text.length>0?text:"enter something in the text box to preview here"}</p>
    </div>
    </React.Fragment>
  )
}
