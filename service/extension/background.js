const FILE_SERVER_URL = 'http://127.0.0.1:8080';

// Listen for messages from external webpages (externally_connectable)
chrome.runtime.onMessageExternal.addListener((request, sender, sendResponse) => {
	compile(request.sourceCode, request.options)
		.then(url => sendResponse({ success: true, url: url }))
		.catch(error => sendResponse({ success: false, error: error.message }));
	return true; // Keep message channel open for async response
});

// Function to compile code using native messaging
let port = null;
function compile(sourceCode, options = {}) {
	return new Promise((resolve, reject) => {
		// Create a connection to the native host
		port = chrome.runtime.connectNative('com.binarylive.gcc.compiler');
		port.onMessage.addListener((response) => {
			if(response.success) resolve(FILE_SERVER_URL+"/"+response.resultFile);
			else reject(new Error(response.error || 'Compilation failed'));
			port.disconnect();
		});
		port.onDisconnect.addListener(() => {
			if (chrome.runtime.lastError) {
				reject(new Error(chrome.runtime.lastError.message));
			}
			port = null;
		});
		// Send the source code and compilation options to the native host
		port.postMessage({
			sourceCode: sourceCode,
			options: options || {
				outputFormat: 'binary', // 'binary' or 'assembly'
				optimization: '-O2',
				architecture: '-m64'
			}
		});
	});
}

// Handle extension installation
chrome.runtime.onInstalled.addListener(() => {
	console.log('GCC Compiler Extension installed');
});