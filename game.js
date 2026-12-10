window.addEventListener("message", (event) => {
    if (event.data.type === "LOG_DATA") {
        (event.data.value)
    }
    if(event.data.type === "NEW_ITEM") {
        ficha.ocupação.push(event.data.value)
    }
});

const fastLoginIsValid = 
localStorage.getItem('fastLogin') &&
localStorage.getItem('hasFichaSave')

fastLoginIsValid && load()

const periciasDisplayer = document.getElementById('periciasDisplayer')

const mainPanelDissolve = new PerlinDissolve( document.querySelector("#main-panel"), 1024)

var inLib = false

function panelOpen(id, title, content, sm = false) {

    inLib = false
    if( id == "changeLog") {
        localStorage.setItem('versãoNaUltimaVezQueViuOChangeLog', siteVersion)
        document.getElementById('changeLogBtn').classList.remove('aviso-novidade')
    }

    // As abas Criar / Biblioteca só existem no painel de itens
    document.getElementById('createItemTabs').style.display = (id == "ItemCreate") ? "flex" : "none"
    document.getElementById('createMagicTabs').style.display = (id == "MagicCreate") ? "flex" : "none"
    const mainPanel = document.getElementById("main-panel");
    mainPanelDissolve.show()
    const box = mainPanel.querySelector(".box");

    // Clear previous content
    const dynamicContent = box.querySelector("#dynamic-content");
    if (dynamicContent) {
        dynamicContent.remove();
    }

    const divs = box.querySelectorAll("div[id]");
    divs.forEach(div => {
        div.style.display = "none";
    });

    if (sm) {
        box.style.width = "435px"
    }else {
        box.style.width = "100%"
    }

    if (id == "knowledgeSelector") {
        box.classList.add('inv')
    }else {
        if(box.classList.contains('inv')) box.classList.remove('inv')
    }

    if (id == "changeLog") {
        box.classList.add('caixa-changelog')
    }else {
        if(box.classList.contains('caixa-changelog')) box.classList.remove('caixa-changelog')
    }
    
    const targetDiv = box.querySelector("#" + id);
    if (targetDiv) {
        targetDiv.style.display = "flex";
        if (id == "ItemCreate") setPanelTab("itemCreateTab")
        if (id == "MagicCreate") setMagicPanelTab("magicCreateTab")
    } else if (title && content) {
        const newContentDiv = document.createElement("div");
        newContentDiv.classList = "content"
        newContentDiv.id = "dynamic-content";
        newContentDiv.style.display = "flex";
        newContentDiv.innerHTML = `
            <div>
                <h2 class="title" style="font-size: 50px; color: white;">${title}</h2>
                <p class="text">${content}</p>
            </div>
        `;
        box.appendChild(newContentDiv);
    }
}


let subPanel = false

function panelClose() {
    if (subPanel) {
        panelChange();
        return;
    }
    cancelarSeleçãoConhecimentoAtual()
    if (typeof fecharEditorDeFundo == 'function') fecharEditorDeFundo()
    mainPanelDissolve.hide(1400)
    const box = document.querySelector("#main-panel .box");
    const divs = box.querySelectorAll("div[id]");
    setTimeout(() => {
        divs.forEach(div => {
            div.style.display = "none";
        });
    }, 1400);

    const dynamicContent = box.querySelector("#dynamic-content");
    if (dynamicContent) {
        dynamicContent.remove();
    }
}

function panelChange() {
    const box = document.querySelector("#main-panel .box");
    const divs = box.querySelectorAll("div[id]");
    divs.forEach(div => {
        div.style.display = "none";
    });
    
    if (subPanel) {
        const elForOpen = document.getElementById(subPanel)
        elForOpen.style.display = "flex"
    }

    subPanel = false
}

// Habas
function gameHabaSel(id, btn) {
    document.querySelector(".aba-botao.active").classList.remove("active")
    btn.classList.add("active")

    const contents = document.querySelectorAll('.aba-conteudo');
    contents.forEach(content => {
        content.style.display = 'none';
    });

    const contentIds = ['magias-content', 'habilidades-content', 'inventario-content', 'dados-content', 'personagem-content', 'diario-content', 'options-content'];
    const selectedContent = document.getElementById(contentIds[id]);
    if (selectedContent) {
        selectedContent.style.display = 'flex';
    }
    
    if (contentIds[id] === 'personagem-content') {
        renderPersonagem();
    }

    document.getElementById('MobileMTBtn').innerHTML = btn.innerHTML + '<img src="img/menu.svg" alt="" class="aba-icone-menu">';
}

