const { exec } = require('child_process');
exec('npm run build', (error, stdout, stderr) => {
  console.log('STDOUT:', stdout);
  console.error('STDERR:', stderr);
  const fs = require('fs');
  fs.writeFileSync('build_output.log', stdout + '\n' + stderr);
});
