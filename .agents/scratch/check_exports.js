const fs = require('fs');
const path = require('path');

const packageJsonPath = path.join(__dirname, '..', '..', '..', '..', '..', 'Documents', 'Projects', 'my-app', 'node_modules', 'lucide-react', 'package.json');

try {
  const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  console.log("Installed lucide-react package metadata:");
  console.log("Version:", pkg.version);
  console.log("Dependencies:", pkg.dependencies);
} catch (err) {
  console.error("Error reading package.json:", err);
}
