const recallBySubject = new Map();
function addRecall(id, title, code, ...card) {
  const key = id+'|'+title;
  if (recallBySubject.has(key)) throw new Error('Duplicate recall lesson '+key);
  recallBySubject.set(key,{code,card});
}
addRecall("english","Grammar · Subject-Verb Agreement|IXL NN.1 · Identify and correct errors with subject-verb agreement","EN17","Check every clause for its own subject and verb.","Find the head:Cross out extra phrases. The box [of keys] is heavy. Together with and as well as also introduce extras.|Reverse the order:Behind the desk stand two lamps → two lamps stand. Check the helper too in questions and negatives.|Joined subjects:And usually means plural. One person with two roles or every boy and every girl takes singular. With nor or or use the nearer subject.|Relative clauses:One of the singers who perform → singers perform. The only one who performs → only one performs.|Meaning matters:Statistics is a subject. The statistics are figures. Ten minutes is one duration. Half the apples are gone.","Only one of the actors who rehearse here knows the ending.|Who points to actors → they rehearse. The main subject is one → one knows.","There and here are not the subject. In “There have been delays,” delays controls have.");
addRecall("math","Quarter 2|Parallel Lines &amp; Transversals","MA10","When a transversal cuts parallel lines, same-side interior angles are supplementary.","Locate the angles:Inside the strip means interior. Outside means exterior. Compare sides of the transversal, not sides of the page.|Equal pairs:For parallel lines, corresponding, alternate interior and alternate exterior angles have equal measures.|Sum to 180°:Same-side interior or same-side exterior angles are supplementary. A linear pair also sums to 180°.|Solve the request:Equate expressions for equal angles. Add them for supplementary ones. Substitute x back if asked for degrees.","The same-side interior angles are 3x° and 72°.|3x + 72 = 180 gives 3x = 108 and x = 36.|Check 108° + 72° = 180°.","Find the strip between the parallels before naming the pair.");
addRecall("science","Quarter 2|Lesson 1 · Chemical Reactions &amp; Properties","SC01","Look for evidence that a new substance formed.","Identify a substance:Mass changes with sample size. Density = mass ÷ volume. Compare density and melting point under the same conditions, not just color.|Property or change:Flammability is a chemical property. Burning is a chemical change. Cutting changes size without making a substance.|Look for products:Rust is a new solid. Melting wax is still wax. A burning wick and melting wax can occur together.|Evidence limit:Gas, color or heat can suggest a reaction. Boiling makes bubbles without forming a new substance.","A 24 g sample occupies 8 mL. A second sample has 15 g in 5 mL.|Both densities are 3 g/mL. The masses differ, but the densities match.","Matching density alone cannot prove identity. Check another property such as melting point.");
addRecall("german","Grammatik und Kommunikation|Lektion 3 – Einladungen und Verabredungen: Kommst du mit?","GE05","Give a reason with weil and move the conjugated verb to the end.","Zusage oder Absage?:Gern, ich komme mit! ist eine Zusage. Leider kann ich nicht ist eine Absage. Schade! reagiert auf eine Enttäuschung.|Anderer Termin:Geht es auch später? schlägt eine Änderung vor. Soll ich etwas mitbringen? ist ein Angebot.|Trennbare Verben:Sie lädt uns ein. Kommst du mit? Mit Modalverb bleibt der Infinitiv zusammen. Ich kann mitkommen.|Weil:Ich habe keine Zeit → weil ich keine Zeit habe. Ich muss lernen → weil ich lernen muss.","Ich komme später, weil ich noch einkaufen muss.|Im Hauptsatz steht komme an zweiter Stelle. Im Nebensatz steht muss ganz am Ende.","„Danke für die Einladung“ allein sagt noch nicht, ob jemand kommt. Lies den nächsten Satz.");
addRecall("ess","Quarter 2|Ch10 · S2 · Central America &amp; The Caribbean","ES01","Distinguish a narrow land connection from an island chain.","Ancient cultures:The Maya built city-states in Central America. The Taíno lived on Caribbean islands. A cultural hearth is a center of origin.|Plantations:Disease and mistreatment devastated Indigenous populations. Colonizers brought enslaved Africans to work on sugar plantations.|Independence:Toussaint Louverture led a revolt in the 1790s in what became Haiti. The later Spanish-American War occurred in 1898.|Music:Calypso developed in Trinidad. Reggae developed in Jamaica in the 1960s. Match the island before the genre.","An island account mentions sugar estates and forced African labor.|The clues point to colonial plantation agriculture. A Maya religious center belongs to a different period and setting.","Haiti is linked to the revolt. Jamaica is the clue for reggae.");
function recallLessons(id='math') {
  const {secs,qs} = BANK[id];
  const allowed = new Set(qs.map(q=>q.s));
  return secs.flatMap(({n,g},index)=>{
    if (!allowed.has(index)) return [];
    const entry=recallBySubject.get(id+'|'+g+'|'+n); if(!entry)return []; const {code,card}=entry,title=n;
    return [{code,index,title,card,group:g.split(' · ').at(-1)}];
  });
}

