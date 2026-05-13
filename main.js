import ElementEdge from "../webcomponent/public/ElementEdge.js";
import EditBox from "../webcomponent/EditBox.js";
import BinaryPanel from "../webcomponent/BinaryPanel.js";
import ContextMenu from "../webcomponent/ContextMenu.js";
import ToolBar from "../webcomponent/ToolBar.js";
import FieldData from "./script/FieldData.js";
import FieldElement from "../webcomponent/FieldElement.js";
import GCCCompiler from "./script/GCCCompiler.js";


const toolBar = document.querySelector("tool-bar");
window.addEventListener("mousemove", (e)=>{
	if(e.clientY < 33) toolBar.style.top = "0px";
	if(e.clientY > 66) toolBar.style.top = "-66px";
});
//new ElementEdge(rightview, (deltaX)=>{
//    leftview.style.flexBasis = leftview.clientWidth - deltaX+"px";
//    rightview.style.flexBasis = rightview.clientWidth + deltaX+"px";
//});

const leftview = document.getElementById("left-view");
const rightview = document.getElementById("right-view");
FieldElement.editBox = document.querySelector("edit-box");
FieldElement.binaryPanel = document.querySelector("binary-panel");
FieldElement.contextMenu = document.querySelector("context-menu");
ToolBar.binaryPanel = FieldElement.binaryPanel;

customElements.whenDefined("field-element").then(()=>{
	const fieldElement = new FieldElement();
	fieldElement.render(FieldData.PEFieldData);
	//elementToRender.render(FieldData.COFFFieldData);
	rightview.appendChild(fieldElement);

	ToolBar.topData = fieldElement.fieldData;
});

const gcccompiler = new GCCCompiler();
if(gcccompiler.initialize("lkcideagmedeijkgaiiendjcfadoldga")){
	EditBox.gcccompiler = gcccompiler;
}