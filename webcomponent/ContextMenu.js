import templatePromise from "../template.js";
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
		ContextMenu.editBox.vHandler = (rawFieldData)=>{
			if(!rawFieldData.src.code){
				this.targetFieldData.name = rawFieldData.name || "NamelessField";
				this.targetFieldData.fieldElement.nameSpan.textContent = this.targetFieldData.name;
				return;
			}
			parse(rawFieldData.src).then(data=>{
				rawFieldData.data = data;
				this.targetFieldData.pushChild(rawFieldData);
			});
		};
		this.style.display = "none";
		ContextMenu.editBox.render({name: this.targetFieldData.name+"-new-child"});
	});
	this.changeBtn.addEventListener("click", (e)=>{
		ContextMenu.editBox.vHandler = (rawFieldData)=>{
			if(!rawFieldData.src.code){
				this.targetFieldData.name = rawFieldData.name || "NamelessField";
				this.targetFieldData.fieldElement.nameSpan.textContent = this.targetFieldData.name;
				return;
			}
			parse(rawFieldData.src).then(data=>{
				rawFieldData.data = data;
				this.targetFieldData.changeThis(rawFieldData);
				ContextMenu.binaryPanel.render(this.targetFieldData, 0);
			});
		};
		this.style.display = "none";
		ContextMenu.editBox.render(this.targetFieldData);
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



/**
 * @returns Promise
 */
function parse(src){
    switch(src.type){
        case "C":
            return ContextMenu.gcccompiler.compile(src.code);
            break;
        case "Hex":
            // 从 textarea 中读取 hex 字符串，允许包含空白和可选的 0x 前缀
            let hex = (src.code || "").replace(/\s+/g, "");
            if(hex.startsWith("0x") || hex.startsWith("0X")) hex = hex.slice(2);
            if(hex.length === 0) return Promise.resolve(new ArrayBuffer(0));
            if(hex.length % 2 === 1) hex = "0" + hex; // 奇数长度时在前面补 0

            const len = hex.length / 2;
            const bytes = new Uint8Array(len);
            for(let i = 0; i < len; i++) {
                bytes[i] = parseInt(hex.substr(i*2, 2), 16);
            }
            return Promise.resolve(bytes.buffer);
            break;
    }
}