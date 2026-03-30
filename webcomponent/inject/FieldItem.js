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
	const instance = Reflect.construct(HTMLElement, [], FieldItem);
	instance.attachShadow({mode: "open"});
	instance.initShadowStyle();
	
	const fragment = FieldItem.template.content.cloneNode(true);
	//一系列初始化操作
	const label = fragment.querySelector("label");
	label.textContent = fieldData.fieldName+"("+fieldData.fieldSize+")";
	label.htmlFor = fieldData.fieldName;
	instance.input = fragment.querySelector("input");
	instance.input.id = fieldData.fieldName;
	instance.fieldData = fieldData;
	fieldData.fieldItem = instance;
	
	instance.input.value = fieldData.value;
	instance.input.addEventListener("change", (event)=>{
		instance.setAttribute("value", event.target.value);
	});
	instance.input.addEventListener("focus", (event)=>{
		fieldData.span.style.backgroundColor = "red";
	});
	instance.input.addEventListener("blur", (event)=>{
		fieldData.span.style.backgroundColor = "transparent";
	});
	
	instance.shadowRoot.appendChild(fragment);
	return instance;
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