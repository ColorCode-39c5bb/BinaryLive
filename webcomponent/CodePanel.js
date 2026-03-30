import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	CodePanel.template = templateDocument.getElementById("code-panel");
	customElements.define("code-panel", CodePanel);
});
export default function CodePanel(){
	const instance = Reflect.construct(HTMLElement, [], CodePanel);
	instance.attachShadow({mode: "open"});
	instance.initShadowStyle();
	
	const fragment = CodePanel.template.content.cloneNode(true);
	//一系列初始化操作
	
	instance.shadowRoot.appendChild(fragment);
	return instance;
}
Object.setPrototypeOf(CodePanel.prototype, HTMLElement.prototype);
Object.defineProperty(CodePanel.prototype, "observedAttributes", {get: function() {return ["value"]}});
CodePanel.prototype.connectedCallback = function(){
	
}
CodePanel.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
CodePanel.prototype.disconnectedCallback = function(){
	
}
CodePanel.prototype.adoptedCallback = function(){
	
}