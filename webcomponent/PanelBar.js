import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
    PanelBar.template = templateDocument.getElementById("panel-bar");
    customElements.define("panel-bar", PanelBar);
});
/**
 * @class
 * @classdesc 位于页面右半视图,视图上方为此面板标签栏组件,下方为当前标签对应的面板组件.共有以下标签:FieldPanel,SectionPanel,CodePanel
 * @returns 
 */
export default function PanelBar(){
    const instance = Reflect.construct(HTMLElement, [], PanelBar);
    instance.attachShadow({mode: "open"});
    instance.initShadowStyle();
    
    const fragment = PanelBar.template.content.cloneNode(true);
    //一系列初始化操作
    
    instance.shadowRoot.appendChild(fragment);
    return instance;
}
Object.setPrototypeOf(PanelBar.prototype, HTMLElement.prototype);
Object.defineProperty(PanelBar.prototype, "observedAttributes", {get: function() {return ["value"]}});
PanelBar.prototype.connectedCallback = function(){
    
}
PanelBar.prototype.attributeChangedCallback = function(name, oldValue, newValue){
    
}
PanelBar.prototype.disconnectedCallback = function(){
    
}
PanelBar.prototype.adoptedCallback = function(){
    
}