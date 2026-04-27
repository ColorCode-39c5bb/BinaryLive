import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	FieldElement.template = templateDocument.getElementById("field-element");
	customElements.define("field-element", FieldElement);
});
export default function FieldElement(){
	const _this = Reflect.construct(HTMLElement, [], FieldElement);
	_this.fieldData = null;
	_this.folded = 1;
	
	const fragment = FieldElement.template.content.cloneNode(true);
	//一系列初始化操作
	_this.nameSpan = fragment.querySelector("#field-name");

	_this.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(FieldElement.prototype, HTMLElement.prototype);
Object.defineProperty(FieldElement.prototype, "observedAttributes", {get: function() {return ["value"]}});
FieldElement.prototype.connectedCallback = function(){
	this.nameSpan.addEventListener("click", (e)=>{
		console.log("click");
		if(!this.fieldData.children) return;
		this.folded = (this.folded+1)%2;
		this.fieldData.children.forEach(fd=>fd.fieldElement.style.display = ["block", "none"][this.folded]);
	});
	this.nameSpan.addEventListener("dblclick", (e)=>{
		if(!this.fieldData.data) return;
		console.log("dblclick to render");
		FieldElement.binaryPanel.render(this.fieldData, 0);
	});
	this.nameSpan.addEventListener("contextmenu", (e)=>{
		e.preventDefault();
		FieldElement.contextMenu.style.display = "block";
		FieldElement.contextMenu.style.left = e.clientX+"px";
		FieldElement.contextMenu.style.top = e.clientY+"px";
		FieldElement.contextMenu.render(this.fieldData);
	});
	this.nameSpan.addEventListener("mouseenter", (e)=>{
		this.fieldData.byteSpan.forEach(span=>span.style.backgroundColor = "red");
	});
	this.nameSpan.addEventListener("mouseleave", (e)=>{
		this.fieldData.byteSpan.forEach(span=>span.style.backgroundColor = "transparent");
	});

}
FieldElement.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
FieldElement.prototype.disconnectedCallback = function(){
	
}
FieldElement.prototype.adoptedCallback = function(){
	
}

FieldElement.prototype.render = function(fieldData){
	let children = fieldData.children;
	if(children){
		let dataCount = 0;
		for(dataCount=0; dataCount<children.length; dataCount++){
			if(children[dataCount].fieldElement){
				children[dataCount].fieldElement.render(children[dataCount]);
			}else{
				const fieldElement = new FieldElement();
				children[dataCount].fieldElement = fieldElement;
				fieldElement.render(children[dataCount]);
				fieldElement.style.display = ["block", "none"][this.folded];
				this.appendChild(fieldElement);
			}
		}
		children = this.querySelectorAll(":scope > field-element");
		for(; dataCount<children.length; dataCount++){
			children[dataCount].remove();
		}
	};
	this.fieldData = fieldData;
	this.fieldData.fieldElement = this;
	this.nameSpan.textContent = fieldData.name;
}