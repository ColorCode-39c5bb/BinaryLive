console.log("main.js loaded");
import FieldElement from "./webcomponent/FieldElement.js";
import EditBox from "./webcomponent/EditBox.js";
import BinaryPanel from "./webcomponent/BinaryPanel.js";
import ElementEdge from "./webcomponent/public/ElementEdge.js";
import ToolBar from "./webcomponent/ToolBar.js";
import FieldData from "./FieldData.js";

const toolBar = document.querySelector("tool-bar");
window.addEventListener("mousemove", (e)=>{
	if(e.clientY < 33) toolBar.style.top = "0px";
	if(e.clientY > 66) toolBar.style.top = "-66px";
});

const leftview = document.getElementById("left-view");
const rightview = document.getElementById("right-view");
const editBox = document.querySelector("edit-box");
FieldElement.editBox = editBox;
FieldElement.binaryPanel = document.querySelector("binary-panel");
ToolBar.binaryPanel = FieldElement.binaryPanel;

//new ElementEdge(rightview, (deltaX)=>{
//    leftview.style.flexBasis = leftview.clientWidth - deltaX+"px";
//    rightview.style.flexBasis = rightview.clientWidth + deltaX+"px";
//});

const SectionHeaderFields=[
	{ "name":"Name_SectionHeader", "size":8 },
	{ "name":"VirtualSize", "size":4 },
	{ "name":"VirtualAddress_SectionHeader", "size":4 },
	{ "name":"SizeOfRawData", "size":4 },
	{ "name":"PointerToRawData", "size":4 },
	{ "name":"PointerToRelocations", "size":4 },
	{ "name":"PointerToLinenumbers", "size":4 },
	{ "name":"NumberOfRelocations", "size":2 },
	{ "name":"NumberOfLinenumbers", "size":2 },
	{ "name":"Characteristics_SectionHeader", "size":4 },
];
const DataDirectorysFields=[
	new FieldData({ "name":"ExportTable", "size":8 }),
	new FieldData({ "name":"ImportTable", "size":8 }),
	new FieldData({ "name":"ResourceTable", "size":8 }),
	new FieldData({ "name":"ExceptionTable", "size":8 }),
	new FieldData({ "name":"CertificateTable", "size":8 }),
	new FieldData({ "name":"BaseRelocationTable", "size":8 }),
	new FieldData({ "name":"Debug", "size":8 }),
	new FieldData({ "name":"Architecture", "size":8 }),
	new FieldData({ "name":"GlobalPtr", "size":8 }),
	new FieldData({ "name":"TLSTable", "size":8 }),
	new FieldData({ "name":"LoadConfigTable", "size":8 }),
	new FieldData({ "name":"BoundImport", "size":8 }),
	new FieldData({ "name":"IAT", "size":8 }),
	new FieldData({ "name":"DelayImportDescriptor", "size":8 }),
	new FieldData({ "name":"CLRRuntimeHeader", "size":8 }),
	new FieldData({ "name":"Reserved", "size":8 }),
];
const OptionalHeaderFields=[
	new FieldData({ "name":"Magic", "size":2 }),
	new FieldData({ "name":"MajorLinkerVersion", "size":1 }),
	new FieldData({ "name":"MinorLinkerVersion", "size":1 }),
	new FieldData({ "name":"SizeOfCode", "size":4 }),
	new FieldData({ "name":"SizeOfInitializedData", "size":4 }),
	new FieldData({ "name":"SizeOfUninitializedData", "size":4 }),
	new FieldData({ "name":"AddressOfEntryPoint", "size":4 }),
	new FieldData({ "name":"BaseOfCode", "size":8 }),
	new FieldData({ "name":"ImageBase", "size":4 }),
	new FieldData({ "name":"SectionAlignment", "size":4 }),
	new FieldData({ "name":"FileAlignment", "size":4 }),
	new FieldData({ "name":"MajorOperatingSystemVersion", "size":2 }),
	new FieldData({ "name":"MinorOperatingSystemVersion", "size":2 }),
	new FieldData({ "name":"MajorImageVersion", "size":2 }),
	new FieldData({ "name":"MinorImageVersion", "size":2 }),
	new FieldData({ "name":"MajorSubsystemVersion", "size":2 }),
	new FieldData({ "name":"MinorSubsystemVersion", "size":2 }),
	new FieldData({ "name":"Win32VersionValue", "size":4 }),
	new FieldData({ "name":"SizeOfImage", "size":4 }),
	new FieldData({ "name":"SizeOfHeaders", "size":4 }),
	new FieldData({ "name":"CheckSum", "size":4 }),
	new FieldData({ "name":"Subsystem", "size":2 }),
	new FieldData({ "name":"DllCharacteristics", "size":2 }),
	new FieldData({ "name":"SizeOfStackReserve", "size":8 }),
	new FieldData({ "name":"SizeOfStackCommit", "size":8 }),
	new FieldData({ "name":"SizeOfHeapReserve", "size":8 }),
	new FieldData({ "name":"SizeOfHeapCommit", "size":8 }),
	new FieldData({ "name":"LoaderFlags", "size":4 }),
	new FieldData({ "name":"NumberOfRvaAndSizes", "size":4 }),
];
const COFFHeaderFields=[
	new FieldData({ "name":"Machine", "size":2 }),
	new FieldData({ "name":"NumberOfSections", "size":2 }),
	new FieldData({ "name":"TimeDateStamp", "size":4 }),
	new FieldData({ "name":"PointerToSymbolTable", "size":4 }),
	new FieldData({ "name":"NumberOfSymbols", "size":4 }),
	new FieldData({ "name":"SizeOfOptionalHeader", "size":2 }),
	new FieldData({ "name":"Characteristics_COFFHeader", "size":2 }),
];

