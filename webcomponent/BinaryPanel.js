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
	_this.blockDatasDisplaying=[];
	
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
		span.blockData = null;
		span.addEventListener("mouseenter", function(e){
			if(!this.blockData) return;
			this.blockData.blockElement.style.backgroundColor = "red";
		});
		span.addEventListener("mouseleave", function(e){
			if(!this.blockData) return;
			this.blockData.blockElement.style.backgroundColor = "transparent";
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

BinaryPanel.prototype.render = function(blockData){
	this.blockDatasDisplaying.forEach(bd=>bd.byteSpan.length=0);
	this.blockDatasDisplaying.length=0;
	let renderIndex=0;
	while(true){
		while(blockData.blocks) blockData=blockData.blocks[0];
		blockData.byteSpan.length = 0;
        const data = new Uint8Array(blockData.data);
		for(let i=0; i<blockData.size && renderIndex<16*16; i++,renderIndex++){
			const byteSpan = this.byteSpan[renderIndex];
			byteSpan.textContent = ("00"+data[i].toString(16).toUpperCase()).slice(-2);
			byteSpan.blockData= blockData;
			blockData.byteSpan.push(byteSpan);
		}
		this.blockDatasDisplaying.push(blockData);
		if(renderIndex >= 16*16) return;
		while(true){
			if(blockData.nextBlockData){
				blockData = blockData.nextBlockData;
				break;
			}else if(blockData.parentBlockData){
				blockData = blockData.parentBlockData;
				continue;
			}else{
				for(let i=renderIndex; i<16*16; i++){
					const span = this.byteSpan[i];
					span.textContent = "--";
					span.blockData = null;
				}
				return;
			}
		}
	}
}
