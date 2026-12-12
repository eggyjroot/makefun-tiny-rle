[a]=require('fs').globSync('/input/*'),
require('fs').writeFileSync(a.split('in').join('out'),
require('fs').readFileSync(a,'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g,$=>$.length+$[0]))