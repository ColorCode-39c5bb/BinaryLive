console.log("main.js loaded");
import CodeBlock from "./webcomponent/CodeBlock.js";
import EditBox from "./webcomponent/EditBox.js";
import BinaryPanel from "./webcomponent/BinaryPanel.js";
import ElementEdge from "./webcomponent/public/ElementEdge.js";
import ToolBar from "./webcomponent/ToolBar.js";

const toolBar = document.querySelector("tool-bar");
window.addEventListener("mousemove", (e)=>{
	if(e.clientY < 33) toolBar.style.top = "0px";
	if(e.clientY > 66) toolBar.style.top = "-66px";
});

const leftview = document.getElementById("left-view");
const rightview = document.getElementById("right-view");
const editBox = document.querySelector("edit-box");
CodeBlock.editBox = editBox;
CodeBlock.binaryPanel = document.querySelector("binary-panel");
ToolBar.binaryPanel = CodeBlock.binaryPanel;

//new ElementEdge(rightview, (deltaX)=>{
//    leftview.style.flexBasis = leftview.clientWidth - deltaX+"px";
//    rightview.style.flexBasis = rightview.clientWidth + deltaX+"px";
//});

const SectionHeaderBlocks=[
	{ "name":"Name_SectionHeader", "size":8 },
	{ "name":"VirtualSize", "size":4 },
	{ "name":"VirtualAddress_SectionHeader", "size":4 },
	{ "name":"SizeOfRawData", "size":4 },
	{ "name":"PointerToRawData", "size":4 },
	{ "name":"PointerToRelocations", "size":4 },
	{ "name":"PointerToLinenumbers", "size":4 },
	{ "name":"NumberOfRelocations", "size":2 },
	{ "name":"NumberOfLinenumbers", "size":2 },
	{ "name":"Characteristics_SectionHeader", "size":4 }
];
const DataDirectorysBlocks=[
	{ "name":"ExportTable", "size":8 },
	{ "name":"ImportTable", "size":8 },
	{ "name":"ResourceTable", "size":8 },
	{ "name":"ExceptionTable", "size":8 },
	{ "name":"CertificateTable", "size":8 },
	{ "name":"BaseRelocationTable", "size":8 },
	{ "name":"Debug", "size":8 },
	{ "name":"Architecture", "size":8 },
	{ "name":"GlobalPtr", "size":8 },
	{ "name":"TLSTable", "size":8 },
	{ "name":"LoadConfigTable", "size":8 },
	{ "name":"BoundImport", "size":8 },
	{ "name":"IAT", "size":8 },
	{ "name":"DelayImportDescriptor", "size":8 },
	{ "name":"CLRRuntimeHeader", "size":8 },
	{ "name":"Reserved", "size":8 }
];
const OptionalHeaderBlocks=[
	{ "name":"Magic", "size":2 },
	{ "name":"MajorLinkerVersion", "size":1 },
	{ "name":"MinorLinkerVersion", "size":1 },
	{ "name":"SizeOfCode", "size":4 },
	{ "name":"SizeOfInitializedData", "size":4 },
	{ "name":"SizeOfUninitializedData", "size":4 },
	{ "name":"AddressOfEntryPoint", "size":4 },
	{ "name":"BaseOfCode", "size":8 },
	{ "name":"ImageBase", "size":4 },
	{ "name":"SectionAlignment", "size":4 },
	{ "name":"FileAlignment", "size":4 },
	{ "name":"MajorOperatingSystemVersion", "size":2 },
	{ "name":"MinorOperatingSystemVersion", "size":2 },
	{ "name":"MajorImageVersion", "size":2 },
	{ "name":"MinorImageVersion", "size":2 },
	{ "name":"MajorSubsystemVersion", "size":2 },
	{ "name":"MinorSubsystemVersion", "size":2 },
	{ "name":"Win32VersionValue", "size":4 },
	{ "name":"SizeOfImage", "size":4 },
	{ "name":"SizeOfHeaders", "size":4 },
	{ "name":"CheckSum", "size":4 },
	{ "name":"Subsystem", "size":2 },
	{ "name":"DllCharacteristics", "size":2 },
	{ "name":"SizeOfStackReserve", "size":8 },
	{ "name":"SizeOfStackCommit", "size":8 },
	{ "name":"SizeOfHeapReserve", "size":8 },
	{ "name":"SizeOfHeapCommit", "size":8 },
	{ "name":"LoaderFlags", "size":4 },
	{ "name":"NumberOfRvaAndSizes", "size":4 }
];
const COFFHeaderBlocks=[
	{ "name":"Machine", "size":2 },
	{ "name":"NumberOfSections", "size":2 },
	{ "name":"TimeDateStamp", "size":4 },
	{ "name":"PointerToSymbolTable", "size":4 },
	{ "name":"NumberOfSymbols", "size":4 },
	{ "name":"SizeOfOptionalHeader", "size":2 },
	{ "name":"Characteristics_COFFHeader", "size":2 }
];

