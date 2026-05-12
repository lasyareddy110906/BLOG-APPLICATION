import fs from 'fs';
import path from 'path';

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? 
            walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

const targetDir = 'c:\\ATP\\week-7\\Blog Application\\Frontend\\src';

walkDir(targetDir, function(filePath) {
    if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;
        
        // Remove localhost URLs
        content = content.replace(/" http:\/\/localhost:4000/g, '"');
        content = content.replace(/"http:\/\/localhost:4000/g, '"');
        content = content.replace(/`http:\/\/localhost:4000/g, '`');
        
        // Fix authStore.js specific replacements for `${API}`
        if (filePath.endsWith('authStore.js')) {
            content = content.replace(/\$\{API\}/g, '');
        }

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated: ${filePath}`);
        }
    }
});
