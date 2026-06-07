import templatePromise from "../template.js";
templatePromise.then((templateDocument)=>{
	EditBox.template = templateDocument.getElementById("edit-box");
	customElements.define("edit-box", EditBox);
});
export default function EditBox(){
	const _this = Reflect.construct(HTMLElement, [], EditBox);
	_this.attachShadow({mode: "open"});
	_this.initShadowStyle();
	_this.vHandler = null;
	
	const fragment = EditBox.template.content.cloneNode(true);
	_this.textarea = fragment.querySelector("textarea");
    _this.fieldnameInput = fragment.querySelector("input[name='fieldname']");
	//一系列初始化操作
	fragment.querySelector("#x").addEventListener("click", function(){
		_this.style.display = "none";
	});
	const form = fragment.querySelector("form");
	form.addEventListener("submit", function(e){
		e.preventDefault();
		_this.vHandler(new FormData(this));
		_this.vHandler = null;
		_this.style.display = "none";
	});
	const c_options = fragment.querySelector("#c-options");
	const srctypeinputs = form.elements["srctype"];
	Array.from(srctypeinputs).forEach((input) => {
		input.addEventListener("change", function(){
			if(srctypeinputs.value=="c") c_options.style.display = "inline-block";
			else c_options.style.display = "none";
		});
	});
	//fragment.querySelectorAll("input[name='srctype']").forEach((input) => {
	//	input.addEventListener("change", function(){
	//		if(this.value!="c") return;
	//		if(this.checked) c_options.style.display = "inline-block";
	//		else c_options.style.display = "none";
	//	});
	//});


	_this.shadowRoot.appendChild(fragment);
	return _this;
}
Object.setPrototypeOf(EditBox.prototype, HTMLElement.prototype);
Object.defineProperty(EditBox.prototype, "observedAttributes", {get: function() {return ["value"]}});
EditBox.prototype.connectedCallback = function(){
	
}
EditBox.prototype.attributeChangedCallback = function(name, oldValue, newValue){
	
}
EditBox.prototype.disconnectedCallback = function(){
	
}
EditBox.prototype.adoptedCallback = function(){
	
}
EditBox.prototype.render = function(fieldData){
	this.fieldnameInput.value = fieldData?.name;
	this.style.display = "block";
}
