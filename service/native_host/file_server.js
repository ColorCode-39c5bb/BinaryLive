#!/usr/bin/env node
/**
 * Simple file server for GCC Compiler Extension
 * Serves compiled files from C:\temp\gcc-compiler\ directory
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const FILES_DIR = 'C:\\temp\\gcc-compiler';

// Create files directory if it doesn't exist
if (!fs.existsSync(FILES_DIR)) {
    fs.mkdirSync(FILES_DIR, { recursive: true });
    console.log(`Created directory: ${FILES_DIR}`);
}

const server = http.createServer((req, res) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.statusCode = 200;
        res.end();
        return;
    }
    
    if (req.method !== 'GET') {
        res.statusCode = 405;
        res.end('Method Not Allowed');
        return;
    }
    
    // Get file path
    let filePath = path.join(FILES_DIR, req.url === '/' ? '' : req.url);
    
    // Remove leading slash if present
    if (filePath.startsWith('\\') || filePath.startsWith('/')) {
        filePath = filePath.substring(1);
    }
    
    // Security check: ensure file is within FILES_DIR
    const relativePath = path.relative(FILES_DIR, filePath);
    if (relativePath.startsWith('..')) {
        res.statusCode = 403;
        res.end('Forbidden');
        return;
    }
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
        res.statusCode = 404;
        res.end('File Not Found');
        return;
    }
    
    // Get file stats
    const stats = fs.statSync(filePath);
    
    // If it's a directory, list files
    if (stats.isDirectory()) {
        const files = fs.readdirSync(filePath);
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ files }));
        return;
    }
    
    // Serve the file
    const ext = path.extname(filePath).toLowerCase();
    const contentType = {
        '.exe': 'application/octet-stream',
        '.s': 'text/plain',
        '.o': 'application/octet-stream',
        '.bin': 'application/octet-stream'
    }[ext] || 'application/octet-stream';
    
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', stats.size);
    
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
    
    fileStream.on('error', (err) => {
        console.error('Error serving file:', err);
        res.statusCode = 500;
        res.end('Internal Server Error');
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`File server running at http://127.0.0.1:${PORT}`);
    console.log(`Serving files from: ${FILES_DIR}`);
    console.log('Press Ctrl+C to stop');
});