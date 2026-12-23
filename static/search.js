
const search=document.querySelector('form.search');
const clean=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c]/g,'');
function update(){
 const term=clean(search.elements.q.value);
 let n=0;
 for(const card of document.querySelectorAll('.cards article')){
   card.hidden=term?!clean(card.textContent).includes(term):card.hasAttribute('data-extra');
   if(!card.hidden)n++;
 }
 document.querySelector('#empty').hidden=!!n;
 const pager=document.querySelector('main .actions');
 if(pager)pager.hidden=!!term;
}
search.elements.q.value=new URLSearchParams(location.search).get('q')||'';
search.addEventListener('input',update);
update();