// Status 
var statusModifierValue = 1;

var statusList = {
    "vida": {fill: document.getElementById('hpBarFill'), text: document.getElementById('hpValue')},
    "energia": {fill: document.getElementById('peBarFill'), text: document.getElementById('epValue')},
    "medo": {fill: document.getElementById('spBarFill'), text: document.getElementById('spValue')},
}

function changeStatusValue(type, status, custom = false) {

    const value = type == "+" ? statusModifierValue : -statusModifierValue;

    // =========================
    // STATUS CUSTOMIZADO
    // =========================

    if (custom) {

        const customStatus = ficha.customStatus.find(s => s.name == status);

        if (!customStatus) return;

        const statusId = customStatus.id;

        // Atualiza o valor REAL salvo
        ficha.status[statusId] += value;

        // Atualiza o valor visual
        customStatus.value = ficha.status[statusId];
        customStatus.max =
            ficha.status[statusId + "Max"];

        statusAtu();

        return;
    }

    // =========================
    // STATUS NORMAL
    // =========================

    ficha.status[status] += value;

    statusAtu();

}

function calcDefesaAtiva(value) {
    if (value == 0) return 0;
    if (value == 1 || value == 2) return 25;
    if (value == 3) return 50;
    if (value == 4) return 75;
    if (value == 5) return 100;
    else return 0;
}

function calcDeslocamento(value) {
    return value + 4;
}

function calcReflexos(des, con) {

    function calcR(value) {
        return value==0||value==1? 0: value==2||value==3? 2: value==4||value==5? 4: 0;
    }

    return calcR(des) + calcR(con) + 6;
}

function statusDef() {

    ficha.status.vidaMax = ficha.raça.status.Pv + perLvl('constituição')*5
    ficha.status.energiaMax = ficha.raça.status.Pe + (perLvl('vontade')*2) + (perLvl('constituição')*3)
    ficha.status.medoMax = ficha.raça.status.Md + (perLvl('vontade')*8) + (perLvl('psicologia')*3)

    ficha.status.vida = ficha.status.vidaMax
    ficha.status.energia = ficha.status.energiaMax

    ficha.modificadores.defesaAtiva = calcDefesaAtiva(perLvl('constituição'))
    ficha.modificadores.deslocamento = calcDeslocamento(perLvl('destreza'))
    ficha.modificadores.reflexos = calcReflexos(perLvl('destreza'), perLvl('constituição'))
    
    document.getElementById('modificadores').innerHTML = `
    <span class="text sm">Defesa Ativa: ${ficha.modificadores.defesaAtiva}%</span>
    <span class="text sm">Deslocamento: ${ficha.modificadores.deslocamento}</span>
    <span class="text sm">Reflexos: ${ficha.modificadores.reflexos}</span>
    `
}

function statusDefPreview(cons, vont, psc) {

    let preview = {}

    preview.vida = ficha.raça.status.Pv + cons*5
    preview.energia = ficha.raça.status.Pe + vont*2 + cons*3 
    preview.medo = ficha.raça.status.Md + vont*10 + psc*3

    preview.defesaAtiva = calcDefesaAtiva(perLvl('constituição'))
    preview.deslocamento = calcDeslocamento(perLvl('destreza'))
    preview.reflexos = calcReflexos(perLvl('destreza'), perLvl('constituição'))
    
    return preview;

}

function statusAtu() {
    const vidaPer = (ficha.status.vida / ficha.status.vidaMax) * 100;
    const epPer = (ficha.status.energia / ficha.status.energiaMax) * 100;
    const spPer = (ficha.status.medo / ficha.status.medoMax) * 100
    
    statusList["vida"].fill.style.width = ficha.status.vida >= ficha.status.vidaMax? "100%" :vidaPer + "%"
    statusList["energia"].fill.style.width = ficha.status.energia >= ficha.status.energiaMax? "100%" :epPer + "%"
    statusList["medo"].fill.style.width = ficha.status.medo >= ficha.status.medoMax? "100%" :spPer + "%"

    statusList["vida"].text.innerHTML = ficha.status.vida + "/" + ficha.status.vidaMax;
    statusList["energia"].text.innerHTML = ficha.status.energia + "/" + ficha.status.energiaMax;
    statusList["medo"].text.innerHTML = ficha.status.medo + "/" + ficha.status.medoMax;

if (ficha.customStatus.length != 0) {

    ficha.customStatus.forEach(Cstatus => {

        // Sincroniza com save
        Cstatus.value = ficha.status[Cstatus.id];

        Cstatus.max = ficha.status[Cstatus.id + "Max"];

        const percent =(Cstatus.value / Cstatus.max) * 100;

        Cstatus.fill.style.width = percent >= 100 ? "100%" : percent + "%";

        Cstatus.text.innerHTML = Cstatus.value + "/" + Cstatus.max;

    });

}
    verifyAutoSave()
}

