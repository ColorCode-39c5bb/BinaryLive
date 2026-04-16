import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	CodeBlock.template = templateDocument.getElementById("code-block");
	customElements.define("code-block", CodeBlock);
});
export default function CodeBlock(blockData){
	const _this = Reflect.construct(HTMLElement, [], CodeBlock);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
	blockData.blockElement = _this;
	blockData.byteSpan = [];
	_this.blockData = blockData;
    window.globalSymbolTable.set(blockData.name, blockData);

	const fragment = CodeBlock.template.content.cloneNode(true);
	//一系列初始化操作
	const nameSpan = fragment.querySelector("#block-name");
	nameSpan.textContent = blockData.name;
	
	let unfolded = 0;
	nameSpan.addEventListener("click", function(e){
		console.log("click");
		e.stopPropagation();
		if(!_this.blockData.blocks) return;
		_this.blockData.blocks.forEach(bd=>bd.blockElement.style.display = ["block", "none"][unfolded]);
		unfolded = (unfolded+1)%2;
	});
	nameSpan.addEventListener("dblclick", function(e){
		if(!_this.blockData.data) return;
		console.log("dblclick to render");
		CodeBlock.binaryPanel.render(_this.blockData);
	});
	_this.addEventListener("mouseenter", function(e){
		this.blockData.byteSpan.forEach(span=>span.style.backgroundColor = "red");
	});
	_this.addEventListener("mouseleave", function(e){
		this.blockData.byteSpan.forEach(span=>span.style.backgroundColor = "transparent");
	});

	if(blockData.resizeable){
		const addBtn = fragment.querySelector("#add");
		addBtn.style.display = "block";
		addBtn.addEventListener("click", function(e){
            CodeBlock.editBox.targetBlockData = this.blockData;
            CodeBlock.editBox.style.display = "block";
        });
	}

	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(CodeBlock.prototype, HTMLElement.prototype);
Object.defineProperty(CodeBlock.prototype, "observedAttributes", {get: function() {return ["value"]}});
CodeBlock.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
CodeBlock.prototype.disconnectedCallback = function(){
	
}
CodeBlock.prototype.adoptedCallback = function(){
	
}
CodeBlock.prototype.addChildBlockElement = function(blockData){
    blockData.parentBlockData = this.blockData;
    let indexBlock = this.blockData.blocks.indexOf(blockData);
    if(indexBlock==-1) indexBlock = this.blockData.blocks.length;
    blockData.lastBlockData = this.blockData.blocks[indexBlock-1];
    if(blockData.lastBlockData) blockData.lastBlockData.nextBlockData = blockData; //如果此BlockData是第一个,则跳过设置lastBlockData.nextBlockData
    const blockElement = new CodeBlock(blockData);
    blockElement.style.display = "none";
    //CodeBlock.container.appendChild(blockElement);
    this.shadowRoot.appendChild(blockElement);
}

CodeBlock.prototype.render = function(){
    if(this.blockData.blocks){
        for(let i=0, address=this.blockData.address; i<this.blockData.blocks.length; i++){;
            const blockData = this.blockData.blocks[i];
            blockData.address = address;
            blockData.historyPointer = 0;
            blockData.parentBlockData = this.blockData;
            blockData.lastBlockData = this.blockData.blocks[i-1];
            blockData.nextBlockData = this.blockData.blocks[i+1];
            const blockElement = new CodeBlock(blockData);
            blockElement.style.display = "none";
            //CodeBlock.container.appendChild(blockElement);
            this.shadowRoot.appendChild(blockElement);
            address += blockData.size;
        }
        this.blockData.data = null;
        this.blockData.historyPointer = null;
        Object.defineProperty(this.blockData, "address", {get: function(){
            let bd = this;
            while(bd.blocks) bd = bd.blocks[0];
            return bd.address;
        }});
        Object.defineProperty(this.blockData, "size", {get: function(){
            return this.blocks.reduce((sum, bd)=>sum+bd.size, 0);
        }});
    }else{
        this.blockData._address = this.blockData.address;
        Object.defineProperty(this.blockData, "address", {get: function() {
            const changeHistory = window.changeHistory;
            if(this.historyPointer < changeHistory.length){
                for(;this.historyPointer<changeHistory.length; ++this.historyPointer){
                    if(changeHistory[this.historyPointer].address<this._address)
                        this._address += changeHistory[this.historyPointer].delta;
                    else
                        continue;
                }
            };
            return this._address;
        }});
    }

}

CodeBlock.prototype.refresh = function(data){
	if(!this.blockData.blocks){
        this.blockData.data = data;
        return
    };

	for(let i=0, address=0; i<this.blockData.blocks.length; i++){
		const blockData = this.blockData.blocks[i];
		const address_ = address+blockData.size;
		// if(address_ > data.length) break;
        blockData._address = this.blockData.address + address;//getter更新所有改变,historyPointer指向最新变化
        blockData.historyPointer = this.blockData.historyPointer;
		blockData.blockElement.render(data.slice(address, address_));
		address = address_;
	}
}
