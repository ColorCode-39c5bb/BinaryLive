import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	FieldElement.template = templateDocument.getElementById("field-element");
	customElements.define("field-element", FieldElement);
});
export default function FieldElement(){
	const _this = Reflect.construct(HTMLElement, [], FieldElement);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
	_this.fieldData = null;
	
	const fragment = FieldElement.template.content.cloneNode(true);
	//一系列初始化操作
	_this.addBtn = fragment.querySelector("#add");
	_this.nameSpan = fragment.querySelector("#field-name");

	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(FieldElement.prototype, HTMLElement.prototype);
Object.defineProperty(FieldElement.prototype, "observedAttributes", {get: function() {return ["value"]}});
FieldElement.prototype.connectedCallback = function(){
	this.addBtn.addEventListener("click", (e)=>{
		FieldElement.editBox.targetFieldData = this.fieldData;
		FieldElement.editBox.style.display = "block";
	});
	
	let unfolded = 0;
	this.nameSpan.addEventListener("click", (e)=>{
		console.log("click", this.fieldData);
		e.stopPropagation();
		if(!this.fieldData.children) return;
		this.fieldData.children.forEach(fd=>fd.fieldElement.style.display = ["block", "none"][unfolded]);
		unfolded = (unfolded+1)%2;
	});
	this.nameSpan.addEventListener("dblclick", (e)=>{
		if(!this.fieldData.data) return;
		console.log("dblclick to render");
		FieldElement.binaryPanel.render(this.fieldData);
	});
	this.addEventListener("mouseenter", function(e){
		this.fieldData.byteSpan.forEach(span=>span.style.backgroundColor = "red");
	});
	this.addEventListener("mouseleave", function(e){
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
	const children = fieldData.children;
	if(children){
		let dataCount = 0;
		for(dataCount=0; dataCount<children.length; dataCount++){
			if(children[dataCount].fieldElement){
				children[dataCount].fieldElement.render(children[dataCount]);
			}else{
				const fieldElement = new FieldElement();
				children[dataCount].fieldElement = fieldElement;
				fieldElement.render(children[dataCount]);
				fieldElement.style.display = "none";
				this.shadowRoot.appendChild(fieldElement);
			}
		}
		for(; dataCount<this.children.length; dataCount++){
			this.children[dataCount].remove();
		}
	};
	this.fieldData = fieldData;
	this.fieldData.fieldElement = this;
	this.nameSpan.textContent = fieldData.name;
	this.addBtn.style.display = this.fieldData.resizeable?"block":"none";
}