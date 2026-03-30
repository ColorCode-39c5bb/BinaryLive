import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	ToolBar.template = templateDocument.getElementById("tool-bar");
	customElements.define("tool-bar", ToolBar);
});
 /**
 * @class
 */
export default function ToolBar(){
	const instance = Reflect.construct(HTMLElement, [], ToolBar);
	instance.attachShadow({mode: "open"});
	instance.initShadowStyle();
	
	const fragment = ToolBar.template.content.cloneNode(true);
	//一系列初始化操作

	fragment.querySelector("input").addEventListener("change", async function(event){
		// 获取文件输入元素
		if (!this.files || this.files.length == 0) return;
		const reader = new FileReader();
		reader.readAsArrayBuffer(this.files[0]);
		reader.onload = ()=>dispatch(reader.result);
	});
	
	instance.shadowRoot.appendChild(fragment);
	return instance;
}
Object.setPrototypeOf(ToolBar.prototype, HTMLElement.prototype);

/**
 * @todo AI生成
 * @description FieldPanel.render(前264字节),剩余全部给SectionPanel.render;
 * @param {ArrayBuffer} fileArrayBuffer 文件ArrayBuffer
 */
function dispatch(fileArrayBuffer){

}