import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	ToolBar.template = templateDocument.getElementById("tool-bar");
	customElements.define("tool-bar", ToolBar);
});
 /**
 * @class
 */
export default function ToolBar(){
	const _this = Reflect.construct(HTMLElement, [], ToolBar);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
	
	const fragment = ToolBar.template.content.cloneNode(true);
	//一系列初始化操作

	fragment.querySelector("input").addEventListener("change", async function(event){
		// 获取文件输入元素
		if (!this.files || this.files.length == 0) return;
        fileLoad(this.files[0]);
	});
	
	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(ToolBar.prototype, HTMLElement.prototype);

function fileLoad(file){
    const reader = new FileReader();
    reader.readAsArrayBuffer(file);
    reader.onload = function(){
		ToolBar.dialog.render(`
<label id="c-options">parserule:
	<select name="parserule">
		<option value="COFF">COFF</option>
		<option value="PE">PE</option>
	</select>
</label>	
		`);
		ToolBar.dialog.style.display = "block";
		ToolBar.dialog.vHandler = function(formdata){
			ToolBar.topData = window.parserule.get(formdata.get("parserule"));
			ToolBar.topData.name = file.name;
			ToolBar.topData.refresh(reader.result);
			ToolBar.topData.fieldElement.render(ToolBar.topData);
			ToolBar.binaryPanel.render(ToolBar.topData, 0);
		}
    };
}