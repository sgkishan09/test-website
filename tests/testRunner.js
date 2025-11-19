(function(){
  const results = document.getElementById(''results'');
  const cases = [];
  function el(tag, cls, txt){ const e=document.createElement(tag); if(cls) e.className=cls; if(txt) e.textContent=txt; return e; }
  function report(){
    results.innerHTML = ''""'';
    let pass=0, fail=0;
    cases.forEach(c => {
      const row = el(''div'', ''test-case'');
      row.appendChild(el(''div'', ''muted'', c.name));
      c.assertions.forEach(a => {
        const cls = a.ok ? ''test-pass'' : ''test-fail'';
        row.appendChild(el(''div'', cls, (a.ok ? ''✓ '' : ''✗ '') + a.msg));
        if(a.ok) pass++; else fail++;
      });
      results.appendChild(row);
    });
    const summary = el(''div'', null, `Summary: ${pass} passed, ${fail} failed`);
    results.prepend(summary);
  }
  window.test = function(name, fn){
    const ctx = { assertions: [], name };
    function expect(val){
      return {
        toBe(x){ ctx.assertions.push({ ok: Object.is(val,x), msg: `${val} === ${x}` }); },
        toBeTruthy(){ ctx.assertions.push({ ok: !!val, msg: `${val} is truthy` }); },
        toBeFalsey(){ ctx.assertions.push({ ok: !val, msg: `${val} is falsey` }); },
      };
    }
    fn({ expect });
    cases.push(ctx); report();
  };
})();
