'use strict';
// Bundle the static demo without external dependencies or a running server.
const fs=require('node:fs');
const path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const scripts=[];
const body=read('index.html')
  .replace('<link rel="stylesheet" href="web/style.css">',()=>'<style>'+read('web/style.css')+'</style>')
  .replace(/<script defer src="(web\/[a-z]+\.js)"><\/script>/g,(_,file)=>{
    scripts.push(read(file));
    return '';
  });
if(scripts.length!==5)throw Error('Unexpected script list');
const bundle=body.replace('</body>',()=>'<script>\n'+scripts.join('\n;\n')+'\n</script></body>');
fs.writeFileSync(path.join(__dirname,'../Unmerged-Multilingual.html'),bundle);
