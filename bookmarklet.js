javascript:(async()=>{
  if(!location.hostname.includes('github.com')) return;

  const wait = ms => new Promise(r=>setTimeout(r,ms));

  const click = sel => {
    const el = document.querySelector(sel);
    if(el){
      el.scrollIntoView({behavior:'smooth',block:'center'});
      el.click();
      return true;
    }
    return false;
  };
  await wait(200);  
  const typeLikeUser = async (el, text) => {
    /* this could be overkill, but it felt right to do, regardless. */
    el.focus();
    el.value = '';
    for (const ch of text) {
      el.value += ch;
      el.dispatchEvent(new InputEvent('input', {bubbles:true}));
      await wait(20);
    }
    el.dispatchEvent(new Event('change', {bubbles:true}));
  };

  click('#dialog-show-repo-delete-menu-dialog');
  await wait(400);

  click('#repo-delete-proceed-button');
  await wait(400);

  click('#repo-delete-proceed-button');
  await wait(400);

  const m = location.href.match(/github\.com\/([\w_-]+\/[\w_-]+)\/settings/);
  if(!m) return;
  const repoPath = m[1];

  const input = document.querySelector('#verification_field');
  if(input){
    await typeLikeUser(input, repoPath);
  }

  await wait(400);

  click('#repo-delete-proceed-button');
})();
