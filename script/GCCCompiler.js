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

	return new Promise((resolve, reject)=>{
		chrome.runtime.sendMessage(
			this.extensionId, 
			{sourceCode, options}, 
			(result)=>{
				if(!result.success) reject(new Error(result.error));
				fetch(result.url).then(response=>{
					if(response.ok) resolve(response.arrayBuffer());
					else reject(new Error("Failed to fetch the compiled output"));
				});
			}
		);
	});
}