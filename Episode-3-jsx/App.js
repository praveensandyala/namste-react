import React from "react"
import ReactDOM from 'react-dom/client'


const JsxHeading =()=> (
  <h1 className="head" tabIndex="5">
    Namaste React using JSX 🚀
  </h1>
);

const heading3 = 100; // we can render variable or any js code in jsx

const Heading2 = ()=> (
    // 3 ways to call a function 
    <div> 
        <JsxHeading/>
        <JsxHeading></JsxHeading>
        {JsxHeading()}
        {heading3}
        <h2 className="hello">you are calling nested inside it</h2>
    </div>
    
)


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Heading2/>);