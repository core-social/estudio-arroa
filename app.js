const $=id=>document.getElementById(id),modal=$('modal')
const words=['Arquitetura','Interiores','Reformas','Marcenaria','Iluminação','Hospitalidade','Design de mobiliário'].map(t=>'<span>'+t+'</span>').join('')
const track=$('track'),motion=$('motion'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
track.innerHTML='<div>'+words+'</div><div aria-hidden="true">'+words+'</div>'
function pause(state){
track.classList.toggle('still',state)
motion.setAttribute('aria-label',state?'Reproduzir faixa':'Pausar faixa')
$('icon').setAttribute('d',state?'M3 1L14 8L3 15Z':'M3 2h3v12H3zm7 0h3v12h-3z')
}
pause(reduce.matches)
motion.onclick=()=>{track.classList.add('manual');pause(!track.classList.contains('still'))}
reduce.addEventListener?.('change',()=>{if(!track.classList.contains('manual'))pause(reduce.matches)})
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{if($('nav').classList.contains('open'))$('menu').click()}
const projects=[
['Casa Ipê','Residencial','Teresina, PI','246 m²','O desejo era cozinhar sem perder a conversa da sala. A ilha em pedra fica de frente para o jardim, e o forro de madeira aproxima a cozinha do estar. Na fachada, os painéis ripados filtram a vista da rua.',[0,1,9],['Fachada','Cozinha','Sala de estar']],
['Pousada Brisa do Sal','Hospitalidade','Barra Grande, PI','580 m²','Os arcos ritmam a caminhada entre as suítes e a piscina. A varanda sombreada faz a transição da área comum para os quartos, onde linho, madeira e reboco claro retomam as cores da praia.',[2,3],['Pátio da piscina','Suíte']],
['Café Argila','Comercial','Teresina, PI','96 m²','A curva do balcão organiza a fila sem bloquear a passagem. No lado oposto, o banco contínuo permite aproximar mesas para grupos ou separá-las para quem vem tomar café sozinho.',[4,5],['Balcão','Salão']],
['Apartamento Oliva','Interiores','São Luís, MA','112 m²','Uma estante desenhada para os livros da família delimita a sala. O tom oliva do sofá reaparece no banco da copa, que libera espaço para a circulação em volta da mesa redonda.',[6,7],['Sala','Copa']]]
function filterProjects(n){
$('filters').innerHTML=['Todos',...projects.map(p=>p[1])].map((c,j)=>`<button aria-pressed="${j===n}" onclick="filterProjects(${j})">${c}</button>`).join('')
$('gallery').innerHTML=projects.map(([name,c,city,area,,photos],i)=>n&&n!==i+1?'':`<button onclick="project(${i})" aria-label="Ver projeto ${name}"><span class="photo q${photos[0]}"></span><strong>${name}</strong>${c} · ${city} · ${area}</button>`).join('')
}
filterProjects(0)
let current=0,frame=0
function show(html,wide=false){modal.classList.toggle('project',wide);$('content').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function project(i){
current=i;frame=0
const [name,c,city,area,text]=projects[i]
show(`<article><div><div class="photo" role="img" id="image"></div><div class="row controls"><button aria-label="Imagem anterior" class="circle" onclick="step(-1)">‹</button><span id="caption" aria-live="polite"></span><button aria-label="Próxima imagem" class="circle" onclick="step(1)">›</button></div></div><div><h3 id="title">${name}</h3><b>${c} · ${area}</b><br>${city}<p>${text}</p><p class="note">Projeto conceitual</p><button class="btn" onclick="brief(${i})">Usar como referência</button></div></article>`,true);step(0)
}
function step(n){
const [, , , , ,photos,labels]=projects[current]
frame=(frame+n+photos.length)%photos.length
$('image').className='photo q'+photos[frame]
$('image').setAttribute('aria-label',labels[frame])
$('caption').textContent=labels[frame]
}
modal.onkeydown=e=>{if($('image')&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)}
const services=[
['Projeto arquitetônico','Estudo do terreno, implantação, plantas, cortes e fachadas. A proposta identifica as etapas de aprovação e os projetos complementares necessários.'],
['Design de interiores','Organização dos ambientes, iluminação, marcenaria sob medida, móveis e acabamentos. Inclui desenhos e uma seleção de materiais conforme o escopo.'],
['Reforma','Levantamento do espaço e estudo do que manter, retirar ou transformar. As intervenções são detalhadas para orientar os profissionais da obra.'],
['Consultoria','Encontro presencial ou por vídeo para resolver dúvidas pontuais sobre layout, cores e mobiliário. Você recebe um resumo com as escolhas discutidas.'],
['Acompanhamento de obra','Visitas programadas para conferir a execução do projeto e esclarecer detalhes com os fornecedores. A frequência é definida na proposta.']]
function details(rows,link=false){return rows.map(([t,p],i)=>`<details><summary>${t}</summary><p>${p}</p>${link?'<button class="line" onclick="brief(-1,'+i+')">Pedir orçamento</button>':''}</details>`).join('')}
$('offers').innerHTML=details(services,true);$('offers').firstElementChild.open=true
$('faq').innerHTML=details([
['O estúdio atende outras cidades?','Sim. Podemos começar por vídeo e combinar levantamentos e visitas presenciais de acordo com a localização. Deslocamentos são previstos na proposta.'],
['Posso contratar só um ambiente?','Sim. Para uma cozinha, um quarto ou uma loja pequena, indique o espaço e a área aproximada. Se ainda não houver medidas, deixe o campo em branco.'],
['Como são definidos os valores e prazos?','A proposta considera a área, a complexidade, as entregas e o número de visitas. Os custos de execução, materiais e fornecedores são apresentados separadamente dos honorários.'],
['O que preciso ter para a primeira reunião?','Se tiver, separe fotos, planta, medidas e referências. Também ajuda listar o que precisa mudar e o que você quer preservar.'],
['O estúdio trabalha com pousadas?','Sim. Estudamos quartos, áreas comuns e fluxos de serviço. Em reformas, conversamos sobre como dividir o trabalho por etapas.']])
let draft={}
function opts(arr,selection){return arr.map((v,i)=>'<option '+(i===selection?'selected':'')+'>'+v+'</option>').join('')}
function brief(ref=-1,service=-1,edit=false){
show(`<h3 id="title">Seu projeto</h3><form id="form"><div class="pair"><label>Primeiro nome<input name="nome" autocomplete="given-name" required maxlength="50" pattern=".*\\S.*"></label><label>Cidade e estado<input name="local" required maxlength="90" placeholder="Teresina, PI" pattern=".*\\S.*"></label></div><div class="pair"><label>Tipo de imóvel<select name="tipo">${opts(['A definir','Casa','Pousada ou hotel','Espaço comercial','Apartamento','Outro'],ref+1)}</select></label><label>Área aproximada (m²)<input type="number" name="area" min="0.1" step="any" placeholder="Opcional"></label></div><label>Serviço<select name="servico">${opts(['Quero orientação',...services.map(s=>s[0])],service+1)}</select></label><div class="pair"><label>Início desejado<select name="prazo">${opts(['A combinar','Em até 3 meses','Em 3 a 6 meses','Após 6 meses'])}</select></label><label>Referência<select name="ref">${opts(['Sem referência',...projects.map(p=>p[0])],ref+1)}</select></label></div><label>O que você imagina para o espaço?<textarea name="obs" rows="3" maxlength="700" placeholder="Rotina, prioridades e investimento previsto (opcional)"></textarea></label><button class="btn">Revisar pedido</button></form>`)
const form=$('form')
if(edit)Object.entries(draft).forEach(([k,v])=>form.elements.namedItem(k).value=v)
form.onsubmit=e=>{e.preventDefault();draft=Object.fromEntries(new FormData(form));const d=draft;talk(`Olá, Estúdio Arroá! Sou ${d.nome.trim()} e gostaria de um orçamento.
Local: ${d.local}
Imóvel: ${d.tipo}
Área: ${d.area?d.area+' m²':'a definir'}
Serviço: ${d.servico}
Início: ${d.prazo}
Referência: ${d.ref}
${d.obs}`.trim(),true)}
}
function talk(text='Olá, Estúdio Arroá! Gostaria de marcar uma conversa sobre meu projeto.',edit=false){
show(`<h3 id="title">Mensagem ao estúdio</h3><textarea aria-label="Mensagem" id="msg" rows="${edit?9:4}"></textarea><p class="note">Esta demonstração não tem número cadastrado. Escolha o destinatário no WhatsApp ou copie o texto. Nada foi enviado.</p><div class="row"><button class="btn" id="wa">Abrir WhatsApp</button><button class="line" id="copy">Copiar</button>${edit?'<button class="line" onclick="brief(-1,-1,true)">Editar dados</button>':''}</div>`)
$('msg').value=text
$('wa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent($('msg').value),'_blank','noopener')
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').value);$('copy').textContent='Copiado'}catch{$('msg').select();$('copy').textContent='Use o menu Copiar'}}
}
function privacy(){show('<h3 id="title">Privacidade</h3><p>Os dados do pedido ficam na memória desta página até você recarregar ou fechar a aba. Ao abrir o WhatsApp, o texto é transferido para esse serviço. Você escolhe o destinatário e confirma o envio.</p>')}
