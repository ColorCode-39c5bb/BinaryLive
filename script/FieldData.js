/**
 * 
 * @param {Object} rawFieldData
 */
export default function FieldData(rawFieldData){
	Object.assign(this, rawFieldData);
	this.byteSpan = [];
	this.src = null;

	Object.defineProperty(this, "address", {get: function() {
		if(!this.parentFieldData) return 0;
		const changeHistory = this.parentFieldData.childrenChangeHistory;
		if(this.historyPointer < changeHistory.length){
			for(;this.historyPointer<changeHistory.length; ++this.historyPointer){
				if(changeHistory[this.historyPointer].address<this._address)
					this._address += changeHistory[this.historyPointer].delta;
				else
					continue;
			}
		};
		return this._address+this.parentFieldData.address;
	}});
	Object.defineProperty(this, "lastFieldData", {get: function() {
		if(!this.parentFieldData) return null;
		const children = this.parentFieldData.children;
		const index = children.indexOf(this);
		return children[index-1];
	}});
	Object.defineProperty(this, "nextFieldData", {get: function() {
		if(!this.parentFieldData) return null;
		const children = this.parentFieldData.children;
		const index = children.indexOf(this);
		return children[index+1];
	}});
}

FieldData.prototype.refresh = function(arrayBuffer){
	this.data = arrayBuffer;
	const children = this.children;
	if(!children) return;

	this.childrenChangeHistory = [];
	this.historyPointer = 0;
	for(let i=0, address=0; i<children.length; i++){
		children[i].parentFieldData = this;
		children[i]._address = address;
		const address_ = address+children[i].size;
		children[i].refresh(arrayBuffer?.slice(address, address_));
		address = address_;
	}
	this.data = null;
}

FieldData.prototype.changeThis = function(rawFieldData){
	rawFieldData = this.changeThisCustom(rawFieldData);
	const delta = rawFieldData.size-this.size;
	Object.assign(this, rawFieldData);
	this.refresh(this.data);
	this.fieldElement.render(this);
	if(!this.parentFieldData) return;
	this.parentFieldData.childrenChangeHistory.push({
		address: this._address, 
		delta: delta
	});
}

FieldData.prototype.pushChild = function(rawFieldData){
	const fieldData = this.newChildData(rawFieldData);
	fieldData.parentFieldData = this;
	fieldData._address = this.size;
	this.children.push(fieldData);
	this.size += fieldData.size;
	fieldData.refresh(fieldData.data);
	this.fieldElement.render(this);
	this.pushChildCustom(fieldData);
	if(!this.parentFieldData) return;
	this.parentFieldData.childrenChangeHistory.push({
		address: this._address, 
		delta: fieldData.size
	});
	return fieldData;
}

FieldData.prototype.removeChild = function(fieldData){
	const children = this.children;
	const index = children.indexOf(fieldData);
	if(index == -1) return;
	for(let i=index; i<children.length-1; i++){
		children[i] = children[i+1];
	}
	children.pop();
	this.size -= fieldData.size;
	this.fieldElement.render(this);
	if(!this.parentFieldData) return;
	this.parentFieldData.childrenChangeHistory.push({
		address: this._address, 
		delta: -fieldData.size
	});
}




