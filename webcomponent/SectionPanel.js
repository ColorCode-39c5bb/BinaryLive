import templatePromise from "../template.js";
import SectionItem from "./inject/SectionItem.js";
import Pool from "./public/Pool.js";
templatePromise.then((templateDocument)=>{
    SectionPanel.template = templateDocument.getElementById("section-panel");
    customElements.define("section-panel", SectionPanel);
});
/**
 * @class
 * @returns {SectionPanel}
 */
export default function SectionPanel(){
    const instance = Reflect.construct(HTMLElement, [], SectionPanel);
    instance.attachShadow({mode: "open"});
    instance.initShadowStyle();
	instance.pool=new Pool([]);
    
    const fragment = SectionPanel.template.content.cloneNode(true);
    //一系列初始化操作
    
    instance.shadowRoot.appendChild(fragment);
    return instance;
}
Object.setPrototypeOf(SectionPanel.prototype, HTMLElement.prototype);
Object.defineProperty(SectionPanel.prototype, "observedAttributes", {get: function() {return ["value"]}});
/**
 * @todo AI生成
 * @method
 * @description 将this.sectionBuffers每40字节截取成一个新ArrayBuffer,传给new SectionItem组件,并将新实例添加到this.pool.put();
 */
SectionPanel.prototype.connectedCallback = function(){
    
}
SectionPanel.prototype.attributeChangedCallback = function(name, oldValue, newValue){
    
}
SectionPanel.prototype.disconnectedCallback = function(){
    
}
SectionPanel.prototype.adoptedCallback = function(){
    
}
/**
 * @todo AI生成
 * @method
 * @description 每40字节截取一份,传给所有SectionItem.prototype.render;
 * @param {Array<ArrayBuffer>} sections 40字节ArrayBuffer
 */
SectionPanel.prototype.render = function(sections){

}

/**
 * @todo AI生成
 * @method
 * @description 添加一个SectionItem(new ArrayBuffer(40));并将其添加到this.pool.put();
 */
SectionPanel.prototype.addSection = function(){

}
