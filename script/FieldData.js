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