// Mobile
function closePer() {
    periciasDisplayer.style.display = 'none';

}

function enterPer() {
    periciasDisplayer.style.display = "block"
}

const bioState = document.getElementById("bioStateBtn")
const bioContent = document.getElementById("bio-content")

var bioIsOpen = false

function ChangeBiogrMode(){
    bioIsOpen = !bioIsOpen
    bioState.innerHTML = bioIsOpen? "Abrir" : "Fechar";
    bioContent.style.display = bioIsOpen? "none": "flex";
}

const otherState = document.getElementById("otherStateBtn")
const otherContent = document.getElementById("other-content")

var otherIsOpen = false
function ChangeOtherMode(){
    otherIsOpen = !otherIsOpen
    otherState.innerHTML = otherIsOpen? "Abrir" : "Fechar";
    otherContent.style.display = otherIsOpen? "none": "flex";

    
}
const personagemContatos = document.getElementById('personagem-contatos')

//paginas


// Edição de pericias
const periciasEditorDissove = new PerlinDissolve( document.querySelector("#periciasEditorBox"), 1024);

document.getElementById('editarPericiasBtn').addEventListener('click', () => {
    renderPericiasEditor();
    renderStatusMaxEditor();
    periciasEditorDissove.show();
});

function renderPericiasEditor() {
    const editor = document.getElementById('periciasEditor');
    editor.innerHTML = '';

    normalizarPericias();
    editor.dataset.level = inferirNivelPericiasEditor();

    const wrapper = document.createElement('div');
    wrapper.className = 'editor-pericias-piramide';

    const toolbar = document.createElement('div');
    toolbar.className = 'editor-pericias-barra';

    const title = document.createElement('h3');
    title.className = 'title';
    title.textContent = 'Nível';

    const levelControls = document.createElement('div');
    levelControls.className = 'editor-pericias-nivel';

    const minusBtn = document.createElement('button');
    minusBtn.className = 'btn';
    minusBtn.textContent = '-';

    const levelValue = document.createElement('span');
    levelValue.id = 'periciasEditorLevelValue';
    levelValue.textContent = editor.dataset.level;

    const plusBtn = document.createElement('button');
    plusBtn.className = 'btn';
    plusBtn.textContent = '+';

    minusBtn.addEventListener('click', () => changePericiasEditorLevel(-1));
    plusBtn.addEventListener('click', () => changePericiasEditorLevel(1));

    levelControls.appendChild(minusBtn);
    levelControls.appendChild(levelValue);
    levelControls.appendChild(plusBtn);
    toolbar.appendChild(title);
    toolbar.appendChild(levelControls);
    wrapper.appendChild(toolbar);

    const content = document.createElement('div');
    content.className = 'editor-pericias-conteudo';
    content.appendChild(criarEditorPiramide());
    content.appendChild(criarEditorListas());
    wrapper.appendChild(content);

    const feedback = document.createElement('p');
    feedback.id = 'periciasEditorFeedback';
    feedback.className = 'text sm';
    wrapper.appendChild(feedback);

    editor.appendChild(wrapper);
    preencherEditorPiramide();
    renderPericiasEditorPlaces();
}

