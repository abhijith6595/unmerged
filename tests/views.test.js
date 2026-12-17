const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
function page(){
  const elements={};
  const context=vm.createContext({
    document:{documentElement:{dataset:{}},getElementById:id=>elements[id]??={focus(){},showModal(){},close(){},querySelector(){return {}}},addEventListener(name,fn){this[name]=fn}},
    location:{hash:""},FormData:class {constructor(form){this.form=form} get(k){return this.form.elements[k].value}},URLSearchParams,structuredClone,localStorage:{getItem:()=>null,setItem(){}}
  });
  const run=code=>vm.runInContext(code,context);
  for(const name of ['core','stories','languages','guide','app'])run(fs.readFileSync(path.join(__dirname,'../web/'+name+'.js'),'utf8'));
  return {elements,run};
}
test('demo starts with bilingual source, example revision and three report cards',()=>{
  const {elements,run}=page();
  run("page='claims';render()");
  assert.match(elements.app.innerHTML,/Saya mendukung/);
  run('draft(state.claims[0])');
  assert.match(elements.modal.innerHTML,/Try Ayu/);
  run("lang='id';page='report';render()");
  assert.match(elements.app.innerHTML,/Belum ditinjau/);
  assert.equal(elements.app.innerHTML.match(/<details>/g).length,3);
});
test('proposal markup is escaped and conditional response form renders',()=>{
  const {elements,run}=page();
  run("page='claims';editing=true;render()");
  assert.match(elements.app.innerHTML,/Only if/);
  run("C.apply(state,1,{type:'proposal',text:'<img onerror=foo>',lang:'en'});page='proposals';render()");
  assert.doesNotMatch(elements.app.innerHTML,/<img/);
  assert.match(elements.app.innerHTML,/&lt;img/);
});
test('bridge carries only the selected wiki revision and requires submission',()=>{
  const {elements,run}=page();
  run("location.hash='#wiki=https%3A%2F%2Fexample.org%2F%3Foldid%3D24';checkImport()");
  assert.match(elements.modal.innerHTML,/oldid=24/);
  assert.equal(run('state.proposals.length'),8);
});
for(const [i,title] of ['6 pm bus','market ban','publish your voice'].entries()){
  test('guided decision, correction and withdrawal for '+title,()=>{
    const {run,elements}=page();
    run('storyAction("story",'+i+')');
    assert.ok(elements.app.innerHTML.includes(title));
    const form=elements.storyForm;
    form.elements={status:{value:'conditional'},note:{value:'Keep <both> options'}};
    form.onchange();
    assert.equal(form.elements.note.required,true);
    form.onsubmit({preventDefault(){}});
    assert.match(elements.app.innerHTML,/Keep &lt;both&gt; options/);
    assert.equal(run('C.report(storyState()).statements[0].counts.conditional'),1);
    run('storyAction("advance")');
    assert.equal(run('C.report(storyState()).statements[0].counts.pending'),4);
    assert.match(elements.app.innerHTML,/Revised draft/);
    form.elements.status.value='yes';
    form.onchange();form.onsubmit({preventDefault(){}});
    assert.equal(run('C.report(storyState()).statements[0].counts.yes'),1);
    run('storyAction("undoOld")');
    assert.equal(run('C.current(storyState().claims[0]).reviews[1].status'),'yes');
    run('storyAction("undoStory")');
    assert.equal(run('C.report(storyState()).statements[0].counts.pending'),4);
    run('lang="id";render()');
    assert.match(elements.app.innerHTML,/Draf revisi/);
    run('storyAction("resetStory")');
    assert.equal(run('storyState().claims[0].versions.length'),1);
    assert.equal(run('state.claims[0].versions.length'),1);
  });
}
test('custom comparison is local and leaves decisions untouched',()=>{
  const {run,elements}=page();
  elements.original={value:'Jangan unggah.'};elements.summaryText={value:'Publish.'};
  run('tryText()');
  assert.match(elements.cueResult.innerHTML,/No matching cue/);
  elements.summaryText.value='Do not publish.';elements.summaryText.oninput();
  assert.match(elements.cueResult.innerHTML,/related phrase/);
  assert.equal(run('C.current(storyState().claims[0]).reviews[1]'),undefined);
});
test('missing proposals can be recovered from report',()=>{
  const {run,elements}=page();
  run("C.apply(state,1,{type:'proposal',lang:'en',text:'Street lighting'});page='report';render()");
  assert.match(elements.app.innerHTML,/1 \/ 9/);
  run('draft(null,-1)');
  assert.match(elements.modal.innerHTML,/value="12" checked/);
});
test('six interfaces and all guided examples render without missing strings',()=>{
  const {run,elements}=page();
  for(const code of ['en','ml','ml-Latn','hi','id','ban']){
    for(const i of [0,1,2]){
      run(`lang='${code}';storyIndex=${i};render()`);
      assert.doesNotMatch(elements.app.innerHTML,/undefined|\[object Object\]/);
      assert.equal(elements.app.innerHTML.match(/<option /g).length,6);
      assert.match(elements.app.innerHTML,new RegExp('value="'+code+'" selected'));
    }
    run("addProposal()");
    assert.equal(elements.modal.innerHTML.match(/<option /g).length,6);
    for(const tab of ['claims','proposals','report']){
      run(`page='${tab}';render()`);
      assert.doesNotMatch(elements.app.innerHTML,/undefined|\[object Object\]/);
    }
    run("page='guide'");
  }
});
test('mixed-language room retains source wording, conditions and reviews across switches',()=>{
  const {run,elements}=page();
  run('openBusRoom()');
  assert.equal(run('new Set(state.proposals.map(p=>p.lang)).size'),6);
  run("C.apply(state,1,{type:'review',id:7,version:1,status:'yes'})");
  const before=run('JSON.stringify(state)');
  for(const code of ['en','ml','ml-Latn','hi','id','ban']){
    run(`lang='${code}';render()`);
    assert.match(elements.app.innerHTML,/Fare koodilla/);
    assert.equal(run('JSON.stringify(state)'),before);
    assert.equal(run('C.report(state).statements[0].counts.yes'),2);
  }
  run('leaveBus()');
  assert.equal(run('state.proposals.length'),8);
  run('openBusRoom()');
  assert.equal(run('JSON.stringify(state)'),before);
});

test('language selector preserves an unfinished conditional review',()=>{
  const {run,elements}=page();
  elements.storyForm.elements={status:{value:'conditional'},note:{value:'Keep this bus'}};
  run("document.change({target:{id:'languagePicker',value:'ml'}})");
  assert.match(elements.app.innerHTML,/അവസാന ബസ്/);
  assert.equal(elements.storyForm.elements.note.value,'Keep this bus');
  assert.equal(elements.storyForm.elements.note.required,true);
  assert.equal(run('C.current(storyState().claims[0]).reviews[1]'),undefined);
});
