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
	let followup = null;
	const vHandler = (formdata)=>{
		if(!formdata.get("srccode")){
			this.targetFieldData.name = formdata.get("fieldname") || "NamelessField";
			this.targetFieldData.fieldElement.nameSpan.textContent = this.targetFieldData.name;
			return;
		}
		followup.call(null, formdata);
	};
	this.addBtn.addEventListener("click", (e)=>{
		followup = (formdata)=>{
			parse(formdata).then(data=>{
				const fieldData = this.targetFieldData.pushChild({
					name: formdata.get("fieldname"),
					src: {type: formdata.get("srctype"), code: formdata.get("srccode")},
					data: data,
				});
				ContextMenu.binaryPanel.render(fieldData, 0);
			});
		}
		ContextMenu.editBox.vHandler = vHandler;
		this.style.display = "none";
		ContextMenu.editBox.render({name: this.targetFieldData.name+"-new-child"});
	});
	this.changeBtn.addEventListener("click", (e)=>{
		followup = (formdata)=>{
			parse(formdata).then(data=>{
				this.targetFieldData.changeThis({
					name: formdata.get("fieldname"),
					src: {type: formdata.get("srctype"), code: formdata.get("srccode")},
					data: data,
				});
				ContextMenu.binaryPanel.render(this.targetFieldData, 0);
			});
		}
		ContextMenu.editBox.vHandler = vHandler;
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
function parse(formdata){
    switch(formdata.get("srctype")){
        case "c":
            return ContextMenu.gcccompiler.compile(formdata.get("srccode").trim(), {
				outputformat: formdata.get("outputformat"),
			});
            break;
        case "hex":
            // 从 textarea 中读取 hex 字符串，允许包含空白和可选的 0x 前缀
            let hex = (formdata.get("srccode").trim() || "").replace(/\s+/g, "");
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
		case "dex":
			if(!(formdata.get("srccode").trim()||"")) return;
			return Promise.resolve();
			break;
    }
}