function salvarPericiasEditadas() {
    if (!periciasEditorEstaValido()) {
        notificar('A pirâmide de perícias ainda não está válida para o nível selecionado.', 'aviso');
        return;
    }

    const periciasEditadas = Array.from({ length: 6 }, () => []);

    getTodasPericias().forEach(pericia => {
        periciasEditadas[0].push(pericia);
    });

    document.querySelectorAll('#periciasEditor .pericias-editor-place').forEach(place => {
        const item = place.querySelector('.item');
        if (!item) return;

        const nome = item.getAttribute('aria-value');
        const nivel = parseInt(place.dataset.nivel) || 0;
        const index = periciasEditadas[0].indexOf(nome);

        if (index !== -1) {
            periciasEditadas[0].splice(index, 1);
        }

        if (!periciasEditadas[nivel].includes(nome)) {
            periciasEditadas[nivel].push(nome);
        }
    });

    ficha.bonus.push(ficha.ocupação.pericias)

    ficha.pericias = periciasEditadas;
    displayPericias();
    if (typeof save === 'function' && ficha.options?.autoSave) save(false);

    notificar('Perícias atualizadas!', 'sucesso');
    periciasEditorDissove.hide(2000);
}

function getTodasPericias() {
    const pericias = Array.isArray(ficha.pericias) ? ficha.pericias.flat().filter(Boolean) : [];

    getCategoriasPericiasBase().forEach(categoria => {
        categoria.pericias.forEach(pericia => {
            if (pericia && !pericias.includes(pericia)) {
                pericias.push(pericia);
            }
        });
    });

    return pericias;
}

function criarEditorPiramide() {
    const perPlaces = document.createElement('div');
    perPlaces.id = 'periciasEditorPlaces';

    const perGrid = document.createElement('div');
    perGrid.id = 'periciasEditorGrid';

    for (let nivel = 5; nivel >= 1; nivel--) {
        const line = document.createElement('div');
        line.className = 'linha-pericias';

        const lineTitle = document.createElement('div');
        lineTitle.className = 'titulo-linha-pericias' + (nivel % 2 === 0 ? ' white' : '');
        lineTitle.textContent = nivel;
        line.appendChild(lineTitle);

        for (let coluna = 0; coluna < 5; coluna++) {
            const place = document.createElement('div');
            place.className = 'place pericias-editor-place';
            place.dataset.nivel = nivel;
            place.dataset.row = 5 - nivel;
            place.dataset.col = coluna;
            line.appendChild(place);
        }

        perGrid.appendChild(line);
    }

    perPlaces.appendChild(perGrid);
    return perPlaces;
}

function criarEditorListas() {
    const lists = document.createElement('div');
    lists.id = 'periciasEditorLists';
    lists.className = 'perList';
    lists.dataset.selectedCategory = selectedPericiasEditorCategory;

    const categorias = getCategoriasPericias();
    if (selectedPericiasEditorCategory >= categorias.length) selectedPericiasEditorCategory = 0;

    const header = document.createElement('header');
    const titleBox = document.createElement('section');
    titleBox.style.position = 'relative';

    const eyebrow = document.createElement('p');
    eyebrow.className = 'text';
    eyebrow.style.position = 'absolute';
    eyebrow.style.top = '-4px';
    eyebrow.textContent = 'Perícias';

    const title = document.createElement('h2');
    title.className = 'title';
    title.id = 'periciasEditorCategoryTitle';
    title.textContent = categorias[selectedPericiasEditorCategory]?.name || 'Perícias';

    titleBox.appendChild(eyebrow);
    titleBox.appendChild(title);
    header.appendChild(titleBox);

    const nav = document.createElement('div');
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '<';
    prevBtn.addEventListener('click', () => selectPericiasEditorCategoria(false));

    const nextBtn = document.createElement('button');
    nextBtn.textContent = '>';
    nextBtn.addEventListener('click', () => selectPericiasEditorCategoria(true));

    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    header.appendChild(nav);
    lists.appendChild(header);

    categorias.forEach((categoria, index) => {
        const group = document.createElement('section');
        group.className = 'editor-pericias-grupo';
        group.dataset.category = categoria.id;
        group.style.display = index === selectedPericiasEditorCategory ? 'flex' : 'none';

        const itemPlace = document.createElement('div');
        itemPlace.className = 'linha-vagas editor-pericias-lista';
        itemPlace.dataset.category = categoria.id;
        group.appendChild(itemPlace);

        lists.appendChild(group);
    });

    return lists;
}