// Turn relationships into labeled steps or paired examples without injecting markup.
function subjectModel(model) {
  return '<ul class="facts">'+model.split('|').map(row=>{
    const at=row.indexOf(':');
    return '<li><strong>'+row.slice(0,at)+'</strong> '+row.slice(at+1)+'</li>';
  }).join('')+'</ul>';
}
function showRecall(sub,code) {
  const {id,name}=sub;
  const lessons = recallLessons(id);
  if (!lessons.length) return examSetup(sub);
  const active = lessons.find(l=>l.code===code) || lessons[0];
  const groups = [...new Set(lessons.map(l=>l.group))];
  const at = lessons.indexOf(active);
  const link = l=>'#'+id+'/recall/'+l.code;
  const [rule,model,steps,tip] = active.card;
  document.title = active.code+' · Quick Recall | Grade 8 '+name;
  app.style.setProperty('--c',sub.c);
  app.innerHTML = `<section class="recall">
    <div class="rc-toolbar"><a class="rc-back" href="#${id}">← ${name} lessons</a>
    <select class="rc-switch" aria-label="Switch subject">${SUBJECTS.map(s=>`<option value="${s.id}" ${id===s.id?'selected':''}>${s.name}</option>`).join('')}</select></div>
    <div class="rc-head"><div><small>GRADE 8 · ${name.toUpperCase()}${['math','science','ess'].includes(id)?' · Q2':''}</small>
    <h1>Quick Recall</h1><p>Choose a lesson, review the idea and try the example.</p></div>
    <img src="img/icons/${id}.webp" alt=""></div>
    <div class="rc-layout">
    <nav aria-label="${name} recall lessons"><label for="rc-jump">Jump to lesson</label>
    <select id="rc-jump"><option disabled selected>Lesson ${at+1} of ${lessons.length} · ${active.code}</option>${lessons.map(l=>`<option value="${link(l)}">${l.code} ${l.title}</option>`).join('')}</select>
    <div class="rc-list">${groups.map(g=>`<h2>${g}</h2>${lessons.filter(l=>l.group===g).map(l=>`<a href="${link(l)}" ${l===active?'aria-current="page"':''}><b>${l.code}</b><span>${l.title}</span></a>`).join('')}`).join('')}</div></nav>
    <article class="rc-card">
    <div class="rc-count"><strong>${active.code}</strong>Lesson ${at+1} of ${lessons.length}</div>
    <h2>${active.title}</h2>
    ${subjectModel(model)}
    <details open><summary>${id==='german'?'Beispiel':'Worked example'}</summary>
    <ol>${steps.split('|').map(s=>`<li>${s}</li>`).join('')}</ol></details>
    <aside><b>${id==='german'?'Achtung':'Watch out'}</b> ${tip}</aside>
    <div class="rc-actions"><a class="btn" href="#${id}/practice/${active.code}">Practice This Lesson</a>
    ${at>0?`<a href="${link(lessons[at-1])}">← Previous</a>`:''}
    ${at<lessons.length-1?`<a href="${link(lessons[at+1])}">Next →</a>`:''}</div>
    </article></div></section>`;
  $('.rc-switch').onchange = e=>location.hash=e.target.value+'/recall';
  $('#rc-jump').onchange = e=>location.hash=e.target.value;
  const list = $('.rc-list'), item = $('[aria-current]',list);
  list.scrollTop = Math.max(0,item.offsetTop - list.clientHeight/2);
}
