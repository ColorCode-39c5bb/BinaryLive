import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	ToolBar.template = templateDocument.getElementById("tool-bar");
	customElements.define("tool-bar", ToolBar);
});
 /**
 * @class
 * @returns 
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
		const fields = await parse(this.files[0]);
		// document.querySelector("binary-panel").render(fields);
		document.querySelector("field-panel").render(fields);
	});
	
	instance.shadowRoot.appendChild(fragment);
	return instance;
}
Object.setPrototypeOf(ToolBar.prototype, HTMLElement.prototype);

/**
 * @todo AI生成
 * @description 解析文件,生成新fields,每字段偏移量参考main.js的fields.
 * @param {File} file
 * @returns {Promise<Array<String>>}
 */
function parse(file){

}