const SectionHeaderBlockData = {"name":"SectionHeader", "size":40, data:null, blocks:SectionHeaderBlocks};
const SectionHeadersBlockData = {"name":"SectionHeaders", data:null, blocks:[], resizeable:true};
Object.defineProperty(SectionHeadersBlockData, "size", {
    get:function(){
        if(!COFFHeaderBlocks[1].data) return 0;
        return new Uint16Array(COFFHeaderBlocks[1].data)[0]*40;
    },
    set:function(value){
        new Uint16Array(COFFHeaderBlocks[1].data)[0] = value/40;
    },
    configurable: true
});
SectionHeadersBlockData._blocks = SectionHeadersBlockData.blocks;
// Object.defineProperty(SectionHeadersBlockData, "blocks", {get:function(){
//     for(let i=0,j=0; i<this._blocks.length; i++){
//         if(this._blocks[i]){
//             this._blocks[j] = this._blocks[i];
//             j++;
//         }
//     }
//     this._blocks.length = this.size/40;
//     return this._blocks;
// }});

// const textDecoder = new TextDecoder();
const SectionBlockData = {"name":"Section", data:null, blocks:[], resizeable:true};
const SectionsBlockData = {"name":"Sections", data:null, blocks:[], resizeable:true};
// SectionsBlockData._blocks = SectionsBlockData.blocks;
// Object.defineProperty(SectionsBlockData, "size", {get:function(){
//     return this.blocks.reduce((sum, block)=>sum+block.size, 0);
// }});
// Object.defineProperty(SectionsBlockData, "blocks", {get:function(){
//     this._blocks.length = SectionHeadersBlockData.blocks.length;
//     for(let i=0; i<this._blocks.length; i++){
//         const sectionHeaderBlockData = SectionHeadersBlockData.blocks[i];
//         if(!this._blocks[i]) this._blocks[i] = structuredClone(SectionBlockData);
//         this._blocks[i].name = textDecoder.decode(sectionHeaderBlockData.blocks[0].data);
//         this._blocks[i].size = new Uint32Array(sectionHeaderBlockData.blocks[3].data)[0]; //SizeOfRawData
//     }
//     return this._blocks;
// }});

const PEBlocks=[
	{"name":"DOS", "size":64},
	{"name":"Signature", "size":4},
	{"name":"COFFHeader", "size":20, blocks:COFFHeaderBlocks},
	{"name":"OptionalHeader", "size":112, blocks:OptionalHeaderBlocks},
	{"name":"DataDirectorys", "size":128, blocks:DataDirectorysBlocks},
    SectionHeadersBlockData,
    SectionsBlockData
];


const Relocation=[
    { "name":"VirtualAddress_Relocation", "size":4 },
    { "name":"SymbolTableIndex", "size":4 },
    { "name":"Type", "size":2 }
];
const Symbol = [
    { "name": "Name_Symbol", "size": 8 },        // short name (8 bytes) or zero + offset into string table
    { "name": "Value", "size": 4 },              // symbol value (offset within section)
    { "name": "SectionNumber", "size": 2 },      // section number (0 = external)
    { "name": "Type", "size": 2 },               // symbol type
    { "name": "StorageClass", "size": 1 },       // storage class
    { "name": "NumberOfAuxSymbols", "size": 1 }  // number of auxiliary symbols
];
const COFF=[
	{"name":"COFFHeader", "size":20, blocks:COFFHeaderBlocks},
    SectionHeadersBlockData,
    {"name":"RelocationTable", "size":null},
    {"name":"SymbolTable", "size":null},
    {"name":"StringTable", "size":null}
];
customElements.whenDefined("code-block").then(()=>{
	const blockPE = new CodeBlock({name:"PE", blocks:PEBlocks, address:0, data:null, resizeable:true});
	rightview.appendChild(blockPE);
	//PEBlock.render(bytes);
	ToolBar.blockDataPE = blockPE.blockData;
});

/* {
	address: Number, 大小发生改变的块的地址
	delta: Number, 大小差值
} */
window.changeHistory = [];
/* 
    Map<String, blockData>
*/
window.globalSymbolTable = new Map();