function preencherEditorPiramide() {
    const placesByLevel = {};
    document.querySelectorAll('#periciasEditor .pericias-editor-place').forEach(place => {
        const nivel = place.dataset.nivel;
        if (!placesByLevel[nivel]) placesByLevel[nivel] = [];
        placesByLevel[nivel].push(place);
    });

    for (let nivel = 1; nivel <= 5; nivel++) {
        const pericias = ficha.pericias[nivel] || [];
        pericias.forEach((pericia, index) => {
            const place = placesByLevel[nivel]?.[index];
            const itemPer = criarEditorItem(pericia, getCategoriaOriginalPericia(pericia))
            if (place && itemPer) place.appendChild(itemPer);
        });
    }

    const usadas = new Set(ficha.pericias.slice(1).flat());
    getCategoriasPericias().forEach(categoria => {
        const list = document.querySelector(`#periciasEditor .editor-pericias-lista[data-category="${categoria.id}"]`);
        categoria.pericias.forEach(pericia => {
            if (!usadas.has(pericia)) {
                const itemPer = criarEditorItem(pericia, categoria.id)
                if (list && itemPer) list.appendChild(itemPer);
            }
        });
    });
}

function criarEditorItem(pericia, originalCategory) {
    if (!pericia) return;
    const item = document.createElement('div');
    item.className = 'item';
    item.setAttribute('aria-value', pericia);
    item.dataset.originalCategory = originalCategory || getCategoriaOriginalPericia(pericia);
    item.style.touchAction = 'none';

    const title = document.createElement('h2');
    title.textContent = formatPericiaName(pericia);
    item.appendChild(title);

    if (title.textContent.length > 11) {
        item.classList.add('texto-pequeno');
    }

    item.addEventListener('pointerdown', startPericiasEditorDrag);
    return item;
}

let periciasEditorDragItem = null;
let periciasEditorOrigin = null;
let periciasEditorPlaceholder = null;
let periciasEditorOffsetX = 0;
let periciasEditorOffsetY = 0;
let selectedPericiasEditorCategory = 0;

function startPericiasEditorDrag(event) {
    const item = event.currentTarget;
    const rect = item.getBoundingClientRect();

    periciasEditorDragItem = item;
    periciasEditorOrigin = item.parentElement;
    periciasEditorOffsetX = event.clientX - rect.left;
    periciasEditorOffsetY = event.clientY - rect.top;

    if (periciasEditorOrigin.classList.contains('editor-pericias-lista')) {
        periciasEditorPlaceholder = document.createElement('div');
        periciasEditorPlaceholder.className = 'drag-placeholder';
        periciasEditorPlaceholder.style.width = `${rect.width}px`;
        periciasEditorPlaceholder.style.height = `${rect.height}px`;
        periciasEditorOrigin.insertBefore(periciasEditorPlaceholder, item);
    }

    item.style.width = `${rect.width}px`;
    item.style.height = `${rect.height}px`;
    item.style.position = 'absolute';
    item.style.left = `${rect.left}px`;
    item.style.top = `${rect.top}px`;
    item.style.zIndex = '9999';
    document.body.appendChild(item);
    item.setPointerCapture(event.pointerId);
}

document.addEventListener('pointermove', event => {
    if (!periciasEditorDragItem) return;

    periciasEditorDragItem.style.left = `${event.clientX - periciasEditorOffsetX}px`;
    periciasEditorDragItem.style.top = `${event.clientY - periciasEditorOffsetY}px`;
});

document.addEventListener('pointerup', event => {
    if (!periciasEditorDragItem) return;

    periciasEditorDragItem.style.pointerEvents = 'none';
    const target = document.elementFromPoint(event.clientX, event.clientY);
    periciasEditorDragItem.style.pointerEvents = '';

    const targetPlace = target?.closest('#periciasEditor .pericias-editor-place');
    const targetList = target?.closest('#periciasEditor .editor-pericias-lista');
    const originalList = getListaOriginalPericia(periciasEditorDragItem);
    const canDropOnTargetList = targetList && targetList.dataset.category === periciasEditorDragItem.dataset.originalCategory;
    const targetContainer = targetPlace || (canDropOnTargetList ? targetList : originalList);

    if (targetPlace) {
        const occupiedItem = targetPlace.querySelector('.item');
        if (occupiedItem && occupiedItem !== periciasEditorDragItem) {
            if (periciasEditorOrigin.classList.contains('pericias-editor-place')) {
                periciasEditorOrigin.appendChild(occupiedItem);
            } else {
                moverItemParaListaOriginal(occupiedItem);
            }
            resetItemStyles(occupiedItem);
        }
    }

    targetContainer.appendChild(periciasEditorDragItem);
    resetItemStyles(periciasEditorDragItem);

    if (periciasEditorPlaceholder) {
        periciasEditorPlaceholder.remove();
        periciasEditorPlaceholder = null;
    }

    periciasEditorDragItem = null;
    periciasEditorOrigin = null;
    renderPericiasEditorPlaces();
});

