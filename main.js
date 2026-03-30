console.log("main.js loaded");
import ToolBar from "./webcomponent/ToolBar.js";
import BinaryPanel from "./webcomponent/BinaryPanel.js";
import FieldPanel from "./webcomponent/FieldPanel.js";
import ElementEdge from "./webcomponent/inject/ElementEdge.js";

const fields = [
	// DOS Header
	{ fieldName: "e_magic", fieldSize: 2, value: "0x5A4D" },
	{ fieldName: "e_cblp", fieldSize: 2, value: "0x0090" },
	{ fieldName: "e_cp", fieldSize: 2, value: "0x0003" },
	{ fieldName: "e_crlc", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_cparhdr", fieldSize: 2, value: "0x0004" },
	{ fieldName: "e_minalloc", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_maxalloc", fieldSize: 2, value: "0xFFFF" },
	{ fieldName: "e_ss", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_sp", fieldSize: 2, value: "0x00B8" },
	{ fieldName: "e_csum", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_ip", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_cs", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_lfarlc", fieldSize: 2, value: "0x0040" },
	{ fieldName: "e_ovno", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_res", fieldSize: 8, value: "0x0000000000000000" },
	{ fieldName: "e_oemid", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_oeminfo", fieldSize: 2, value: "0x0000" },
	{ fieldName: "e_res2", fieldSize: 20, value: "0x0000000000000000000000000000000000000000" },
	{ fieldName: "e_lfanew", fieldSize: 4, value: "0x00000040" },
	// COFF Header
	{ fieldName: "Signature", fieldSize: 4, value: "0x00004550" },
	{ fieldName: "Machine", fieldSize: 2, value: "0x014C" },
	{ fieldName: "NumberOfSections", fieldSize: 2, value: "0x0001" },
	{ fieldName: "TimeDateStamp", fieldSize: 4, value: "0x00000000" },
	{ fieldName: "PointerToSymbolTable", fieldSize: 4, value: "0x00000000" },
	{ fieldName: "NumberOfSymbols", fieldSize: 4, value: "0x00000000" },
	{ fieldName: "SizeOfOptionalHeader", fieldSize: 2, value: "0x00E0" },
	{ fieldName: "Characteristics", fieldSize: 2, value: "0x0102" },
	// PE Optional Header
	{ fieldName: "Magic", fieldSize: 2, value: "0x010B" },
	{ fieldName: "MajorLinkerVersion", fieldSize: 1, value: "0x06" },
	{ fieldName: "MinorLinkerVersion", fieldSize: 1, value: "0x00" },
	{ fieldName: "SizeOfCode", fieldSize: 4, value: "0x00000200" },
	{ fieldName: "SizeOfInitializedData", fieldSize: 4, value: "0x00000200" },
	{ fieldName: "SizeOfUninitializedData", fieldSize: 4, value: "0x00000000" },
	{ fieldName: "AddressOfEntryPoint", fieldSize: 4, value: "0x00001000" },
	{ fieldName: "BaseOfCode", fieldSize: 8, value: "0x0000000000001000" },
	{ fieldName: "ImageBase", fieldSize: 4, value: "0x00400000" },
	{ fieldName: "SectionAlignment", fieldSize: 4, value: "0x00001000" },
	{ fieldName: "FileAlignment", fieldSize: 4, value: "0x00000200" },
	{ fieldName: "MajorOperatingSystemVersion", fieldSize: 2, value: "0x0006" },
	{ fieldName: "MinorOperatingSystemVersion", fieldSize: 2, value: "0x0000" },
	{ fieldName: "MajorImageVersion", fieldSize: 2, value: "0x0000" },
	{ fieldName: "MinorImageVersion", fieldSize: 2, value: "0x0000" },
	{ fieldName: "MajorSubsystemVersion", fieldSize: 2, value: "0x0006" },
	{ fieldName: "MinorSubsystemVersion", fieldSize: 2, value: "0x0000" },
	{ fieldName: "Win32VersionValue", fieldSize: 4, value: "0x00000000" },
	{ fieldName: "SizeOfImage", fieldSize: 4, value: "0x00100000" },
	{ fieldName: "SizeOfHeaders", fieldSize: 4, value: "0x00000400" },
	{ fieldName: "CheckSum", fieldSize: 4, value: "0x00000000" },
	{ fieldName: "Subsystem", fieldSize: 2, value: "0x0002" },
	{ fieldName: "DllCharacteristics", fieldSize: 2, value: "0x0000" },
    // Data Directories
	{ fieldName: "SizeOfStackReserve", fieldSize: 8, value: "0x0000000000100000" },
	{ fieldName: "SizeOfStackCommit", fieldSize: 8, value: "0x0000000000001000" },
	{ fieldName: "SizeOfHeapReserve", fieldSize: 8, value: "0x0000000000100000" },
	{ fieldName: "SizeOfHeapCommits", fieldSize: 8, value: "0x0000000000002000" },
	{ fieldName: "LoaderFlags", fieldSize: 4, value: "0x00000000" },
	{ fieldName: "NumberOfRvaAndSizes", fieldSize: 4, value: "0x00000010" },
	{ fieldName: "ExportTable", fieldSize: 8, value: "0x0000000000002000" },
	{ fieldName: "ImportTable", fieldSize: 8, value: "0x0000000000002000" },
	{ fieldName: "ResourceTable", fieldSize: 8, value: "0x0000000000002000" },
	{ fieldName: "ExceptionTable", fieldSize: 8, value: "0x0000000000002000" },
	{ fieldName: "CertificateTable", fieldSize: 8, value: "0x0000000000002000" },
	{ fieldName: "BaseRelocationTable", fieldSize: 8, value: "0x0000000000002000" },
	{ fieldName: "Debug", fieldSize: 8, value: "0x0000000000002000" },
	{ fieldName: "Architecture", fieldSize: 8, value: "0x0000000000002000" },
    { fieldName: "GlobalPtr", fieldSize: 8, value: "0x0000000000002000" },
    { fieldName: "TLSTable", fieldSize: 8, value: "0x0000000000002000" },
    { fieldName: "LoadConfigTable", fieldSize: 8, value: "0x0000000000002000" },
    { fieldName: "BoundImport", fieldSize: 8, value: "0x0000000000002000" },
    { fieldName: "IAT", fieldSize: 8, value: "0x0000000000002000" },
    { fieldName: "DelayImportDescriptor", fieldSize: 8, value: "0x0000000000002000" },
    { fieldName: "CLRRuntimeHeader", fieldSize: 8, value: "0x0000000000002000" },
    { fieldName: "Reserved", fieldSize: 8, value: "0x0000000000000000" },
]

const sectionBuffers = [new ArrayBuffer(80)];

const binaryPanel = document.querySelector("binary-panel");
binaryPanel.fields = fields;

const fieldPanel = document.querySelector("field-panel");
fieldPanel.fields = fields;

const sectionPanel = document.querySelector("section-panel");
sectionPanel.sectionBuffers = sectionBuffers;

const toolBar = document.querySelector("tool-bar");
window.addEventListener("mousemove", (e)=>{
	if(e.clientY < 33) toolBar.style.top = "0px";
	if(e.clientY > 66) toolBar.style.top = "-66px";
});

new ElementEdge(fieldPanel, (deltaX)=>{
    fieldPanel.style.flexBasis = fieldPanel.clientWidth - deltaX+"px";
    binaryPanel.style.flexBasis = binaryPanel.clientWidth + deltaX+"px";
});