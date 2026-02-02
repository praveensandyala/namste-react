import React from "react"
import ReactDOM from 'react-dom/client'
// import { createRoot } from "react-dom/client"
const heading = React.createElement('h1',{id:'heading', xyz:'abc'},'hello from react')

console.log(heading)// object 

const root = ReactDOM.createRoot(document.getElementById('root'))
// root.render(heading)


/**
 *  
 * <div id="parent">
 *      <div id="child">
 *          <h1>hello from nested</h1>
 *      </div>
 * </div>
 
 * 
 * 
 */

const nestheading = React.createElement(
    'div',{id:'heading'},React.createElement(
        'div',{id:'child'},React.createElement(
            'h1',{},'hello from nested react ')))

 root.render(nestheading)

//if we need to give two sibblings then we need to create in a array 

//  * <div id="parent">
//  *      <div id="child">
//  *          <h1>hello from nested</h1>
   //           <h2> hello we are sibling </h2>
//  *      </div>
//  * </div>

const sibling = React.createElement(
    'div',{id:'heading'},React.createElement(
        'div',{id:'child'},[React.createElement(
            'h1',{key:1},'hello from nested react '),
            React.createElement(
            'h2',{key:2},'we are siblingssss'),
        ]))
root.render(sibling)