function selectPericiasEditorCategoria(next) {
    const categorias = getCategoriasPericias();
    if (!categorias.length) return;

    selectedPericiasEditorCategory += next ? 1 : -1;
    if (selectedPericiasEditorCategory === categorias.length) selectedPericiasEditorCategory = 0;
    if (selectedPericiasEditorCategory === -1) selectedPericiasEditorCategory = categorias.length - 1;

    const title = document.getElementById('periciasEditorCategoryTitle');
    if (title) title.textContent = categorias[selectedPericiasEditorCategory].name;

    document.querySelectorAll('#periciasEditor .editor-pericias-grupo').forEach(group => {
        group.style.display = group.dataset.category === categorias[selectedPericiasEditorCategory].id ? 'flex' : 'none';
    });
}

function moverItemParaListaOriginal(item) {
    const originalList = getListaOriginalPericia(item);
    originalList.appendChild(item);
}

function getListaOriginalPericia(item) {
    const category = item.dataset.originalCategory || getCategoriaOriginalPericia(item.getAttribute('aria-value'));
    return document.querySelector(`#periciasEditor .editor-pericias-lista[data-category="${category}"]`)
        || document.querySelector('#periciasEditor .editor-pericias-lista');
}

function changePericiasEditorLevel(change) {
    const editor = document.getElementById('periciasEditor');
    const currentLevel = parseInt(editor.dataset.level) || 0;
    const nextLevel = Math.max(0, Math.min(levelsRules.length - 1, currentLevel + change));

    editor.dataset.level = nextLevel;
    document.getElementById('periciasEditorLevelValue').textContent = nextLevel;
    renderPericiasEditorPlaces();
}

function inferirNivelPericiasEditor() {
    const trainedCount = Array.isArray(ficha.pericias)
        ? ficha.pericias.slice(1).flat().filter(Boolean).length
        : 0;

    const inferredLevel = levelsRules.findIndex(rule => {
        const countIsValid = trainedCount >= rule.min && trainedCount <= rule.max;
        return countIsValid;
    });

    if (inferredLevel !== -1) return inferredLevel;

    return Math.max(0, Math.min(levelsRules.length - 1, level));
}

function renderPericiasEditorPlaces() {
    const editor = document.getElementById('periciasEditor');
    const editorLevel = parseInt(editor.dataset.level) || 0;
    const rule = levelsRules[editorLevel].map;
    const max = levelsRules[editorLevel].max;
    const min = levelsRules[editorLevel].min;
    let itensCount = 0;
    let validPyramid = true;

    document.querySelectorAll('#periciasEditor .pericias-editor-place').forEach(place => {
        place.classList.remove('vaga-valida', 'vaga-invalida');

        const row = parseInt(place.dataset.row);
        const col = parseInt(place.dataset.col);
        const isUseful = rule[row][col];
        const hasItem = Boolean(place.querySelector('.item'));

        if (isUseful) place.classList.add('vaga-valida');
        if (!isUseful && hasItem) {
            place.classList.add('vaga-invalida');
            validPyramid = false;
        }
        if (hasItem) itensCount++;
    });

    // Descobre o nível atual de cada perícia na pirâmide
    const periciasNivel = {};

    document.querySelectorAll('#periciasEditor .pericias-editor-place').forEach(place => {
        const item = place.querySelector('.item');
        if (!item) return;

        const nome = item.getAttribute('aria-value');
        const nivel = Number(place.dataset.nivel);

        periciasNivel[nome] = nivel;
    });

    // Gera a prévia dos status
    const preview = statusDefPreview(
        periciasNivel["constituição"] || 0,
        periciasNivel["vontade"] || 0,
        periciasNivel["psicologia"] || 0,
        periciasNivel["destreza"] || 0,  
    );

    
    const feedback = document.getElementById('periciasEditorFeedback');
    if (!feedback) return;

    const statusText = `
        Vida: ${preview.vida}<br>
        Energia: ${preview.energia}<br>
        Medo: ${preview.medo}<br>
        <br>
        Defesa Ativa: ${preview.defesaAtiva}%<br>
        Deslocamento: ${preview.deslocamento}<br>
        Reflexos: ${preview.reflexos}

    `
    if (itensCount < min || itensCount > max || !validPyramid) {
        feedback.innerHTML = `Pirâmide fora da regra do nível ${editorLevel}: use entre ${min} e ${max} perícias nas casas marcadas.<br>
        ${statusText}
        `;
        feedback.style.color = '#ff7373';
    } else {
        feedback.innerHTML = feedback.innerHTML = `
        Piramide valida para o nivel ${editorLevel}.<br>
        ${statusText}
        `;
        feedback.style.color = '#9cff9c';
    }

    
}

