import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	BinaryPanel.template = templateDocument.getElementById("binary-panel");
	customElements.define("binary-panel", BinaryPanel);
});
export default function BinaryPanel(){
	const _this = Reflect.construct(HTMLElement, [], BinaryPanel);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
	_this.byteSpan = [];
	_this.fieldDatasDisplaying=[];
	
	const fragment = BinaryPanel.template.content.cloneNode(true);
	//一系列初始化操作

	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(BinaryPanel.prototype, HTMLElement.prototype);
Object.defineProperty(BinaryPanel.prototype, "observedAttributes", {get: function() {return ["address"]}});
BinaryPanel.prototype.connectedCallback = function(){
	for(let i=0; i<16*16; i++){
		const span = document.createElement("span");
		span.textContent = "--";
		span.fieldData = null;
		span.addEventListener("mouseenter", function(e){
			if(!this.fieldData) return;
			this.fieldData.fieldElement.style.backgroundColor = "red";
		});
		span.addEventListener("mouseleave", function(e){
			if(!this.fieldData) return;
			this.fieldData.fieldElement.style.backgroundColor = "transparent";
		});

		this.byteSpan.push(span);
		this.shadowRoot.appendChild(span);
	}
	const xDiv = this.shadowRoot.querySelector("#x"), yDiv = this.shadowRoot.querySelector("#y");
	for(let i=0; i<16; i++){
		let span = document.createElement("span");
		span.textContent = i.toString(16).toUpperCase();
		xDiv.appendChild(span);
		span = document.createElement("span");
		span.textContent = i.toString(16).toUpperCase();
		yDiv.appendChild(span);
	}
}
BinaryPanel.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
BinaryPanel.prototype.disconnectedCallback = function(){
	
}
BinaryPanel.prototype.adoptedCallback = function(){
	
}

BinaryPanel.prototype.render = function(fieldData){
	this.fieldDatasDisplaying.forEach(fd=>fd.byteSpan.length=0);
	this.fieldDatasDisplaying.length=0;
	let renderIndex=0;
	while(true){
		while(fieldData.children) fieldData=fieldData.children[0];
		fieldData.byteSpan.length = 0;
        const data = new Uint8Array(fieldData.data);
		for(let i=0; i<fieldData.size && renderIndex<16*16; i++,renderIndex++){
			const byteSpan = this.byteSpan[renderIndex];
			const dataToRender = data[i]==undefined?"--":data[i];
			byteSpan.textContent = ("00"+dataToRender.toString(16).toUpperCase()).slice(-2);
			byteSpan.fieldData= fieldData;
			fieldData.byteSpan.push(byteSpan);
		}
		this.fieldDatasDisplaying.push(fieldData);
		if(renderIndex >= 16*16) return;
		while(true){
			if(fieldData.nextFieldData){
				fieldData = fieldData.nextFieldData;
				break;
			}else if(fieldData.parentFieldData){
				fieldData = fieldData.parentFieldData;
				continue;
			}else{
				for(let i=renderIndex; i<16*16; i++){
					const span = this.byteSpan[i];
					span.textContent = "--";
					span.fieldData = null;
				}
				return;
			}
		}
	}
}