const SectionHeaderFieldDataRaw = { "name":"NamelessSectionHeader", "size":40, children:SectionHeaderFields };
SectionHeaderFieldDataRaw.clone = function(){
	const sectionHeaderFieldDataRaw = structuredClone({ "name":"NamelessSectionHeader", "size":40, children:SectionHeaderFields });
	for(let i=0; i<sectionHeaderFieldDataRaw.children.length; i++){
		sectionHeaderFieldDataRaw.children[i] = new FieldData(sectionHeaderFieldDataRaw.children[i]);
	}
	return sectionHeaderFieldDataRaw;
}
const SectionHeadersFieldData = new FieldData({ "name":"SectionHeaders", children:[], resizeable:true, 
	pushChildCustom:function(rawFieldData){
		if(rawFieldData.name){
			const temp = rawFieldData.data;
			rawFieldData.data = new Uint8Array(40);
			rawFieldData.data.set(new Uint8Array(temp));
			rawFieldData.data.set(new TextEncoder().encode(rawFieldData.name).slice(0, 8));
			rawFieldData.data = rawFieldData.data.buffer;
		}else if(rawFieldData.data){
			rawFieldData.name = new TextDecoder().decode(rawFieldData.data.slice(0, 8));
		}
		const sectionHeaderFieldDataRaw = SectionHeaderFieldDataRaw.clone();
		Object.assign(sectionHeaderFieldDataRaw, rawFieldData);
		return sectionHeaderFieldDataRaw;
	}
});
Object.defineProperty(SectionHeadersFieldData, "size", {
    get:function(){
        if(!COFFHeaderFields[1].data) return 0;
        return new Uint16Array(COFFHeaderFields[1].data)[0]*40;
    },
    set:function(value){
		if(!COFFHeaderFields[1].data) COFFHeaderFields[1].data = new Uint16Array(1).buffer;
        new Uint16Array(COFFHeaderFields[1].data)[0] = value/40;
    }
});
SectionHeadersFieldData._children = SectionHeadersFieldData.children;
Object.defineProperty(SectionHeadersFieldData, "children", {
    get:function(){
		if(!this.data) return this._children;
		const NumberOfSections = this.size/40;
		this._children.length = NumberOfSections;
		for(let i=0; i<NumberOfSections; i++){
			const data = this.data.slice(i*40, (i+1)*40);
			if(this._children[i]){
				this._children[i].refresh(data);
			}else{
				this._children[i] = new FieldData(this.pushChildCustom({data}));
			}
		}
		return this._children;
    }
});

const SectionFieldData = new FieldData({ "name":"Section", children:[], resizeable:true});
const SectionsFieldData = new FieldData({ "name":"Sections", children:[], resizeable:true});

const DOSFieldData = new FieldData({"name":"DOS"});
DOSFieldData._size = 0x80;
Object.defineProperty(DOSFieldData, "size", {
	get:function(){
		if(!this.parentFieldData.data) return this._size;
		this._size = new Uint32Array(this.parentFieldData.data.slice(0x3c, 0x40))[0];
		return this._size;
	}
});
const PEFields=[
	DOSFieldData,
	new FieldData({"name":"Signature", "size":4}),
	new FieldData({"name":"COFFHeader", "size":20, children:COFFHeaderFields}),
	new FieldData({"name":"OptionalHeader", "size":112, children:OptionalHeaderFields}),
	new FieldData({"name":"DataDirectorys", "size":128, children:DataDirectorysFields}),
    SectionHeadersFieldData,
    SectionsFieldData
];
const PEFieldData = new FieldData({ "name":"PE", children:PEFields, resizeable:true});


customElements.whenDefined("field-element").then(()=>{
	PEFieldData.refresh(PEFieldData.data);
	const PEElement = new FieldElement();
	PEElement.render(PEFieldData);
	rightview.appendChild(PEElement);

	ToolBar.PEData = PEElement.fieldData;
});
