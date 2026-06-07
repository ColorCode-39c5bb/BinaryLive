import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	Dialog.template = templateDocument.getElementById("dialog-default");
	customElements.define("dialog-default", Dialog);
});
export default function Dialog(){
	const _this = Reflect.construct(HTMLElement, [], Dialog);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
	_this.vHandler = null;
	
	const fragment = Dialog.template.content.cloneNode(true);
	//一系列初始化操作
	_this.element_x = fragment.querySelector("#x");
	_this.element_form = fragment.querySelector("form");
	
	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(Dialog.prototype, HTMLElement.prototype);
Object.defineProperty(Dialog.prototype, "observedAttributes", {get: function() {return ["value"]}});
Dialog.prototype.connectedCallback = function(){
	this.element_x.addEventListener("click", ()=>{
		this.style.display = "none";
	});
	this.element_form.addEventListener("submit", (e)=>{
		e.preventDefault();
		this.vHandler(new FormData(e.target));
		this.vHandler = null;
		this.style.display = "none";
	});
}
Dialog.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
Dialog.prototype.disconnectedCallback = function(){
	
}
Dialog.prototype.adoptedCallback = function(){
	
}
Dialog.prototype.render = function(innerHTML){
	this.element_form.innerHTML = innerHTML;
}