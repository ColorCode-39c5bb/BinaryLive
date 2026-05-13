import templatePromise from "../template.js";
import FieldElement from "./FieldElement.js";
templatePromise.then((templateDocument)=>{
	ContextMenu.template = templateDocument.getElementById("context-menu");
	customElements.define("context-menu", ContextMenu);
});
export default function ContextMenu(){
	const _this = Reflect.construct(HTMLElement, [], ContextMenu);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
	_this.targetFieldData = null;
	
	const fragment = ContextMenu.template.content.cloneNode(true);
	_this.addBtn = fragment.querySelector("#add");
	_this.changeBtn = fragment.querySelector("#change");
	_this.jumpBtn = fragment.querySelector("#jump");
	//一系列初始化操作
	
	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(ContextMenu.prototype, HTMLElement.prototype);
Object.defineProperty(ContextMenu.prototype, "observedAttributes", {get: function() {return ["value"]}});
ContextMenu.prototype.connectedCallback = function(){
	document.addEventListener("click", (e)=>{
		if(!this.contains(e.target)) this.style.display = "none";
	});
	this.addBtn.addEventListener("click", (e)=>{
		FieldElement.editBox.vHandler = (rawFieldData)=>{
			this.targetFieldData.pushChild(rawFieldData);
		};
		FieldElement.editBox.style.display = "block";
		this.style.display = "none";
	});
	this.changeBtn.addEventListener("click", (e)=>{
		FieldElement.editBox.vHandler = (rawFieldData)=>{
			this.targetFieldData.changeThis(rawFieldData);
		};
		FieldElement.editBox.style.display = "block";
		this.style.display = "none";
	});
	this.jumpBtn.addEventListener("click", (e)=>{
		//FieldElement.binaryPanel.render( , 0);
		this.style.display = "none";
	});
}
ContextMenu.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
ContextMenu.prototype.disconnectedCallback = function(){
	
}
ContextMenu.prototype.adoptedCallback = function(){
	
}

ContextMenu.prototype.render = function(targetFieldData){
	this.targetFieldData = targetFieldData;
	this.addBtn.style.display = targetFieldData.resizeable?"block":"none";
	this.changeBtn.style.display = targetFieldData.writable?"block":"none";
	this.jumpBtn.style.display = targetFieldData.addressable?"block":"none";
	this.style.display = "fixed";
}