const COFFHeaderFields=[
	new FieldData({ "name":"Machine", "size":2 }),
	new FieldData({ "name":"NumberOfSections", "size":2 }),
	new FieldData({ "name":"TimeDateStamp", "size":4 }),
	new FieldData({ "name":"PointerToSymbolTable", "size":4, jumpable:true }),
	new FieldData({ "name":"NumberOfSymbols", "size":4 }),
	new FieldData({ "name":"SizeOfOptionalHeader", "size":2 }),
	new FieldData({ "name":"Characteristics_COFFHeader", "size":2 }),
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
		if(!COFFHeaderFields[5].data) return this._size;
		this._size = new Uint16Array(COFFHeaderFields[5].data)[0];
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
        if(!COFFHeaderFields[1].data) return 0;
		const SectionHeadersSize = new Uint16Array(COFFHeaderFields[1].data)[0]*40;
		if(OptionalHeaderFields[10].data){ //向FileAlignment(OptionalHeaderFields[10])上取整
			const FileAlignment = new Uint32Array(OptionalHeaderFields[10].data)[0];
			return Math.ceil(
				(	(PEFieldData.children[3].size + PEFieldData.children[2].size
					+ PEFieldData.children[1].size + PEFieldData.children[0].size
					+ SectionHeadersSize )
				/ FileAlignment)
			) * FileAlignment
			- (PEFieldData.children[3].size + PEFieldData.children[2].size
			+ PEFieldData.children[1].size + PEFieldData.children[0].size);
		}else{
			return SectionHeadersSize;
		}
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
		const NumberOfSections = new Uint16Array(COFFHeaderFields[1].data)[0];
		this._children.length = NumberOfSections;
		SectionsFieldData.children.length = NumberOfSections;
		RelocationTablesFieldData.children.length = NumberOfSections;
		let SectionsSize = 0;
		let RelocationTablesSize = 0;
		for(let i=0; i<NumberOfSections; i++){
			const data = this.data.slice(i*40, (i+1)*40);
			const name = new TextDecoder().decode(data.slice(0, 8));
			const SizeOfRawData = new Uint32Array(data.slice(16, 20))[0];
			const PointerToRawData = new Uint32Array(data.slice(20, 24))[0];
			const PointerToRelocations = new Uint32Array(data.slice(24, 28))[0];
			const NumberOfRelocations = new Uint16Array(data.slice(32, 34))[0];

			if(this._children[i]){
				Object.assign(this._children[i], {name, data});
				Object.assign(SectionsFieldData.children[i], {
					name: this._children[i].name,
					size: SizeOfRawData, 
					data: this.parentFieldData.data.slice(PointerToRawData, PointerToRawData+SizeOfRawData),
				});
				Object.assign(RelocationTablesFieldData.children[i], {
					name: this._children[i].name,
					size: NumberOfRelocations*10,
					data: this.parentFieldData.data.slice(PointerToRelocations, PointerToRelocations+NumberOfRelocations*10),
				});
			}else{
				this._children[i] = this.newChildData({data});
				SectionsFieldData.children[i] = SectionsFieldData.newChildData({
					name: this._children[i].name,
					size: SizeOfRawData, 
					data: this.parentFieldData.data.slice(PointerToRawData, PointerToRawData+SizeOfRawData),
				});
				RelocationTablesFieldData.children[i] = RelocationTablesFieldData.newChildData({
					name: this._children[i].name,
					size: NumberOfRelocations*10,
					data: this.parentFieldData.data.slice(PointerToRelocations, PointerToRelocations+NumberOfRelocations*10),
				});
			}
			SectionsSize += SizeOfRawData;
			RelocationTablesSize += NumberOfRelocations*10;
			this._children[i].section = SectionsFieldData.children[i];
			this._children[i].relocationTable = RelocationTablesFieldData.children[i];
			SectionsFieldData.children[i].sectionHeader = this._children[i];
			RelocationTablesFieldData.children[i].sectionHeader = this._children[i];
		}
		SectionsFieldData.size = SectionsSize;
		RelocationTablesFieldData.size = RelocationTablesSize;
		return this._children;
    }
});


const SectionFieldDataRaw = { "name":"Section", children:[], resizeable:true, writable:true };
function sectionPushChildCustom(fieldData){
	return fieldData;
};
function sectionChangeThisCustom(rawFieldData){
	rawFieldData.size = rawFieldData.data.length;
	return rawFieldData;
};
SectionFieldDataRaw.clone = function(){
	const sectionFieldDataRaw = structuredClone({ "name":"Section", children:[], resizeable:true, writable:true });
	sectionFieldDataRaw.pushChildCustom = sectionPushChildCustom;
	sectionFieldDataRaw.changeThisCustom = sectionChangeThisCustom;
	return sectionFieldDataRaw;
};
const SectionsFieldData = new FieldData({ "name":"Sections", children:[], size:0,
	newChildData:function(rawFieldData){
		const sectionFieldDataRaw = SectionFieldDataRaw.clone();
		Object.assign(sectionFieldDataRaw, rawFieldData);
		const sectionFieldData = new FieldData(sectionFieldDataRaw);
		sectionFieldData._children = sectionFieldData.children;
		sectionFieldData._children[0] = new FieldData({name: "Default"});
		Object.defineProperty(sectionFieldData, "children", {
			get:function(){
				if(!this.data) return this._children;
				this._children.length = 1;
				Object.assign(this._children[0], {data: this.data, size: this.size});
				return this._children;
			}
		});
		return sectionFieldData;
	},
	pushChildCustom:function(fieldData){
		return;
	},
	changeThisCustom:function(rawFieldData){
		return rawFieldData;
	}
});


