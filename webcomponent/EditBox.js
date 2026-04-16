import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	EditBox.template = templateDocument.getElementById("edit-box");
	customElements.define("edit-box", EditBox);
});
export default function EditBox(){
	const _this = Reflect.construct(HTMLElement, [], EditBox);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
    _this.targetBlockData = null;
    _this.srctype = "Hex";
	
	const fragment = EditBox.template.content.cloneNode(true);
	_this.textarea = fragment.querySelector("textarea");
    _this.fieldnameInput = fragment.querySelector("#fieldname");
	//一系列初始化操作
	fragment.querySelector("#x").addEventListener("click", function(){
		_this.style.display = "none";
	});
	fragment.querySelector("#v").addEventListener("click", function(){
		_this.parseSRC()
        .then(data=>_this.targetBlockData.blockElement.addChildBlock({
            name: _this.fieldnameInput.value,
            data: data
        }));
	});
    // _this.targetBlockData.blockElement
	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(EditBox.prototype, HTMLElement.prototype);
Object.defineProperty(EditBox.prototype, "observedAttributes", {get: function() {return ["value"]}});
EditBox.prototype.connectedCallback = function(){
	
}
EditBox.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
EditBox.prototype.disconnectedCallback = function(){
	
}
EditBox.prototype.adoptedCallback = function(){
	
}
/**
 * @returns Promise
 */
EditBox.prototype.parseSRC = function(){
    switch(this.srctype){
        case "C":
            return fetch("localhost:8080/compile", {
                method: "POST",
                body: JSON.stringify({
                    src: _this.textarea.value
                })
            }).then(res=>res.json());
            break;
        case "Hex":
            // 从 textarea 中读取 hex 字符串，允许包含空白和可选的 0x 前缀
            let hex = (this.textarea.value || "").replace(/\s+/g, "");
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