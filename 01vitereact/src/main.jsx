import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
    return(
        <>
            <App/>
            <h1>this is from MYAPP </h1>
        </>
    )
}

// const reactElement = {
//     type : 'a', // type of element 
//     props: { 
//         href:'https://google.com',
//         target: '_blank'
//     },// property which is object
//     children: 'Click me to visit google '
// }

// React.createElement demo: the same <a> written without JSX
// const reactElement = React.createElement(
//     'a',                                        // 1st parameter: tag
//     { href: 'https://google.com', target: '_blank' }, // 2nd: props/attributes
//     'Click me to visit google'                  // last: children
// )

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <MyApp />
    </StrictMode>
)
