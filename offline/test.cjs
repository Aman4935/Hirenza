const assert = require('node:assert/strict');
const articles = [{},{},{}];
const elements = {};
const app = {
  focus(){},
  querySelector(key){ return elements[key] ||= {}; },
  querySelectorAll(){ return articles; }
};
global.document = {querySelector: () => app};
require('./app.js');
for(const role of ['Software Engineer','Machine Learning Engineer','Frontend Developer']){
  app.querySelector('select').value = role;
  elements.button.onclick();
  function answer(value){
    elements.textarea.value = value;
    elements.textarea.oninput();
  }
  answer('  ');
  assert.ok(elements['#next'].disabled);
  for(let i=0;i<3;i++){
    answer('Answer '+i);
    assert.equal(elements['#next'].disabled,false);
    elements['#next'].onclick();
  }
  assert.deepEqual(articles.map(a=>a.textContent),['Answer 0','Answer 1','Answer 2']);
  elements['.secondary'].onclick();
  assert.equal(elements.textarea.value,'Answer 0');
  elements['#restart'].onclick();
}
console.log('Passed all three tracks');
