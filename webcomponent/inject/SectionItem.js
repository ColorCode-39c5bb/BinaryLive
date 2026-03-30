import templatePromise from "../template.js";
import FieldItem from "./FieldItem.js";
templatePromise.then((templateDocument)=>{
	SectionItem.template = templateDocument.getElementById("section-item");
	customElements.define("section-item", SectionItem);
});
/**
 * @class
 * @returns {SectionItem}
 */
export default function SectionItem(sectionBuffer){
	const instance = Reflect.construct(HTMLElement, [], SectionItem);
	instance.attachShadow({mode: "open"});
	instance.initShadowStyle();
	instance.sectionData = this.parseSectionData(sectionBuffer);
	instance.sectionData.sectionItem = instance;
	
	const fragment = SectionItem.template.content.cloneNode(true);
	//一系列初始化操作
	
	instance.shadowRoot.appendChild(fragment);
	return instance;
}
Object.setPrototypeOf(SectionItem.prototype, HTMLElement.prototype);
Object.defineProperty(SectionItem.prototype, "observedAttributes", {get: function() {return ["value"]}});
/**
 * @method
 * @description 根据sectionData初始化所有FieldItem组件.[
 * 	{fieldName: "Name", fieldSize: 8, value: "0x0000000000000000"},
 * 	{fieldName: "VirtualSize", fieldSize: 4, value: "0x00000000"},
 * 	{fieldName: "VirtualAddress", fieldSize: 4, value: "0x00000000"},
 * 	{fieldName: "SizeOfRawData", fieldSize: 4, value: "0x00000000"},
 * 	{fieldName: "PointerToRawData", fieldSize: 4, value: "0x00000000"},
 * 	{fieldName: "PointerToRelocations", fieldSize: 4, value: "0x00000000"},
 * 	{fieldName: "PointerToLinenumbers", fieldSize: 4, value: "0x00000000"},
 * 	{fieldName: "NumberOfRelocations", fieldSize: 2, value: "0x0000"},
 * 	{fieldName: "NumberOfLinenumbers", fieldSize: 2, value: "0x0000"},
 * 	{fieldName: "Characteristics", fieldSize: 4, value: "0x00000000"},
 * ]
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
 * @description 渲染SectionItem内容,new FieldItem
 * @param {ArrayBuffer} sectionBuffer 40字节ArrayBuffer
 */
SectionItem.prototype.render = function(sectionBuffer){
	
}

/**
 * 
 * @todo AI生成
 * @method
 * @description 解析二进制成Object数组
 * @param {ArrayBuffer} sectionBuffer 40字节
 * @returns {Array<Object>} 
 */
SectionItem.prototype.parseSectionData = function(sectionBuffer){
	return sectionData
}