const SymbolTableFields = [
    new FieldData({ "name": "Name_Symbol", "size": 8 }),        // short name (8 bytes) or zero + offset into string table
    new FieldData({ "name": "Value", "size": 4 }),              // symbol value (offset within section)
    new FieldData({ "name": "SectionNumber", "size": 2 }),      // section number (0 = external)
    new FieldData({ "name": "Type", "size": 2 }),               // symbol type
    new FieldData({ "name": "StorageClass", "size": 1 }),       // storage class
    new FieldData({ "name": "NumberOfAuxSymbols", "size": 1 }), // number of auxiliary symbols
];
const SymbolTableRaw = { "name":"SymbolTable", "size":18, children:SymbolTableFields };
SymbolTableRaw.clone = function(){
	const symbolTableRaw = structuredClone({ "name":"SymbolTable", "size":18, children:SymbolTableFields });
	for(let i=0; i<symbolTableRaw.children.length; i++){
		symbolTableRaw.children[i] = new FieldData(symbolTableRaw.children[i]);
	}
	return symbolTableRaw;
};
const SymbolTablesFieldData = new FieldData({ "name":"SymbolTables", "size":0, children:[], resizeable:true, 
	newChildData:function(rawFieldData){
		const symbolTableRaw = SymbolTableRaw.clone();
		Object.assign(symbolTableRaw, rawFieldData);
		return new FieldData(symbolTableRaw);
	},
});
Object.defineProperty(SymbolTablesFieldData, "size", {
	get:function(){
		if(!COFFHeaderFields[4].data) return 0;
		return new Uint32Array(COFFHeaderFields[4].data)[0]*18;
	},
	set:function(value){
		if(!COFFHeaderFields[4].data) COFFHeaderFields[4].data = new Uint32Array(1).buffer;
		new Uint32Array(COFFHeaderFields[4].data)[0] = value/18;
	}
});
SymbolTablesFieldData._children = SymbolTablesFieldData.children;
Object.defineProperty(SymbolTablesFieldData, "children", {
	get:function(){
		if(!this.data) return this._children;
		const NumberOfSymbols = this.size/18;
		this._children.length = NumberOfSymbols;
		for(let i=0; i<NumberOfSymbols; i++){
			const data = this.data.slice(i*18, (i+1)*18);
			const name = new TextDecoder().decode(data.slice(0, 8));
			if(this._children[i]){
				Object.assign(this._children[i], {data, name});
			}else{
				this._children[i] = this.newChildData({data, name});
			}
		}
		return this._children;
	}
});


const StringTableFieldData = new FieldData({"name":"StringTable", children:[]});
StringTableFieldData._size = 0;
Object.defineProperty(StringTableFieldData, "size", {
	get:function(){
		if(!this.parentFieldData.data) return this._size;
		this._size = this.parentFieldData.data.byteLength - this.address;
		return this._size;
	},
	set:function(value){
		this._size = value;
	}
});
StringTableFieldData._children = StringTableFieldData.children;
StringTableFieldData._children[0] = new FieldData({name: "0"});
Object.defineProperty(StringTableFieldData, "children", {
	get:function(){
		if(!this.data) return this._children;
		this._children.length = 1;
		Object.assign(this._children[0], {name: new Uint32Array(this.data.slice(0,4))[0]?.toString(16).toUpperCase() || "0", size: 4});
		const strings = new TextDecoder().decode(this.data.slice(4)).split("\0");
		for(let i=1, string=strings[i-1]; string; i++, string=strings[i-1]){
			if(this._children[i]){
				Object.assign(this._children[i], {name: string, size: string.length+1});
			}else{
				this._children[i] = new FieldData({name: string, size: string.length+1});
			}
		}
		return this._children;
	}
});


const DOSFieldData = new FieldData({"name":"DOS"});
DOSFieldData._size = 0x80;
Object.defineProperty(DOSFieldData, "size", {
	get:function(){
		if(!PEFieldData.data) return this._size;
		this._size = new Uint32Array(PEFieldData.data.slice(0x3c, 0x40))[0];
		return this._size;
	}
});


