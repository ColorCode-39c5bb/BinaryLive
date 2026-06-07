import {
	COFFHeaderFieldData,
	SectionsFieldData,
	SymbolTablesFieldData,
    StringTableFieldData,
} from "./COFF.js"
import FieldData from "../FieldData.js";

//OptionalHeaderFieldData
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
const OptionalHeaderFieldData = new FieldData({"name":"OptionalHeader", children:OptionalHeaderFields});
OptionalHeaderFieldData._size = 0xF0;
Object.defineProperty(OptionalHeaderFieldData, "size", {
	get:function(){
		if(!COFFHeaderFieldData.children[5].data) return this._size;
		this._size = new Uint16Array(COFFHeaderFieldData.children[5].data)[0];
		return this._size;
	}
});
OptionalHeaderFieldData._children = Array.from(OptionalHeaderFields);
Object.defineProperty(OptionalHeaderFieldData, "children", {
	get:function(){
		if(!this.data) return this._children;
		const size = this.size;
		let address = 0, i = 0;
		while(address < size){
			this._children[i] = OptionalHeaderFields[i];
			address += this._children[i].size;
			i++;
		}
		for(let j=i; j<this._children.length; j++)
			this._children[j].fieldElement = null;
		this._children.length = i;
		return this._children;
	}
});

//SectionHeadersFieldData
const SectionHeaderFields=[
	{ "name":"Name_SectionHeader", "size":8 },
	{ "name":"VirtualSize", "size":4 },
	{ "name":"VirtualAddress_SectionHeader", "size":4 },
	{ "name":"SizeOfRawData", "size":4 },
	{ "name":"PointerToRawData", "size":4, jumpable:true },
	{ "name":"PointerToRelocations", "size":4, jumpable:true },
	{ "name":"PointerToLinenumbers", "size":4 },
	{ "name":"NumberOfRelocations", "size":2 },
	{ "name":"NumberOfLinenumbers", "size":2 },
	{ "name":"Characteristics_SectionHeader", "size":4 },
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
	newChildData:function(rawFieldData){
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
		return new FieldData(sectionHeaderFieldDataRaw);
	},
	pushChildCustom:function(fieldData){
		fieldData.section = SectionsFieldData.pushChild({
			name: fieldData.name,
			size: new Uint32Array(fieldData.children[3].data)[0],
		});
		fieldData.section.sectionHeader = fieldData;
	},
	changeThisCustom:function(rawFieldData){
		return rawFieldData;
	}
});
Object.defineProperty(SectionHeadersFieldData, "size", {
    get:function(){
		const NumberOfSections = COFFHeaderFieldData.children[1];
		const SizeOfHeaders = OptionalHeaderFieldData.children[19];
        if(!NumberOfSections.data){
			this.size = 0;
			return 0;
		}
		let sizeofheaders = new Uint32Array(SizeOfHeaders.data)[0];
		if(!sizeofheaders){
			const filealignment = new Uint32Array(OptionalHeaderFields[10].data)[0];
			sizeofheaders = PEFields.slice(0,4).reduce((acc, cur)=>acc+cur.size, 0)+new Uint16Array(NumberOfSections.data)[0]*40;
			sizeofheaders = Math.ceil(sizeofheaders/filealignment)*filealignment;
		}
		return sizeofheaders - this.address;
    },
    set:function(value){
		const NumberOfSections = COFFHeaderFieldData.children[1];
		if(!NumberOfSections.data) NumberOfSections.data = new Uint16Array(1).buffer;
        new Uint16Array(NumberOfSections.data)[0] = value/40;
    }
});
SectionHeadersFieldData._children = SectionHeadersFieldData.children;
Object.defineProperty(SectionHeadersFieldData, "children", {
    get:function(){
		if(!this.data) return this._children;
		const NumberOfSections = new Uint16Array(COFFHeaderFieldData.children[1].data)[0];
		this._children.length = NumberOfSections;
		SectionsFieldData.children.length = NumberOfSections;
		let SectionsSize = 0;
		for(let i=0; i<NumberOfSections; i++){
			const data = this.data.slice(i*40, (i+1)*40);
			const name = new TextDecoder().decode(data.slice(0, 8));
			const SizeOfRawData = new Uint32Array(data.slice(16, 20))[0];
			const PointerToRawData = new Uint32Array(data.slice(20, 24))[0];

			if(this._children[i]){
				Object.assign(this._children[i], {name, data});
				Object.assign(SectionsFieldData.children[i], {
					name: this._children[i].name,
					size: SizeOfRawData, 
					data: PEFieldData.data.slice(PointerToRawData, PointerToRawData+SizeOfRawData),
				});
			}else{
				this._children[i] = this.newChildData({data});
				SectionsFieldData.children[i] = SectionsFieldData.newChildData({
					name: this._children[i].name,
					size: SizeOfRawData, 
					data: PEFieldData.data.slice(PointerToRawData, PointerToRawData+SizeOfRawData),
				});
			}
			SectionsSize += SizeOfRawData;
			this._children[i].section = SectionsFieldData.children[i];
			SectionsFieldData.children[i].sectionHeader = this._children[i];
		}
		SectionsFieldData.size = SectionsSize;
		return this._children;
    }
});

//DOSFieldData
const DOSFieldData = new FieldData({"name":"DOS"});
DOSFieldData._size = 0x80;
Object.defineProperty(DOSFieldData, "size", {
	get:function(){
		if(!PEFieldData.data) return this._size;
		this._size = new Uint32Array(PEFieldData.data.slice(0x3c, 0x40))[0];
		return this._size;
	}
});

//PEFieldData
const PEFields=[
	DOSFieldData,
	new FieldData({"name":"Signature", "size":4}),
	COFFHeaderFieldData,
	OptionalHeaderFieldData,
    SectionHeadersFieldData,
    SectionsFieldData,
	SymbolTablesFieldData,
	StringTableFieldData
];
const PEFieldData = new FieldData({ "name":"PE", data:null, children:PEFields, writable:true,
	changeThisCustom:function(rawFieldData){
		rawFieldData.size = rawFieldData.data.length;
		return rawFieldData;
	}
});
PEFieldData.refresh(PEFieldData.data);

export default PEFieldData;