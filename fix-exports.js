const fs = require('fs');
const path = require('path');

function fixExports(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix named imports to default imports
    content = content.replace(/import \{ ([^}]+) \} from/g, 'import $1 from');
    
    // Fix component exports
    if (content.includes('export const ') && content.includes('= ({')) {
        const name = content.match(/export const (\w+)/)?.[1];
        if (name) {
            content = content.replace(`export const ${name}`, `const ${name}`);
            if (!content.includes(`export default ${name}`)) {
                content += `\n\nexport default ${name};`;
            }
        }
    }
    
    fs.writeFileSync(filePath, content);
}

const walk = (dir) => {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            walk(filePath);
        } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
            fixExports(filePath);
        }
    });
};

walk('./src');
console.log('✅ Fixed all export issues!');
