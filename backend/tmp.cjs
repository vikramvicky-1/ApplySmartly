const fs = require('fs');
try {
  const p = require('pdf-parse');
  fs.writeFileSync('err.txt', 'SUCCESS\n' + typeof p + '\nKEYS: ' + Object.keys(p).join(', '), 'utf8');
} catch (e) {
  fs.writeFileSync('err.txt', e.stack, 'utf8');
}
