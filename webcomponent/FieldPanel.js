import templatePromise from "../template.js";
import FieldItem from "./public/FieldItem.js";
import BinaryPanel from "./BinaryPanel.js";
templatePromise.then((templateDocument)=>{
	FieldPanel.template = templateDocument.getElementById("field-panel");
	customElements.define("field-panel", FieldPanel);
});
/**
 * @class
 */
export default function FieldPanel(){
	const instance = Reflect.construct(HTMLElement, [], FieldPanel);
	instance.attachShadow({mode: "open"});
	instance.initShadowStyle();
	instance.fieldItems = [];
	instance.binaryPanel = new BinaryPanel();
	
	const fragment = FieldPanel.template.content.cloneNode(true);
	//一系列初始化操作

	instance.shadowRoot.appendChild(fragment);
	return instance;
}
Object.setPrototypeOf(FieldPanel.prototype, HTMLElement.prototype);
/**
 * @method
 * @description
 */
FieldPanel.prototype.connectedCallback = function(){
	for(const fieldData of parseRule){
		fieldData.value = "0x00";
		const fieldItem = new FieldItem(fieldData);
		this.shadowRoot.appendChild(fieldItem);
		this.fieldItems.push(fieldItem);
	}
}
FieldPanel.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
FieldPanel.prototype.disconnectedCallback = function(){
	
}
FieldPanel.prototype.adoptedCallback = function(){
	
}
/**
 * @method
 * @description 
 * @param {Array<String>} fieldDataArray 264
 */
FieldPanel.prototype.render = function(fieldDataArray){
	for(let i = 0; i < this.fieldItems.length; i++){
		this.fieldItems[i].setAttribute("value", fieldDataArray[i]);
	}
}

/**
 * @todo AI生成
 * @description 根据parseRule把二进制数据转换成"0x"开头的十六进制字符串数组
 * @param {ArrayBuffer} fieldsArrayBuffer 264字节
 * @returns {Array<String>}
 */
FieldPanel.prototype.parse = function(fieldsArrayBuffer){
	return fieldDataArray
}

FieldItem.prototype.parseRule = [
	// DOS Header
	{ fieldName: "e_magic", fieldSize: 2 },
	{ fieldName: "e_cblp", fieldSize: 2 },
	{ fieldName: "e_cp", fieldSize: 2 },
	{ fieldName: "e_crlc", fieldSize: 2 },
	{ fieldName: "e_cparhdr", fieldSize: 2 },
	{ fieldName: "e_minalloc", fieldSize: 2 },
	{ fieldName: "e_maxalloc", fieldSize: 2 },
	{ fieldName: "e_ss", fieldSize: 2 },
	{ fieldName: "e_sp", fieldSize: 2 },
	{ fieldName: "e_csum", fieldSize: 2 },
	{ fieldName: "e_ip", fieldSize: 2 },
	{ fieldName: "e_cs", fieldSize: 2 },
	{ fieldName: "e_lfarlc", fieldSize: 2 },
	{ fieldName: "e_ovno", fieldSize: 2 },
	{ fieldName: "e_res", fieldSize: 8 },
	{ fieldName: "e_oemid", fieldSize: 2 },
	{ fieldName: "e_oeminfo", fieldSize: 2 },
	{ fieldName: "e_res2", fieldSize: 20 },
	{ fieldName: "e_lfanew", fieldSize: 4 },
	// COFF Header
	{ fieldName: "Signature", fieldSize: 4 },
	{ fieldName: "Machine", fieldSize: 2 },
	{ fieldName: "NumberOfSections", fieldSize: 2 },
	{ fieldName: "TimeDateStamp", fieldSize: 4 },
	{ fieldName: "PointerToSymbolTable", fieldSize: 4 },
	{ fieldName: "NumberOfSymbols", fieldSize: 4 },
	{ fieldName: "SizeOfOptionalHeader", fieldSize: 2 },
	{ fieldName: "Characteristics", fieldSize: 2 },
	// PE Optional Header
	{ fieldName: "Magic", fieldSize: 2 },
	{ fieldName: "MajorLinkerVersion", fieldSize: 1 },
	{ fieldName: "MinorLinkerVersion", fieldSize: 1 },
	{ fieldName: "SizeOfCode", fieldSize: 4 },
	{ fieldName: "SizeOfInitializedData", fieldSize: 4 },
	{ fieldName: "SizeOfUninitializedData", fieldSize: 4 },
	{ fieldName: "AddressOfEntryPoint", fieldSize: 4 },
	{ fieldName: "BaseOfCode", fieldSize: 8 },
	{ fieldName: "ImageBase", fieldSize: 4 },
	{ fieldName: "SectionAlignment", fieldSize: 4 },
	{ fieldName: "FileAlignment", fieldSize: 4 },
	{ fieldName: "MajorOperatingSystemVersion", fieldSize: 2 },
	{ fieldName: "MinorOperatingSystemVersion", fieldSize: 2 },
	{ fieldName: "MajorImageVersion", fieldSize: 2 },
	{ fieldName: "MinorImageVersion", fieldSize: 2 },
	{ fieldName: "MajorSubsystemVersion", fieldSize: 2 },
	{ fieldName: "MinorSubsystemVersion", fieldSize: 2 },
	{ fieldName: "Win32VersionValue", fieldSize: 4 },
	{ fieldName: "SizeOfImage", fieldSize: 4 },
	{ fieldName: "SizeOfHeaders", fieldSize: 4 },
	{ fieldName: "CheckSum", fieldSize: 4 },
	{ fieldName: "Subsystem", fieldSize: 2 },
	{ fieldName: "DllCharacteristics", fieldSize: 2 },
    // Data Directories
	{ fieldName: "SizeOfStackReserve", fieldSize: 8 },
	{ fieldName: "SizeOfStackCommit", fieldSize: 8 },
	{ fieldName: "SizeOfHeapReserve", fieldSize: 8 },
	{ fieldName: "SizeOfHeapCommits", fieldSize: 8 },
	{ fieldName: "LoaderFlags", fieldSize: 4 },
	{ fieldName: "NumberOfRvaAndSizes", fieldSize: 4 },
	{ fieldName: "ExportTable", fieldSize: 8 },
	{ fieldName: "ImportTable", fieldSize: 8 },
	{ fieldName: "ResourceTable", fieldSize: 8 },
	{ fieldName: "ExceptionTable", fieldSize: 8 },
	{ fieldName: "CertificateTable", fieldSize: 8 },
	{ fieldName: "BaseRelocationTable", fieldSize: 8 },
	{ fieldName: "Debug", fieldSize: 8 },
	{ fieldName: "Architecture", fieldSize: 8 },
    { fieldName: "GlobalPtr", fieldSize: 8 },
    { fieldName: "TLSTable", fieldSize: 8 },
    { fieldName: "LoadConfigTable", fieldSize: 8 },
    { fieldName: "BoundImport", fieldSize: 8 },
    { fieldName: "IAT", fieldSize: 8 },
    { fieldName: "DelayImportDescriptor", fieldSize: 8 },
    { fieldName: "CLRRuntimeHeader", fieldSize: 8 },
    { fieldName: "Reserved", fieldSize: 8 },
]