const PEFields=[
	DOSFieldData,
	new FieldData({"name":"Signature", "size":4}),
	new FieldData({"name":"COFFHeader", "size":20, children:COFFHeaderFields}),
	OptionalHeaderFieldData,
    SectionHeadersFieldData,
    SectionsFieldData,
	SymbolTablesFieldData,
	StringTableFieldData
];
const PEFieldData = new FieldData({ "name":"PE", children:PEFields, writable:true,
	changeThisCustom:function(rawFieldData){
		rawFieldData.size = rawFieldData.data.length;
		return rawFieldData;
	}
});




//COFF
const RelocationTableFields=[
    { "name":"VirtualAddress_Relocation", "size":4 },
    { "name":"SymbolTableIndex", "size":4 },
    { "name":"Type", "size":2 },
];
const RelocationTableRaw = { "name":"RelocationTable", "size":10, children:RelocationTableFields };
RelocationTableRaw.clone = function(){
	const relocationTableRaw = structuredClone({ "name":"RelocationTable", "size":10, children:RelocationTableFields });	
	for(let i=0; i<relocationTableRaw.children.length; i++){
		relocationTableRaw.children[i] = new FieldData(relocationTableRaw.children[i]);
	}
	return relocationTableRaw;
};
const SectionRelocationTablesRaw = { "name":"RelocationTables", "size":0, children:[] };
function relocationtablePushChildCustom(fieldData){
	return fieldData;
};
function relocationtableChangeThisCustom(rawFieldData){
	rawFieldData.size = rawFieldData.data.length;
	return rawFieldData;
};
SectionRelocationTablesRaw.clone = function(){
	const sectionRelocationTableFieldDataRaw = structuredClone({ "name":"RelocationTables", "size":0, children:[]});
	for(let i=0; i<sectionRelocationTableFieldDataRaw.children.length; i++){
		sectionRelocationTableFieldDataRaw.children[i] = new FieldData(sectionRelocationTableFieldDataRaw.children[i]);
	}
	sectionRelocationTableFieldDataRaw.newChildData = function(rawFieldData){
		const relocationItemFieldDataRaw = RelocationTableRaw.clone();
		Object.assign(relocationItemFieldDataRaw, rawFieldData);
		return new FieldData(relocationItemFieldDataRaw);
	}
	sectionRelocationTableFieldDataRaw.pushChildCustom = relocationtablePushChildCustom;
	sectionRelocationTableFieldDataRaw.changeThisCustom = relocationtableChangeThisCustom;
	return sectionRelocationTableFieldDataRaw;
};
const RelocationTablesFieldData = new FieldData({ "name":"RelocationTables", "size":0, children:[], resizeable:true, 
	newChildData:function(rawFieldData){
		const relocationTableRaw = SectionRelocationTablesRaw.clone();
		Object.assign(relocationTableRaw, rawFieldData);
		const relocationTableFieldData = new FieldData(relocationTableRaw);
		relocationTableFieldData._children = relocationTableFieldData.children;
		Object.defineProperty(relocationTableFieldData, "children", {
			get:function(){
				if(!this.data) return this._children;
				const NumberOfRelocations = this.size/10;
				this._children.length = NumberOfRelocations;
				for(let i=0; i<NumberOfRelocations; i++){
					if(this._children[i]){
						Object.assign(this._children[i], {data:this.data.slice(i*10, (i+1)*10)});
					}else{
						this._children[i] = this.newChildData({data:this.data.slice(i*10, (i+1)*10)});
					}
				}
				return this._children;
			}
		});
		return relocationTableFieldData;
	},
});


const COFFFields=[
	new FieldData({"name":"COFFHeader", "size":20, children:COFFHeaderFields}),
    SectionHeadersFieldData,
	SectionsFieldData,
	RelocationTablesFieldData,
	SymbolTablesFieldData,
    StringTableFieldData,
];
const COFFFieldData = new FieldData({ "name":"COFF", children:COFFFields, writable:true,
	changeThisCustom:function(rawFieldData){
		rawFieldData.size = rawFieldData.data.length;
		return rawFieldData;
	}
});

PEFieldData.refresh(PEFieldData.data);
FieldData.PEFieldData = PEFieldData;
COFFFieldData.refresh(COFFFieldData.data);
FieldData.COFFFieldData = COFFFieldData;