function periciasEditorEstaValido() {
    const editor = document.getElementById('periciasEditor');
    const editorLevel = parseInt(editor.dataset.level) || 0;
    const rule = levelsRules[editorLevel].map;
    const max = levelsRules[editorLevel].max;
    const min = levelsRules[editorLevel].min;
    let itensCount = 0;

    const invalidPlace = Array.from(document.querySelectorAll('#periciasEditor .pericias-editor-place')).some(place => {
        const row = parseInt(place.dataset.row);
        const col = parseInt(place.dataset.col);
        const hasItem = Boolean(place.querySelector('.item'));

        if (hasItem) itensCount++;
        return hasItem && !rule[row][col];
    });

    return !invalidPlace && itensCount >= min && itensCount <= max;
}

function getCategoriasPericias() {
    const categorias = getCategoriasPericiasBase().map(categoria => ({
        id: categoria.id,
        name: categoria.name,
        pericias: [...categoria.pericias]
    }));

    const periciasConhecidas = new Set(categorias.flatMap(categoria => categoria.pericias));
    const periciasExtras = Array.isArray(ficha.pericias)
        ? ficha.pericias.flat().filter(pericia => pericia && !periciasConhecidas.has(pericia))
        : [];

    if (periciasExtras.length) {
        categorias.push({
            id: 'perListExtras',
            name: 'Extras',
            pericias: [...new Set(periciasExtras)]
        });
    }

    return categorias;
}

function getCategoriasPericiasBase() {
    return [
        { name: 'Físicas', id: 'perListFisicas', pericias: ['força', 'constituição', 'luta', 'pontaria'] },
        { name: 'De Armas', id: 'perListArmas', pericias: ['armas_brancas', 'pistolas', 'rifle', 'longo_alcance'] },
        { name: 'De Mobilidade', id: 'perListFisicas2', pericias: [ 'acrobacia', 'furtividade', 'pilotagem'] },
        { name: 'Sociais', id: 'perListSociais', pericias: ['destreza', 'conversação', 'intimidação', 'psicologia'] },
        { name: 'Investigativas', id: 'perListInvestigacao', pericias: ['percepção', 'crime', 'tecnologia', 'mecanica', 'pesquisar', 'sobrevivencia'] },
        { name: 'De Conhecimento', id: 'perListConhecimento', pericias: ['artes', 'atualidades', 'ciencia', 'humanas', 'burocracia', 'medicina'] },
        { name: 'Mentais', id: 'perListMentais', pericias: ['vontade', 'ocultismo', 'magia', 'sorte'] }
    ];
}


function getCategoriaOriginalPericia(pericia) {
    const categoria = getCategoriasPericias().find(categoria => categoria.pericias.includes(pericia));
    return categoria ? categoria.id : 'perListExtras';
}

function normalizarPericias() {
    if (Array.isArray(ficha.pericias)) return;

    ficha.pericias = [
        getCategoriasPericiasBase().flatMap(categoria => categoria.pericias),
        [],
        [],
        [],
        [],
        []
    ];
}

function formatPericiaName(pericia) {
    return pericia
        .replace(/_/g, ' ')
        .replace(/\b\w/g, letra => letra.toUpperCase());
}

//Controles 

function registerScrollShadows() {
    document.querySelectorAll(".container-rolagem").forEach(container => {    
        function updateShadows() {
            const scrollTop = container.scrollTop;
            const maxScroll = container.scrollHeight - container.clientHeight;
    
            container.classList.toggle(
                "sombra-topo",
                scrollTop > 0
            );
    
            container.classList.toggle(
                "sombra-base",
                scrollTop < maxScroll - 1
            );
        }
    
        container.addEventListener("scroll", updateShadows);
    
        new ResizeObserver(updateShadows).observe(container);
    
        updateShadows();
    });
}

function isMobileDevice() {
  return window.matchMedia("(any-hover:none)").matches; 
}

function versionNumber(string) {
    return Number(string.replace(/\./g, ""));
}
