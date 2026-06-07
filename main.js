import ElementEdge from "../webcomponent/public/ElementEdge.js";
import EditBox from "../webcomponent/EditBox.js";
import BinaryPanel from "../webcomponent/BinaryPanel.js";
import Dialog from "../webcomponent/Dialog.js";
import ContextMenu from "../webcomponent/ContextMenu.js";
import ToolBar from "../webcomponent/ToolBar.js";
import FieldElement from "../webcomponent/FieldElement.js";
import GCCCompiler from "./script/GCCCompiler.js";

import COFFFieldData from "./script/parserule/COFF.js";
import PEFieldData from "./script/parserule/PE.js";
const parserule = new Map();
parserule.set("COFF", COFFFieldData);
parserule.set("PE", PEFieldData);
window.parserule = parserule;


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
FieldElement.contextMenu = document.querySelector("context-menu"); //rightclick => contextMenu.render
FieldElement.binaryPanel = document.querySelector("binary-panel"); //dblclick => binaryPanel.render
ToolBar.binaryPanel = FieldElement.binaryPanel; //filechange => binaryPanel.render
ToolBar.dialog = document.querySelector("dialog-default");
ContextMenu.editBox = document.querySelector("edit-box"); //contextmenu => editBox.render
ContextMenu.binaryPanel = FieldElement.binaryPanel; //editBox.parse => binaryPanel.render(targetFieldData)

customElements.whenDefined("field-element").then(()=>{
	const fieldElement = new FieldElement();
	fieldElement.render(window.parserule.get("PE"));
	rightview.appendChild(fieldElement);

	for(const rule of parserule.values()) rule.fieldElement=fieldElement;
	ToolBar.fieldElement = fieldElement;
});

const gcccompiler = new GCCCompiler();
if(gcccompiler.initialize("lkcideagmedeijkgaiiendjcfadoldga")){
	ContextMenu.gcccompiler = gcccompiler;
}