#!/usr/bin/env node
/**
 * Native messaging host for GCC Compiler Extension (Node.js version)
 * Receives C/C++ source code from Chrome extension, compiles it with local GCC,
 * and returns the compiled binary as base64-encoded data.
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

/**
 * Read a message from stdin and decode it.
 * Returns the message as a Promise that resolves to an object.
 */
function readMessage() {
    return new Promise((resolve, reject) => {
        let header = Buffer.alloc(0);
        let messageBuffer = Buffer.alloc(0);
        let headerRead = false;
        let messageLength = 0;
        let totalRead = 0;

        process.stdin.on('data', (chunk) => {
            try {
                if (!headerRead) {
                    // Still reading header
                    const remainingHeader = 4 - header.length;
                    const toRead = Math.min(chunk.length, remainingHeader);
                    header = Buffer.concat([header, chunk.slice(0, toRead)]);
                    
                    if (header.length === 4) {
                        headerRead = true;
                        messageLength = header.readUInt32LE(0);
                        messageBuffer = Buffer.alloc(messageLength);
                        
                        // Check if there's more data in this chunk
                        if (chunk.length > toRead) {
                            const remainingChunk = chunk.slice(toRead);
                            const toReadMessage = Math.min(remainingChunk.length, messageLength - totalRead);
                            messageBuffer.fill(remainingChunk.slice(0, toReadMessage), totalRead);
                            totalRead += toReadMessage;
                            
                            if (totalRead >= messageLength) {
                                const message = JSON.parse(messageBuffer.toString('utf-8'));
                                process.stdin.removeAllListeners('data');
                                resolve(message);
                            }
                        }
                    }
                } else {
                    // Reading message content
                    const toRead = Math.min(chunk.length, messageLength - totalRead);
                    messageBuffer.fill(chunk.slice(0, toRead), totalRead);
                    totalRead += toRead;
                    
                    if (totalRead >= messageLength) {
                        const message = JSON.parse(messageBuffer.toString('utf-8'));
                        process.stdin.removeAllListeners('data');
                        resolve(message);
                    }
                }
            } catch (error) {
                process.stdin.removeAllListeners('data');
                reject(error);
            }
        });

        process.stdin.on('error', (error) => {
            reject(error);
        });
    });
}

/**
 * Encode a message and send it to stdout.
 */
function sendMessage(message) {
    const messageBuffer = Buffer.from(JSON.stringify(message), 'utf-8');
    
    // Write message length (4 bytes) followed by message content
    const header = Buffer.alloc(4);
    header.writeUInt32LE(messageBuffer.length, 0);
    
    process.stdout.write(header);
    process.stdout.write(messageBuffer);
}

/**
 * Compile the source code using GCC and return the compiled binary.
 */
function compileCode(sourceCode, options) {
    return new Promise((resolve, reject) => {
        try {
            // Create temp directory for compilation output
            const tempDir = 'C:\\temp\\gcc-compiler';
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir, { recursive: true });
            }

            const sourceFile = path.join(tempDir, 'x.c');
            fs.writeFileSync(sourceFile, sourceCode, 'utf-8');
            
            // Build GCC command
            const gccArgs = [];
            
            // Add architecture option if specified
            if (options.architecture) {
                gccArgs.push(options.architecture);
            }
            
            // Add optimization level
            const optimization = options.optimization || '-O2';
            gccArgs.push(optimization);
            
            // Add output format option
            const outputFormat = options.outputFormat || 'binary';
            let resultFile;
            
            if (outputFormat === 'assembly') {
                // Generate assembly output
                resultFile = "x.s";
                gccArgs.push('-S', "-o", path.join(tempDir, resultFile), sourceFile);
            } else {
                // Generate binary output (default)
                resultFile = "x.exe";
                gccArgs.push("-o", path.join(tempDir, resultFile), sourceFile);
            }
            
            // Add any additional flags
            const additionalFlags = options.flags || [];
            gccArgs.push(...additionalFlags);
            
            // Execute GCC
            const gccProcess = spawn('gcc', gccArgs);
            
            let stdout = '';
            let stderr = '';
            
            gccProcess.stdout.on('data', (data) => {
                stdout += data.toString();
            });
            
            gccProcess.stderr.on('data', (data) => {
                stderr += data.toString();
            });
            
            //// Set timeout
            //const timeout = setTimeout(() => {
            //    gccProcess.kill();
            //    resolve({
            //        success: false,
            //        error: 'Compilation timeout (30 seconds)'
            //    });
            //}, 30000);
            
            gccProcess.on('close', (code) => {
                //clearTimeout(timeout);
                
                if (code !== 0) {
                    resolve({
                        success: false,
                        error: `Compilation failed: ${stderr}`
                    });
                    return;
                }
                
                // Return the output file path instead of the binary data
                if (fs.existsSync(path.join(tempDir, resultFile))) {
                    const stats = fs.statSync(path.join(tempDir, resultFile));
                    resolve({
                        success: true,
                        resultFile: resultFile,
                        size: stats.size,
                        format: outputFormat
                    });
                } else {
                    resolve({
                        success: false,
                        error: 'Compilation succeeded but output file not found'
                    });
                }
            });
            
            gccProcess.on('error', (error) => {
                clearTimeout(timeout);
                
                if (error.code === 'ENOENT') {
                    resolve({
                        success: false,
                        error: 'GCC compiler not found. Please ensure GCC is installed and in PATH.'
                    });
                } else {
                    resolve({
                        success: false,
                        error: `Error during compilation: ${error.message}`
                    });
                }
            });
            
        } catch (error) {
            resolve({
                success: false,
                error: `Error during compilation: ${error.message}`
            });
        }
    });
}

/**
 * Main loop for the native messaging host.
 */
async function main() {
    try {
        while (true) {
            // Read message from Chrome extension
            const message = await readMessage();
            
            // Extract source code and options
            const sourceCode = message.sourceCode || '';
            const options = message.options || {};
            
            if (!sourceCode) {
                sendMessage({
                    success: false,
                    error: 'No source code provided'
                });
                continue;
            }
            
            // Compile the code
            const result = await compileCode(sourceCode, options);
            
            // Send result back to Chrome extension
            sendMessage(result);
        }
    } catch (error) {
        // Send error message if something goes wrong
        sendMessage({
            success: false,
            error: `Native host error: ${error.message}`
        });
        process.exit(1);
    }
}

// Start the main loop
main();