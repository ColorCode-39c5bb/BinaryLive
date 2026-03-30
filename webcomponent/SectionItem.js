import templatePromise from "../template.js";
import FieldItem from "./public/FieldItem.js";
import BinaryPanel from "./BinaryPanel.js";

templatePromise.then((templateDocument)=>{
	SectionItem.template = templateDocument.getElementById("section-item");
	customElements.define("section-item", SectionItem);
});
/**
 * @class
 * @returns {SectionItem}
 */
export default function SectionItem(fieldsArrayBuffer){
	const instance = Reflect.construct(HTMLElement, [], SectionItem);
	instance.attachShadow({mode: "open"});
	instance.initShadowStyle();
	instance.fieldItems = [];
	instance.binaryPanel = new BinaryPanel();
	
	const fragment = SectionItem.template.content.cloneNode(true);
	//一系列初始化操作
	
	instance.shadowRoot.appendChild(fragment);
	return instance;
}
Object.setPrototypeOf(SectionItem.prototype, HTMLElement.prototype);
Object.defineProperty(SectionItem.prototype, "observedAttributes", {get: function() {return ["value"]}});
/**
 * @todo AI生成
 * @method
 * @description 
 */
SectionItem.prototype.connectedCallback = function(){
	
}
SectionItem.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
SectionItem.prototype.disconnectedCallback = function(){
	
}
SectionItem.prototype.adoptedCallback = function(){
	
}
/**
 * @todo AI生成
 * @method
 * @description
 * @param {ArrayBuffer} fieldsArrayBuffer 40字节ArrayBuffer
 */
SectionItem.prototype.render = function(fieldsArrayBuffer){
	
}

/**
 * 
 * @todo AI生成
 * @method
 * @description 
 * @param {ArrayBuffer} fieldsArrayBuffer 40字节
 * @returns {Array<Object>} Object{fieldName: string, fieldSize: number, value: string}
 */
SectionItem.prototype.parse = function(fieldsArrayBuffer){
	return fieldDataArray
}