import templatePromise from "../../template.js";
templatePromise.then((templateDocument)=>{
	FieldItem.template = templateDocument.getElementById("field-item");
	customElements.define("field-item", FieldItem);
});
/**
 * @class
 * @param {Object} fieldData
 * @returns 
 */
export default function FieldItem(fieldData){
	const _this = Reflect.construct(HTMLElement, [], FieldItem);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
	
	const fragment = FieldItem.template.content.cloneNode(true);
	//一系列初始化操作
	const label = fragment.querySelector("label");
	label.textContent = fieldData.fieldName+"("+fieldData.fieldSize+")";
	label.htmlFor = fieldData.fieldName;
	_this.input = fragment.querySelector("input");
	_this.input.id = fieldData.fieldName;
	_this.fieldData = fieldData;
	fieldData.fieldItem = _this;
	
	_this.input.value = fieldData.value;
	_this.input.addEventListener("change", (event)=>{
		_this.setAttribute("value", event.target.value);
	});
	_this.input.addEventListener("focus", (event)=>{
		fieldData.span.style.backgroundColor = "red";
	});
	_this.input.addEventListener("blur", (event)=>{
		fieldData.span.style.backgroundColor = "transparent";
	});
	
	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(FieldItem.prototype, HTMLElement.prototype);
Object.defineProperty(FieldItem, "observedAttributes", {get: function() {return ["value"];}});
/**
 * @description 当value属性变化时,刷新系统.
 * @method
 * @param {String} name 
 * @param {String} oldValue 
 * @param {String} newValue 
 */
FieldItem.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	switch(name){
		case "value":
			if(!newValue.startsWith("0x")){
				this.input.value = this.fieldData.value;
				break;
			}
			oldValue = this.fieldData.span.textContent;
			this.fieldData.value = newValue;
			newValue = newValue.slice(2);
			let size = this.fieldData.fieldSize;
			newValue = "00".repeat(size) + newValue;
			newValue = newValue.slice(-size*2);
			const enterIndex = oldValue.indexOf("\n");
			if(enterIndex!=-1){
				const left = newValue.slice(0, enterIndex);
				const right = newValue.slice(enterIndex);
				newValue = left+"\n"+right;
			}
			this.fieldData.span.textContent = newValue;
			break;
	}
}