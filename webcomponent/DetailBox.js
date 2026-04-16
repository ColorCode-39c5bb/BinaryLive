import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
    DetailBox.template = templateDocument.getElementById("detail-box");
    customElements.define("detail-box", DetailBox);
});
export default function DetailBox(){
    const _this = Reflect.construct(HTMLElement, [], DetailBox);
    _this.attachShadow({mode: "open"});
    _this.initShadowStyle();
    
    const fragment = DetailBox.template.content.cloneNode(true);
    //一系列初始化操作
    
    _this.shadowRoot.appendChild(fragment);
    return _this;
}
Object.setPrototypeOf(DetailBox.prototype, HTMLElement.prototype);
Object.defineProperty(DetailBox.prototype, "observedAttributes", {get: function() {return ["value"]}});
DetailBox.prototype.connectedCallback = function(){
    
}
DetailBox.prototype.attributeChangedCallback = function(name, oldValue, newValue){
    
}
DetailBox.prototype.disconnectedCallback = function(){
    
}
DetailBox.prototype.adoptedCallback = function(){
    
}