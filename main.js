console.log("main.js loaded");
import ToolBar from "./webcomponent/ToolBar.js";
import BinaryPanel from "./webcomponent/BinaryPanel.js";
import FieldPanel from "./webcomponent/FieldPanel.js";
import ElementEdge from "./webcomponent/public/ElementEdge.js";



const toolBar = document.querySelector("tool-bar");
window.addEventListener("mousemove", (e)=>{
	if(e.clientY < 33) toolBar.style.top = "0px";
	if(e.clientY > 66) toolBar.style.top = "-66px";
});

const leftview = document.getElementById("left-view");
const rightview = document.getElementById("right-view");
new ElementEdge(rightview, (deltaX)=>{
    leftview.style.flexBasis = leftview.clientWidth - deltaX+"px";
    rightview.style.flexBasis = rightview.clientWidth + deltaX+"px";
});