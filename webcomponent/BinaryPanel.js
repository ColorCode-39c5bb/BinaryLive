import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	BinaryPanel.template = templateDocument.getElementById("binary-panel");
	customElements.define("binary-panel", BinaryPanel);
}); 
/**
 * @class
 * @classdesc PanelBar的每个Panel都有一个panal.binaryPanel
 * @returns 
 */
export default function BinaryPanel(){
	const instance = Reflect.construct(HTMLElement, [], BinaryPanel);
	instance.attachShadow({mode: "open"});
	instance.initShadowStyle();
	
	const fragment = BinaryPanel.template.content.cloneNode(true);
	//一系列初始化操作
	
	instance.shadowRoot.appendChild(fragment);
	return instance;
}
Object.setPrototypeOf(BinaryPanel.prototype, HTMLElement.prototype);
/**
 * @method
 * @description 渲染FieldItem,16字节换行.
 * @param {Array<Object>} fieldDatas
 */
BinaryPanel.prototype.render = function(fieldDatas){
	let i = 0;
	for(let fieldData of fieldDatas){
		let value = fieldData.value.slice(2);
		i += fieldData.fieldSize;
		if(i<16){
		}else if(i>16){
			const delta = (i-16)*2;
			value = value.slice(0, -delta)+"\n"+value.slice(-delta);
			i=i-16;
		}else{
			value = value+"\n";
			i=0;
		}
		const span = document.createElement("span");
		span.textContent = value;
		span.fieldData = fieldData;
		span.addEventListener("click", function(event){
			this.fieldData.fieldItem.input.focus();
		});
		this.shadowRoot.appendChild(span);
		fieldData.span = span;
	}
}