import templatePromise from "../template.js";
import FieldItem from "./inject/FieldItem.js";
templatePromise.then((templateDocument)=>{
	FieldPanel.template = templateDocument.getElementById("field-panel");
	customElements.define("field-panel", FieldPanel);
});
/**
 * @class
 * @returns 
 */
export default function FieldPanel(){
	const instance = Reflect.construct(HTMLElement, [], FieldPanel);
	instance.attachShadow({mode: "open"});
	instance.initShadowStyle();
	instance.fieldItems = [];
	
	const fragment = FieldPanel.template.content.cloneNode(true);
	//一系列初始化操作

	instance.shadowRoot.appendChild(fragment);
	return instance;
}
Object.setPrototypeOf(FieldPanel.prototype, HTMLElement.prototype);
/**
 * @description 初始化所有FieldItem,以后所有新field都通过FieldPanel.prototype.render更新.
 */
FieldPanel.prototype.connectedCallback = function(){
	for(let field of this.fields){
		const fieldItem = new FieldItem(field);
		this.shadowRoot.appendChild(fieldItem);
		this.fieldItems.push(fieldItem);
	}
}
FieldPanel.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
FieldPanel.prototype.disconnectedCallback = function(){
	
}
FieldPanel.prototype.adoptedCallback = function(){
	
}
/**
 * @method
 * @description 仅设置FiledItem的value属性,由FiledItem属性的属性变化回调刷新系统.
 * @param {Array<String>} fields
 */
FieldPanel.prototype.render = function(fields){
	for(let i=0; i<this.fieldItems.length; i++){
		this.fieldItems[i].input.value = fields[i];
		this.fieldItems[i].setAttribute("value", fields[i]);
	}
}