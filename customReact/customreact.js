// Builds a DOM node from a plain object description of an element.
function createDomNode(reactElement) {
    const domElement = document.createElement(reactElement.type) // creating DOM Element <a>

    // set every prop as an attribute ('href', 'target', ...)
    for (const prop in reactElement.props) {
        if (prop === 'children') continue
        domElement.setAttribute(prop, reactElement.props[prop])
    }

    const children = reactElement.children

    if (Array.isArray(children)) {
        // nested elements are built by calling this same function again
        children.forEach((child) => {
            domElement.appendChild(
                typeof child === 'string' ? document.createTextNode(child) : createDomNode(child)
            )
        })
    } else if (children != null) {
        // textContent instead of innerHTML: the text is inserted as text,
        // so it can never be parsed as HTML markup
        domElement.textContent = children
    }

    return domElement
}

// container for where to be injected
function customRender(reactElement, container) {
    container.appendChild(createDomNode(reactElement))
}

const reactElement = {
    type: 'a', // type of element
    props: {
        href: 'https://google.com',
        target: '_blank'
    }, // property which is object
    children: 'Click me to visit google '
}

// nested example: a <div> holding an <h1> and a plain text child
const nestedElement = {
    type: 'div',
    props: { style: 'margin-top: 16px' },
    children: [
        { type: 'h1', props: {}, children: 'A nested child' },
        ' and this text was added as a text node'
    ]
}

const mainContainer = document.querySelector('#root')

customRender(reactElement, mainContainer)
customRender(nestedElement, mainContainer)
// render method(add/inject) reactElement into the root i.e mainContainer
