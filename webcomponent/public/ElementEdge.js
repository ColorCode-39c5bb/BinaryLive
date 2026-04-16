/**
 * @class
 * @classdesc Creates a draggable edge for resizing an element.
 * @param {HTMLElement} edgeContainer 
 * @param {function(number):void} resizeCallback 
 * @returns 
 */
export default function ElementEdge(edgeContainer, resizeCallback){
    const edge = document.createElement("div");
    edge.id = "element-edge";
	edge.addEventListener('mousedown', function(e){
		console.log("mousedown");
		e.preventDefault();
        edge.resize=(e)=>resizeCallback(e.clientX - edge.getBoundingClientRect().x-3);
		document.addEventListener("mousemove", edge.resize);
	});
	document.addEventListener("mouseup", function(e){
		console.log("mouseup");
		document.removeEventListener("mousemove", edge.resize);
	});
	edgeContainer.appendChild(edge);
	//customElements.whenDefined(edgeContainer.tagName.toLowerCase()).then(function(){
    //    edgeContainer.shadowRoot.appendChild(edge);
    //    edgeStyleRule.forEach(r=>edgeContainer.shadowRoot.adoptedStyleSheets[0].insertRule(r));
    //});
    return edge;
}

const edgeStyleRule = [
`#element-edge {
    position: absolute;
    width: 6px;
    top: 0;
    left: -3px;
    bottom: 0;
    cursor: ew-resize;
    background-color: transparent;
    transition: background-color 0.2s ease-in;
}`,
`#element-edge:hover {
    background-color: black;
}`]