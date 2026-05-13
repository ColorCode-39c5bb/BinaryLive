export default function GCCCompiler(){
	this.extensionId = null;
	this.isExtensionAvailable = false;
}

GCCCompiler.prototype.initialize = function(extensionId){
	this.extensionId = extensionId;
	if (chrome && chrome.runtime) {
		this.isExtensionAvailable = true;
		console.log('GCC Compiler Extension is available');
		return true;
	} else {
		console.warn('GCC Compiler Extension is not available');
		return false;
	}
}

GCCCompiler.prototype.compile = function(sourceCode, options){
    if (!this.isExtensionAvailable) throw new Error('GCC Compiler Extension is not available. Please install the extension first.');
    if (!sourceCode || typeof sourceCode!='string') throw new Error('Source code must be a non-empty string');

	return new Promise((resolve, reject)=>{
		chrome.runtime.sendMessage(
			this.extensionId, 
			{sourceCode, options}, 
			(result)=>fetch(result.url).then(response=>{
				if(response.ok) response.arrayBuffer().then(ab=>resolve(ab));
				else reject(new Error("Failed to fetch the compiled output"));
			})
		);
	});
}