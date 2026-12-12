
const magiasContent = document.getElementsByClassName('magias-content')[0];
const habilidadesContent = document.getElementsByClassName('habilidades-content')[0];

// Renderização
function renderMagias() {
    magiasContent.innerHTML = ''; // Clear existing cards

    // Sort magias: favorites first
    const sortedMagias = [...ficha.magias].sort((a, b) => {
        if (a.isFavorite && !b.isFavorite) return -1;
        if (!a.isFavorite && b.isFavorite) return 1;
        return 0;
    });

    sortedMagias.forEach(magic => {
        const box = document.createElement('div');
        box.className = "carta-magia";
            if(!isMobileDevice()) {
                box.addEventListener('mouseenter', () => {
                    box.classList.add('hover')
                })
                box.addEventListener('mouseleave', () => {
                    box.classList.remove('hover')
                })
            }
            else {
                box.addEventListener('click', () => {
                    if(document.getElementsByClassName('hover')[0]) 
                    document.getElementsByClassName('hover')[0].classList.remove('hover');
                
                    box.classList.toggle('hover')
                })
            }
        const innerBox = document.createElement('div');
        innerBox.className = "carta-magia-interior";
        box.appendChild(innerBox);

        const frontSide = document.createElement('div');
        frontSide.className = "carta-magia-frente";
        const backSide = document.createElement('div');
        backSide.className = "carta-magia-verso";

        if (magic.isFavorite) {
            frontSide.classList.add('favoritado'); // Add a class for styling favorited items
        }
        aplicarCorDoElemento(box, magic) // ritual: cor do elemento escolhido

        const magicNameEl = document.createElement('h2');
        magicNameEl.className = "title";
        magicNameEl.textContent = magic.name;
        frontSide.appendChild(magicNameEl);

        const info = elementosRitual[magic.data && magic.data.elemento]
        if (info) {
            const rotulo = document.createElement('span')
            rotulo.className = 'rotulo-elemento'
            rotulo.textContent = 'Ritual de ' + info.nome
            frontSide.appendChild(rotulo)
        }

        const magicDescriptionEl = document.createElement('p');
        magicDescriptionEl.className = "descricao-magia container-rolagem";
        magicDescriptionEl.innerHTML = magic.description.replaceAll("\n", "<br>");
        backSide.appendChild(magicDescriptionEl);

        // Add favorite star icon
        const favoriteStar = document.createElement('span');
        favoriteStar.className = 'estrela-favorito';
        favoriteStar.innerHTML = '&#9733;'; // Unicode star character
        if (magic.isFavorite) {
            favoriteStar.style.display = "block";
        } else {
            favoriteStar.style.display = "none";
        }
        frontSide.appendChild(favoriteStar);

        const btnsDiv = document.createElement('div');
        btnsDiv.className = "grupo-botoes";
        backSide.appendChild(btnsDiv);

        btnsDiv.appendChild(botaoUsar(magic));

        if (magic.dice) {
            const rollBtn = document.createElement('button');
            rollBtn.className = 'btn';
            rollBtn.textContent = 'Rolar';
            rollBtn.onclick = (e) => {
                e.stopPropagation();
                rollDice(magic.dice, "dice");
            }
            btnsDiv.appendChild(rollBtn);
        }

        const editBtn = document.createElement('button');
        editBtn.className = 'btn';
        editBtn.textContent = 'Editar';
        btnsDiv.appendChild(editBtn)
        editBtn.addEventListener('click', () => {
            showMagicInfo(magic); // Pass the entire magic object
        });

        innerBox.appendChild(frontSide);
        innerBox.appendChild(backSide);

        magiasContent.appendChild(box);
    });
    registerScrollShadows()
    verifyAutoSave()
}
function renderHabilidades() {
    habilidadesContent.innerHTML = ''; // Clear existing cards

    // Sort habilidades: favorites first
    const sortedHabilidades = [...ficha.habilidades].sort((a, b) => {
        if (a.isFavorite && !b.isFavorite) return -1;
        if (!a.isFavorite && b.isFavorite) return 1;
        return 0;
    });

    sortedHabilidades.forEach(ability => {
        const box = document.createElement('div');
        box.className = "carta-habilidade";
        if(!isMobileDevice()) {
                box.addEventListener('mouseenter', () => {
                    box.classList.add('hover')
                })
                box.addEventListener('mouseleave', () => {
                    box.classList.remove('hover')
                })
            }
            else {
                box.addEventListener('click', () => {
                    if(document.getElementsByClassName('hover')[0]) 
                    document.getElementsByClassName('hover')[0].classList.remove('hover');
                
                    box.classList.toggle('hover')
                })
            }
        const innerBox = document.createElement('div');
        innerBox.className = "carta-habilidade-interior";
        box.appendChild(innerBox);

        const frontSide = document.createElement('div');
        frontSide.className = "carta-habilidade-frente";
        const backSide = document.createElement('div');
        backSide.className = "carta-habilidade-verso";

        if (ability.isFavorite) {
            frontSide.classList.add('favoritado'); // Add a class for styling favorited items
        }

        const abilityNameEl = document.createElement('h2');
        abilityNameEl.className = "title";
        abilityNameEl.style.color = "white";
        abilityNameEl.textContent = ability.name;
        frontSide.appendChild(abilityNameEl);

        const abilityDescriptionEl = document.createElement('p');
        abilityDescriptionEl.className = "descricao-habilidade container-rolagem";

        abilityDescriptionEl.textContent = ability.description;
        abilityDescriptionEl.style.whiteSpace = "pre-line";
        backSide.appendChild(abilityDescriptionEl);

        // Add favorite star icon
        const favoriteStar = document.createElement('span');
        favoriteStar.className = 'estrela-favorito';
        favoriteStar.innerHTML = '&#9733;'; // Unicode star character
        if (ability.isFavorite) {
            favoriteStar.style.display = "block";
        } else {
            favoriteStar.style.display = "none";
        }
        frontSide.appendChild(favoriteStar);

        const btnsDiv = document.createElement('div');
        btnsDiv.className = "grupo-botoes";
        backSide.appendChild(btnsDiv);

        btnsDiv.appendChild(botaoUsar(ability));

        if (ability.dice) {
            const rollBtn = document.createElement('button');
            rollBtn.className = 'btn';
            rollBtn.textContent = 'Rolar';
            rollBtn.onclick = (e) => {
                e.stopPropagation();
                rollDice(ability.dice, "dice");
            }
            btnsDiv.appendChild(rollBtn);
        }

        const editBtn = document.createElement('button');
        editBtn.className = 'btn';
        editBtn.textContent = 'Editar';
        btnsDiv.appendChild(editBtn)
        editBtn.addEventListener('click', () => {
            showAbilityInfo(ability); // Pass the entire magic object
        });

        innerBox.appendChild(frontSide);
        innerBox.appendChild(backSide);

        habilidadesContent.appendChild(box);
    });
    verifyAutoSave()
}
function renderTraumas() {

    const traumaContainer = document.getElementById('traumas-content')
    traumaContainer.innerHTML = '';

    // Sort traumas: favorites first
    const sortedTraumas = [...ficha.traumas].sort((a, b) => {
        if (a.isFavorite && !b.isFavorite) return -1;
        if (!a.isFavorite && b.isFavorite) return 1;
        return 0;
    });

    sortedTraumas.forEach(trauma => {
        const traumaCard = document.createElement('div');
        traumaCard.className = 'carta-trauma';
        traumaCard.textContent = trauma.name;
        traumaCard.dataset.traumaId = trauma.id; // Assuming trauma objects have an 'id' property
        
        traumaCard.addEventListener('click', (event) => {
            showTraumaInfo(trauma); // Pass the trauma object
        });

        traumaContainer.appendChild(traumaCard);
    });
    verifyAutoSave()
}

// Magias
const magicName = document.getElementById('magicName')
const magicDescription = document.getElementById('magicDescription')
const magicDice = document.getElementById('magicDice')

function startMagicCreation() {
    panelOpen("MagicCreate")
    magicName.value = ""
    magicDescription.value = ""
    magicDice.value = ""
    preencherCusto('magic')
    magicElement = undefined
    setRitualElement(null)
    createMagiaTab('magia')
}

var magicType = 'magia'
var magicElement

// Cores dos elementos de ritual: fundo, texto sobre o fundo
const elementosRitual = {
    medo:      { nome: 'Medo',      cor: '#bdffe1', texto: '#111' },
    morte:     { nome: 'Morte',     cor: '#1f1f21', texto: '#fff' },
    sangue:    { nome: 'Sangue',    cor: '#de0000', texto: '#fff' },
    realidade: { nome: 'Realidade', cor: '#ffd900', texto: '#111' },
    energia:   { nome: 'Energia',   cor: '#ff00ff', texto: '#fff' }
}

function createMagiaTab(tab) {
    magicType = tab
    document.getElementById('ritualTab').style.display = tab == 'ritual' ? 'flex' : 'none'
    document.getElementById('magiaTab').style.display = tab == 'ritual' ? 'none' : 'flex'
}

// Escolhe o elemento do ritual em criação e destaca o botão selecionado
function setRitualElement(elemento) {
    magicElement = elemento
    document.querySelectorAll('#ritualTab .botao-elemento').forEach(b => {
        b.classList.toggle('selecionado', b.dataset.elemento == elemento)
    })
}

// Aplica a cor do elemento numa carta (variáveis lidas pelo CSS)
function aplicarCorDoElemento(el, magic) {
    const info = elementosRitual[magic.data && magic.data.elemento]
    if (!info) return
    el.classList.add('ritual')
    el.style.setProperty('--cor-elemento', info.cor)
    el.style.setProperty('--cor-texto-elemento', info.texto)
}

function createMagic(load = false) {
    const diceString = magicDice.value;

    if (diceString && !isValidDiceExpression(diceString)) {
        magicDice.style.border = "2px solid red";
        return;
    } else {
        magicDice.style.border = "";
    }

    if (!magicName.value || !magicDescription.value) return;

    if (magicType == 'ritual' && !magicElement) {
        notificar('Escolha o elemento do ritual.')
        return
    }
    const data = magicType == 'ritual' ? { tipo: magicType, elemento: magicElement } : undefined
    const magicVar = {
        name: magicName.value,
        description: magicDescription.value,
        dice: magicDice.value,
        custo: lerCusto('magic'),
        data: data,
        isFavorite: false
    };

    if (!ficha.magias.some(m => m.name === magicVar.name) && !load) {
        ficha.magias.push(magicVar);
    }

    renderMagias(); // Re-render all magic cards

    if (!load) {
        panelClose();
    }
}

function showMagicInfo(magic) {
    const content = `
        <p class="text">Nome:</p>
        <input type="text" id="editMagicName" class="input" value="${magic.name}">
        <p class="text">Descrição:</p>
        <textarea id="editMagicDescription" class="input" style="resize: none;">${magic.description}</textarea>
        ${camposCustoHtml('editMagic', magic.custo)}
    `;
    panelOpen(null, "Editar Magia", content);

    const magicInfo = document.querySelector("#main-panel .box #dynamic-content");
    if (!magicInfo) return;

    const editMagicNameInput = document.getElementById('editMagicName');
    const editMagicDescriptionInput = document.getElementById('editMagicDescription');

    // Save Button
    const saveBtn = document.createElement('button');
    saveBtn.className = 'btn';
    saveBtn.textContent = 'Salvar';
    saveBtn.onclick = () => {
        magic.name = editMagicNameInput.value;
        magic.description = editMagicDescriptionInput.value;
        magic.custo = lerCusto('editMagic');
        renderMagias();
        panelClose();
    };
    magicInfo.appendChild(saveBtn);

    if (magic.dice) {
        const rollBtn = document.createElement('button');
        rollBtn.className = 'btn';
        rollBtn.textContent = 'Rolar';
        rollBtn.onclick = (e) => {
            e.stopPropagation();
            rollDice(magic.dice, "dice");
        }
        magicInfo.appendChild(rollBtn);
    }

    // Favorite Button
    const favoriteBtn = document.createElement('button');
    favoriteBtn.className = 'btn';
    favoriteBtn.textContent = magic.isFavorite ? 'Desfavoritar' : 'Favoritar';
    favoriteBtn.onclick = () => {
        magic.isFavorite = !magic.isFavorite;
        renderMagias(); // Re-render to update sorting and star
        panelClose(); // Close info panel after action
    };
    magicInfo.appendChild(favoriteBtn);

    // Duplicate Button
    const duplicateBtn = document.createElement('button');
    duplicateBtn.className = 'btn';
    duplicateBtn.textContent = 'Duplicar';
    duplicateBtn.onclick = () => {
        const duplicatedMagic = { ...magic, name: magic.name + " (Cópia)", isFavorite: false }; // Create a copy, change name, not favorited by default
        ficha.magias.push(duplicatedMagic);
        renderMagias(); // Re-render to show the new item
        panelClose(); // Close info panel after action
    };
    magicInfo.appendChild(duplicateBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn botao-excluir';
    deleteBtn.textContent = 'Excluir';
    deleteBtn.onclick = () => {
        const magicIndex = ficha.magias.findIndex(m => m.name === magic.name); // Find by name, assuming names are unique enough for deletion
        if (magicIndex > -1) {
            ficha.magias.splice(magicIndex, 1);
        }
        renderMagias(); // Re-render after deletion
        panelClose();
    };
    magicInfo.appendChild(deleteBtn);
}

//Habilidades
const abilityName = document.getElementById('abilityName');
const abilityDescription = document.getElementById('abilityDescription');
const abilityDice = document.getElementById('abilityDice');

function startAbilityCreation() {
    panelOpen("AbilityCreate");
    abilityName.value = "";
    abilityDescription.value = "";
    abilityDice.value = "";
    preencherCusto('ability');
}

document.getElementById('abilityCreateBtn').addEventListener('click', function() {
    createAbility(abilityName.value, abilityDescription.value, abilityDice.value, false, lerCusto('ability'))
    console.log("a")
})

function createAbility(nome, descricao, dado, load = false, custo = null) {
    if(!nome&&!descricao) return;
    const abilityVar = {
        name: nome,
        description: descricao,
        dice: dado,
        custo: custo || { pv: 0, pe: 0, md: 0 },
        isFavorite: false
    };

    if (!ficha.habilidades.some(h => h.name === nome) && !load) {
        ficha.habilidades.push(abilityVar);
    }

    panelClose()
    renderHabilidades()
}

function showAbilityInfo(ability) {
    const content = `
        <p class="text">Nome:</p>
        <input type="text" id="editAbilityName" class="input" value="${ability.name}">
        <p class="text">Descrição:</p>
        <textarea id="editAbilityDescription" class="input" style="resize: none;">${ability.description}</textarea>
        <p class="text">${ability.dice ? `Dado: ${ability.dice}` : ""}</p>
        ${camposCustoHtml('editAbility', ability.custo)}
    `;
    panelOpen(null, "Editar Habilidade", content);

    const abilityInfo = document.querySelector("#main-panel .box #dynamic-content");
    if (!abilityInfo) return;

    const editAbilityNameInput = document.getElementById('editAbilityName');
    const editAbilityDescriptionInput = document.getElementById('editAbilityDescription');

    // Save Button
    const saveBtn = document.createElement('button');
    saveBtn.className = 'btn';
    saveBtn.textContent = 'Salvar';
    saveBtn.onclick = () => {
        ability.name = editAbilityNameInput.value;
        ability.description = editAbilityDescriptionInput.value;
        ability.custo = lerCusto('editAbility');
renderHabilidades();
        panelClose();
    };
    abilityInfo.appendChild(saveBtn);

    if (ability.dice) {
        const rollBtn = document.createElement('button');
        rollBtn.className = 'btn';
        rollBtn.textContent = 'Rolar';
        rollBtn.onclick = (e) => {
            e.stopPropagation();
            rollDice(ability.dice, "dice");
        }
        abilityInfo.appendChild(rollBtn);
    }

    // Favorite Button
    const favoriteBtn = document.createElement('button');
    favoriteBtn.className = 'btn';
    favoriteBtn.textContent = ability.isFavorite ? 'Desfavoritar' : 'Favoritar';
    favoriteBtn.onclick = () => {
        ability.isFavorite = !ability.isFavorite;
renderHabilidades(); // Re-render to update sorting and star
        panelClose(); // Close info panel after action
    };
    abilityInfo.appendChild(favoriteBtn);

    // Duplicate Button
    const duplicateBtn = document.createElement('button');
    duplicateBtn.className = 'btn';
    duplicateBtn.textContent = 'Duplicar';
    duplicateBtn.onclick = () => {
        const duplicatedAbility = { ...ability, name: ability.name + " (Cópia)", isFavorite: false }; // Create a copy, change name, not favorited by default
        ficha.habilidades.push(duplicatedAbility);
renderHabilidades(); // Re-render to show the new item
        panelClose(); // Close info panel after action
    };
    abilityInfo.appendChild(duplicateBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn botao-excluir';
    deleteBtn.textContent = 'Excluir';
    deleteBtn.onclick = () => {
        const abilityIndex = ficha.habilidades.findIndex(a => a.name === ability.name); // Find by name, assuming names are unique enough for deletion
        if (abilityIndex > -1) {
            ficha.habilidades.splice(abilityIndex, 1);
        }
renderHabilidades(); // Re-render after deletion
        panelClose();
    };
    abilityInfo.appendChild(deleteBtn);
}

//Traumas
function startTraumaCreation() {
    panelOpen("TraumaCreate");
    document.getElementById('traumaName').value = "";
    document.getElementById('traumaDescription').value = "";
    document.getElementById('traumaDice').value = "";
    document.getElementById('traumaTime').value = "";
}

function createTrauma() {
    const name = document.getElementById('traumaName').value;
    const description = document.getElementById('traumaDescription').value;
    const dice = document.getElementById('traumaDice').value;
    const time = document.getElementById('traumaTime').value;

    var tipoT

    if (!name) {
        notificar("O nome do trauma é obrigatório.", "aviso");
        return;
    }


    // Usa regex para separar número e tipo
    if (time.toUpperCase() === 'PER') {
        numero = 'PER';
        tipoT = 'PER';
    } else {
        const match = time.match(/^(\d+)([a-zA-Z]+)$/);
        if (!match) {
            notificar("Formato de tempo inválido. Use algo como '1D', '2H', '12M' ou 'PER'.", "aviso");
            return;
        }
        numero = parseInt(match[1], 10);
        tipoT = match[2].toUpperCase();
    }

    const newTrauma = {
        name: name,
        description: description,
        dado: dice,
        time: { numero, tipoT },
        isFavorite: false
    };

    ficha.traumas.push(newTrauma);
    renderTraumas();
    panelClose();

}

function showTraumaInfo(trauma) { // Now accepts the trauma object
    const content = `
        <p class="text">Nome:</p>
        <input type="text" id="editTraumaName" class="input" value="${trauma.name}">
        <p class="text">Descrição:</p>
        <textarea id="editTraumaDescription" class="input" style="resize: none;">${trauma.description}</textarea>
        <p class="text">${trauma.dado ? `Dado: ${trauma.dado}` : ""}</p>
        <p class="text">Tempo: ${trauma.time.numero === 'PER' ? 'PER' : `${trauma.time.numero} ${trauma.time.tipo}`}</p>
    `;
    panelOpen(null, "Editar Trauma", content);

    const traumaInfo = document.querySelector("#main-panel .box #dynamic-content");
    if (!traumaInfo) return;

    const editTraumaNameInput = document.getElementById('editTraumaName');
    const editTraumaDescriptionInput = document.getElementById('editTraumaDescription');

    // Save Button
    const saveBtn = document.createElement('button');
    saveBtn.className = 'btn';
    saveBtn.textContent = 'Salvar';
    saveBtn.onclick = () => {
        trauma.name = editTraumaNameInput.value;
        trauma.description = editTraumaDescriptionInput.value;
        renderTraumas();
        panelClose();
    };
    traumaInfo.appendChild(saveBtn);

    // Duplicate Button
    const duplicateBtn = document.createElement('button');
    duplicateBtn.className = 'btn';
    duplicateBtn.textContent = 'Duplicar';
    duplicateBtn.onclick = () => {
        const duplicatedTrauma = { ...trauma, name: trauma.name + " (Cópia)", isFavorite: false }; // Create a copy, change name, not favorited by default
        ficha.traumas.push(duplicatedTrauma);
        renderTraumas(); // Re-render to show the new item
        panelClose(); // Close info panel after action
    };
    traumaInfo.appendChild(duplicateBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn botao-excluir';
    deleteBtn.textContent = 'Excluir';
    deleteBtn.onclick = () => {
        const traumaIndex = ficha.traumas.findIndex(t => t.name === trauma.name); // Find by name, assuming names are unique enough for deletion
        if (traumaIndex > -1) {
            ficha.traumas.splice(traumaIndex, 1);
        }
        renderTraumas(); // Re-render after deletion
        panelClose();
    };
    traumaInfo.appendChild(deleteBtn);
}

function deleteTrauma(traumaId) {
    const traumaIndex = ficha.traumas.findIndex(trauma => trauma.id === traumaId);
    if (traumaIndex > -1) {
        ficha.traumas.splice(traumaIndex, 1);
    }
    renderTraumas(); // Re-render after deletion
}

const preset = {
    "armas": [
    // ARMAS BRANCAS - PEQUENAS - CORTE
    {
        name: "Faca de cozinha",
        description: "Uma faca comum, encontrada facilmente em cozinhas.",
        weight: 2,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "corte", damage: "1d8", critical: "1d8 + Força" }
    },
    {
        name: "Faca",
        description: "Uma faca simples e versátil.",
        weight: 2,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "corte", damage: "1d10", critical: "1d10 + Força" }
    },
    {
        name: "Faca de caça",
        description: "Faca resistente, feita para atividades de caça e sobrevivência.",
        weight: 2,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "corte", damage: "1d10", critical: "12 + Força" }
    },
    {
        name: "Faca de corte",
        description: "Lâmina extremamente afiada, capaz de causar ferimentos profundos.",
        weight: 2,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "corte", damage: "1d10 + Sangramento", critical: "10 + Sangramento" }
    },
    {
        name: "Foice de mão",
        description: "Pequena foice usada principalmente para cortar vegetação.",
        weight: 2,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "corte", damage: "1d10", critical: "1d10 + 1d6" }
    },
    {
        name: "Canivete",
        description: "Pequena lâmina dobrável, fácil de esconder e transportar.",
        weight: 1,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "corte", damage: "1d6", critical: "1d8 + Força" }
    },
    {
        name: "Adaga",
        description: "Lâmina curta feita principalmente para estocadas.",
        weight: 2,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "corte", damage: "1d8", critical: "1d8 + Destreza" }
    },
    {
        name: "Estilete",
        description: "Lâmina fina e pequena, adequada para golpes precisos.",
        weight: 1,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "corte", damage: "1d4 + Destreza", critical: "6 + Destreza" }
    },

    // ARMAS BRANCAS - PEQUENAS - CONTUSÃO
    {
        name: "Soco inglês",
        description: "Arma metálica colocada sobre os dedos para aumentar o impacto dos socos.",
        weight: 1,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "contusao", damage: "1d6 + Força", critical: "8 + Força" }
    },
    {
        name: "Martelo de unha",
        description: "Ferramenta pesada que pode ser utilizada como arma improvisada.",
        weight: 2,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "contusao", damage: "1d8 + Força", critical: "10 + Força" }
    },
    {
        name: "Cassetete",
        description: "Bastão curto utilizado para desferir golpes contundentes.",
        weight: 2,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "contusao", damage: "1d8", critical: "1d8 + Força" }
    },
    {
        name: "Chave inglesa",
        description: "Ferramenta pesada capaz de causar fortes impactos.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "pequena", category: "contusao", damage: "1d8 + Força", critical: "2d6 + Força" }
    },

    // ARMAS BRANCAS - MÉDIAS - CORTE
    {
        name: "Espada",
        description: "Arma equilibrada, capaz de realizar cortes e estocadas.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "corte", damage: "1d12", critical: "2x" }
    },
    {
        name: "Katana",
        description: "Espada japonesa leve, favorecendo golpes rápidos e precisos.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "corte", damage: "1d10 + Destreza", critical: "2x" }
    },
    {
        name: "Foice",
        description: "Lâmina curva presa a um cabo, capaz de realizar cortes amplos.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "corte", damage: "1d10", critical: "1d12 + Destreza" }
    },
    {
        name: "Sabre",
        description: "Espada de lâmina curva, leve e adequada para cortes rápidos.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "corte", damage: "1d10 + Destreza + Sangramento (Constituição DT 6 resiste)", critical: "2x + Sangramento (Constituição DT 10 resiste)" }
    },
    {
        name: "Rapieira",
        description: "Espada fina e longa, especializada em estocadas.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "corte", damage: "1d8 + Destreza", critical: "2x + Sangramento" }
    },
    {
        name: "Kukri",
        description: "Lâmina curva e pesada, projetada para cortes fortes.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "corte", damage: "1d10", critical: "1d10 + Sangramento" }
    },

    // ARMAS BRANCAS - MÉDIAS - CONTUSÃO
    {
        name: "Taco",
        description: "Simples, comum e fácil de encontrar.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "contusao", damage: "1d10 + Força", critical: "2d8" }
    },
    {
        name: "Bastão reforçado",
        description: "Um bastão mais pesado e resistente, feito para suportar impactos.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "contusao", damage: "1d10 + Força", critical: "1d12 + Força" }
    },
    {
        name: "Porrete",
        description: "Pedaço de madeira pesado, geralmente improvisado.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "contusao", damage: "1d10", critical: "1d12 + Força" }
    },
    {
        name: "Pé de cabra",
        description: "Ferramenta pesada de metal que pode ser usada para golpes.",
        weight: 3,
        type: "arma",
        data: { type: "branca", size: "media", category: "contusao", damage: "1d10 + Força", critical: "2d8 + Força" }
    },

    // ARMAS BRANCAS - GRANDES - CORTE
    {
        name: "Espada Longa",
        description: "Espada de duas mãos com uma lâmina longa e pesada.",
        weight: 5,
        type: "arma",
        data: { type: "branca", size: "grande", category: "corte", damage: "1d12", critical: "1d12 + Força" }
    },
    {
        name: "Machado Longo",
        description: "Machado preso a um cabo comprido, aumentando seu alcance e força de impacto.",
        weight: 5,
        type: "arma",
        data: { type: "branca", size: "grande", category: "corte", damage: "1d10 + Força", critical: "2d10 + Força" }
    },
    {
        name: "Montante",
        description: "Espada extremamente grande e pesada, utilizada com ambas as mãos.",
        weight: 5,
        type: "arma",
        data: { type: "branca", size: "grande", category: "corte", damage: "2d8", critical: "2x" }
    },
    {
        name: "Alabarda",
        description: "Arma de haste longa que combina uma lâmina de machado com uma ponta de lança.",
        weight: 5,
        type: "arma",
        data: { type: "branca", size: "grande", category: "corte", damage: "1d12", critical: "1d12 + Força" }
    },
    {
        name: "Lança",
        description: "Arma de haste longa terminada em uma ponta afiada.",
        weight: 5,
        type: "arma",
        data: { type: "branca", size: "grande", category: "corte", damage: "1d10", critical: "1d10 + Força" }
    },
    {
        name: "Glaive",
        description: "Arma de haste longa com uma grande lâmina curva na extremidade.",
        weight: 5,
        type: "arma",
        data: { type: "branca", size: "grande", category: "corte", damage: "1d10", critical: "1d10 + 1d6" }
    },

    // ARMAS BRANCAS - GRANDES - CONTUSÃO
    {
        name: "Marreta",
        description: "Ferramenta extremamente pesada capaz de causar impactos devastadores.",
        weight: 8,
        type: "arma",
        data: { type: "branca", size: "grande", category: "contusao", damage: "1d12 + Força", critical: "2d12 + Força" }
    },
    {
        name: "Maça Grande",
        description: "Arma pesada com uma cabeça metálica projetada para esmagar.",
        weight: 5,
        type: "arma",
        data: { type: "branca", size: "grande", category: "contusao", damage: "1d10 + Força", critical: "2d10 + Força" }
    },
    {
        name: "Bastão",
        description: "Arma simples e versátil, podendo ser usada para bloquear e golpear.",
        weight: 5,
        type: "arma",
        data: { type: "branca", size: "grande", category: "contusao", damage: "1d8 + Força", critical: "1d10 + Força" }
    },

    // PISTOLAS
    {
        name: "Estilingue",
        description: "Simples, improvisado, útil contra animais.",
        weight: 1,
        type: "arma",
        data: { type: "pistola", damage: "1d6", critical: "1d8", mmo: 0, maxMmo: 0 }
    },
    {
        name: "Revólver .38",
        description: "Arma simples e confiável, com capacidade limitada de munição.",
        weight: 2,
        type: "arma",
        data: { type: "pistola", damage: "1d8", critical: "1d12", mmo: 0, maxMmo: 6 }
    },
    {
        name: "Revólver de cano longo",
        description: "Revólver com cano alongado, favorecendo a precisão e o alcance.",
        weight: 2,
        type: "arma",
        data: { type: "pistola", damage: "1d10", critical: "1d12 + 1d8", mmo: 0, maxMmo: 8 }
    },
    {
        name: "Desert Eagle",
        description: "Pistola pesada de alto poder de fogo.",
        weight: 3,
        type: "arma",
        data: { type: "pistola", damage: "1d12", critical: "2d8", mmo: 0, maxMmo: 8 }
    },
    {
        name: "Pistola policial",
        description: "Pistola semiautomática equilibrada e de uso comum.",
        weight: 2,
        type: "arma",
        data: { type: "pistola", damage: "1d8", critical: "1d10", mmo: 0, maxMmo: 12 }
    },
    {
        name: "Sinalizador",
        description: "Uma arma de grande impacto e incineradora; um tiro deixa o alvo em chamas.",
        weight: 2,
        type: "arma",
        data: { type: "pistola", damage: "2d10", critical: "4d8", mmo: 0, maxMmo: 2 }
    },

    // RIFLES
    {
        name: "Rifle Bolt Action",
        description: "Rifle de ferrolho, preciso e potente, mas de baixa cadência.",
        weight: 5,
        type: "arma",
        data: { type: "rifle", damage: "1d12", critical: "2d10", mmo: 0, maxMmo: 5 }
    },
    {
        name: "Rifle Lever Action",
        description: "Rifle de alavanca com boa cadência e potência.",
        weight: 5,
        type: "arma",
        data: { type: "rifle", damage: "1d10", critical: "2d8", mmo: 0, maxMmo: 8 }
    },
    {
        name: "Fuzil de Assalto",
        description: "Arma automática versátil, adequada para combates prolongados.",
        weight: 5,
        type: "arma",
        data: { type: "rifle", damage: "1d10", critical: "2d8", mmo: 0, maxMmo: 24 }
    },
    {
        name: "Fuzil Antimaterial",
        description: "Rifle extremamente potente, projetado para atingir alvos resistentes.",
        weight: 8,
        type: "arma",
        data: { type: "rifle", damage: "2d12", critical: "4d12", mmo: 0, maxMmo: 5 }
    },
    {
        name: "Carabina",
        description: "Rifle compacto, equilibrando alcance, potência e mobilidade.",
        weight: 3,
        type: "arma",
        data: { type: "rifle", damage: "1d10", critical: "1d12 + 1d6", mmo: 0, maxMmo: 10 }
    },
    {
        name: "Escopeta",
        description: "Arma de alto impacto, especialmente perigosa em curta distância.",
        weight: 5,
        type: "arma",
        data: { type: "rifle", damage: "Curta: 4d8; Média: 2d8; Longa: 1d8", critical: "2x", mmo: 0, maxMmo: 2 }
    },

    // LONGO ALCANCE
    {
        name: "Sniper de Suporte",
        description: "Rifle de precisão voltado para disparos à distância.",
        weight: 5,
        type: "arma",
        data: { type: "longo_alcance", damage: "1d12", critical: "2d10", mmo: 0, maxMmo: 8 }
    },
    {
        name: "Sniper de Ação",
        description: "Rifle de precisão voltado para disparos rápidos durante o combate.",
        weight: 5,
        type: "arma",
        data: { type: "longo_alcance", damage: "2d8", critical: "2d12", mmo: 0, maxMmo: 10 }
    },
    {
        name: "Espingarda",
        description: "Arma de longo alcance especializada em disparos de alta dispersão.",
        weight: 5,
        type: "arma",
        data: { type: "longo_alcance", damage: "2d10", critical: "3d10", mmo: 0, maxMmo: 2 }
    }
    ],
    "municoes": [
    {
        name: "Bala de pistola",
        description: "Munição avulsa para pistola. Ao usar, recarrega 1 de munição da arma equipada.",
        weight: 0,
        type: "municao",
        data: { type: "bala", weapon: "pistola" }
    },
    {
        name: "Cartucho de pistola",
        description: "Cartucho completo para pistola. Recarrega a arma por inteiro, mas só pode ser usado quando a munição dela estiver zerada.",
        weight: 1,
        type: "municao",
        data: { type: "cartucho", weapon: "pistola" }
    },
    {
        name: "Bala de rifle",
        description: "Munição avulsa para rifle. Ao usar, recarrega 1 de munição da arma equipada.",
        weight: 0,
        type: "municao",
        data: { type: "bala", weapon: "rifle" }
    },
    {
        name: "Cartucho de rifle",
        description: "Cartucho completo para rifle. Recarrega a arma por inteiro, mas só pode ser usado quando a munição dela estiver zerada.",
        weight: 1,
        type: "municao",
        data: { type: "cartucho", weapon: "rifle" }
    },
    {
        name: "Bala de longo alcance",
        description: "Munição avulsa para arma de longo alcance. Ao usar, recarrega 1 de munição da arma equipada.",
        weight: 0,
        type: "municao",
        data: { type: "bala", weapon: "longo_alcance" }
    },
    {
        name: "Cartucho de longo alcance",
        description: "Cartucho completo para arma de longo alcance. Recarrega a arma por inteiro, mas só pode ser usado quando a munição dela estiver zerada.",
        weight: 1,
        type: "municao",
        data: { type: "cartucho", weapon: "longo_alcance" }
    }
    ],
    "vestimentas": [
        {
            name: "Casaco",
            description: "Roupas quentes e confortáveis. Oferece 2 de defesa a cortes e proteção térmica.",
            weight: 2,
            type: "vestimenta",
            data: {}
        },
        {
            name: "Roupa de viajante",
            description: "Roupas curtas e bem ventiladas, ideais para grandes viagens em regiões quentes. Oferece resistência completa ao calor.",
            weight: 1,
            type: "vestimenta",
            data: {}
        },
        {
            name: "Colete à prova de balas",
            description: "Roupas que protegem seu personagem de forma passiva contra tiros. Aumenta a DT de acertos de ataques cortantes em 3 e de tiros em 5.",
            weight: 3,
            type: "vestimenta",
            data: {}
        },
        {
            name: "Colete anticortes",
            description: "Roupas que protegem seu personagem de forma passiva contra cortes. Aumenta a DT de acertos de ataques cortantes em 5.",
            weight: 2,
            type: "vestimenta",
            data: {}
        },
        {
            name: "Roupa Flutuante",
            description: "Roupas que boiam na água. Oferece vantagem para nadar.",
            weight: 2,
            type: "vestimenta",
            data: {}
        },
        {
            name: "Roupa apropriada",
            description: "Não é uma roupa específica, mas roupas apropriadas em certas ocasiões, como fardas, ternos etc. Oferece vantagem em testes de Conversação.",
            weight: 2,
            type: "vestimenta",
            data: {}
        }
    ],

    "itens":[

    // DOCUMENTOS
    {
        name: "Diário",
        description: "Um diário pessoal.",
        weight: 1,
        type: "documento",
        data: {}
    },
    {
        name: "Mapa",
        description: "Um mapa da região, recebe vantagem em testes de jornada.",
        weight: 0,
        type: "documento",
        data: {}
    },
    {
        name: "Relatório de investigação",
        description: "Um documento contendo informações sobre um caso ou ocorrência.",
        weight: 0,
        type: "documento",
        data: {}
    },

    // ITENS COMUNS
    {
        name: "Lanterna",
        description: "Uma lanterna portátil utilizada para iluminar ambientes escuros.",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Isqueiro",
        description: "Um pequeno isqueiro metálico.",
        weight: 0,
        type: "item",
        data: {}
    },
    {
        name: "Caixa de fósforos",
        description: "Uma pequena caixa contendo fósforos.",
        weight: 0,
        type: "item",
        data: {}
    },
    {
        name: "Corda",
        description: "Uma corda resistente, útil para escaladas e amarrações.",
        weight: 3,
        type: "item",
        data: {}
    },
    {
        name: "Fita adesiva",
        description: "Um rolo de fita adesiva resistente.",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Binóculos",
        description: "Um instrumento óptico utilizado para observar objetos distantes. Oferece vantagem a testes de percepção à distância.",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Câmera fotográfica",
        description: "Uma câmera utilizada para registrar imagens.",
        weight: 2,
        type: "item",
        data: {}
    },
    {
        name: "Rádio comunicador",
        description: "Um aparelho portátil utilizado para comunicação à distância.",
        weight: 2,
        type: "item",
        data: {}
    },
    {
        name: "Bandagem",
        description: "Um rolo de bandagens anestésicas. Cura 1d4 de vida, não cura lesão grave nem sangramento",
        weight: 2,
        type: "item",
        data: {}
    },
    {
        name: "Kit de primeiros socorros",
        description: "Uma pequena maleta contendo materiais básicos para tratar ferimentos. Cura 1d8 de vida, não cura lesão grave",
        weight: 2,
        type: "item",
        data: {}
    },
    {
        name: "Kit de primeiros socorros avançado",
        description: "Uma maleta contendo materiais mais avançados para tratar ferimentos. Cura 2d6 de vida",
        weight: 2,
        type: "item",
        data: {}
    },
    {
        name: "Espelho pequeno",
        description: "Um pequeno espelho de bolso.",
        weight: 0,
        type: "item",
        data: {}
    },
    {
        name: "Pé de cabra",
        description: "Uma ferramenta metálica utilizada para forçar aberturas e remover objetos.",
        weight: 3,
        type: "item",
        data: {}
    },
    {
        name: "Alicate",
        description: "Uma ferramenta utilizada para segurar, dobrar ou cortar materiais.",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Bússola",
        description: "Um instrumento utilizado para orientação geográfica. Dá vantagem em testes de jornada",
        weight: 0,
        type: "item",
        data: {}
    },

    // EXPLORAÇÃO
    {
        name: "Detector de metais",
        description: "Um equipamento eletrônico capaz de identificar objetos metálicos próximos.",
        weight: 3,
        type: "item",
        data: {}
    },
    {
        name: "Câmera infravermelha",
        description: "Uma câmera capaz de registrar imagens utilizando radiação infravermelha.",
        weight: 3,
        type: "item",
        data: {}
    },
    {
        name: "Medidor de radiação",
        description: "Um aparelho utilizado para detectar e medir níveis de radiação.",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Kit de escalada",
        description: "Um conjunto de equipamentos utilizados para escalar superfícies e estruturas.",
        weight: 3,
        type: "item",
        data: {}
    },
    {
        name: "Máscara de gás",
        description: "Uma máscara que protege o usuário contra determinados gases e partículas.",
        weight: 2,
        type: "item",
        data: {}
    },
    {
        name: "Kit de arrombamento",
        description: "Um conjunto de ferramentas pequenas utilizadas para abrir fechaduras. Oferece +1 tentativa por rodada para destravar trancas",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Holofote portátil",
        description: "Uma fonte de iluminação potente, capaz de iluminar grandes áreas.",
        weight: 5,
        type: "item",
        data: {}
    },
    {
        name: "Localizador GPS",
        description: "Um aparelho eletrônico utilizado para identificar sua localização.",
        weight: 1,
        type: "item",
        data: {}
    },

    // CONSUMÍVEIS
    {
        name: "Analgésicos",
        description: "Medicamentos utilizados para aliviar dores. Cura 2 PV e 1 PE",
        weight: 0,
        type: "item",
        data: {}
    },
    {
        name: "Antisséptico",
        description: "Uma solução utilizada para limpar ferimentos e reduzir o risco de infecções. Pode ser utilizado para criar bandagens que curam lesão grave",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Ataduras",
        description: "Faixas de tecido utilizadas para proteger e comprimir ferimentos. Cura sangramento",
        weight: 0,
        type: "item",
        data: {}
    },
    {
        name: "Energético",
        description: "Uma bebida estimulante. Dá 1d4 de PE, role Constituição DT 4; caso falhe, perde 1d4 de medo.",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Sinalizador",
        description: "Um dispositivo luminoso utilizado para indicar uma localização ou pedir ajuda.",
        weight: 1,
        type: "item",
        data: {}
    },
    {
        name: "Pó fluorescente",
        description: "Um pó que brilha quando exposto à luz ultravioleta.",
        weight: 0,
        type: "item",
        data: {}
    },

    // ARTEFATOS
    {
        name: "Vela que nunca apaga",
        description: "Uma vela roxa com o símbolo de energia, cuja chama rosa permanece acesa mesmo diante de ventos ou tentativas de apagá-la.",
        weight: 0,
        type: "artefato",
        data: {}
    },
    {
        name: "Espelho rachado",
        description: "Um espelho antigo que, ocasionalmente, reflete lugares diferentes daqueles em que se encontra.",
        weight: 1,
        type: "artefato",
        data: {}
    },
    {
        name: "Relógio atrasado",
        description: "Um relógio de bolso que parece perder tempo quando está próximo de manifestações do Outro Lado.",
        weight: 1,
        type: "artefato",
        data: {}
    }
]

}

// ====================== CONDIÇÕES ======================
// Ficam na própria ficha (ficha.condicoes), então funcionam com ou sem sala.
// Formato: { <id>: { nome, descricao, turnos } }  (turnos 0 = sem limite)
const CONDICOES = [
  { nome: 'Queimando', descricao: 'Ao entrar em chamas, você recebe 1d6 por rodada, tendo alguém gastar uma ação para se apagar.' },
  { nome: 'Frio', descricao: 'Em ambiente frio, você fica desconfortável: desvantagem em testes físicos, de armas e de mobilidade. Perde a condição com roupa que dê 2 de defesa ou proteção térmica.' },
  { nome: 'Quente', descricao: 'Em ambiente quente, você fica desconfortável: desvantagem em testes físicos, de armas e de mobilidade. Perde a condição se conseguir se ventilar; tirar parte da roupa exige Constituição DT 8 + DA para resistir.' },
  { nome: 'Congelando', descricao: 'Depois de 2 cenas completas, 6 ações ou um tempo definido pelo mestre com frio: desvantagem em todos os testes. Precisa rolar Constituição DT 10 + DA para se manter consciente.' },
  { nome: 'Sangrando', turnos: 2, descricao: 'Ao receber um golpe cortante ou se machucar com algo que cause sangramento, teste de Constituição para resistir; se falhar, recebe 1d4 de dano por 2 rodadas. É possível estancar até 4 sangramentos.' },
  { nome: 'Imóvel', descricao: 'Não consegue se mover.' },
  { nome: 'Inconsciente', descricao: 'Perde a consciência durante 1d4 rodadas ou uma cena.' },
  { nome: 'Fraco', descricao: 'Recebe uma penalidade em todo teste de Força, Constituição e Destreza.' },
  { nome: 'Mobilidade debilitada', descricao: 'Ao se machucar nas pernas, ou quando a carga está maximizada, o deslocamento é reduzido à metade.' },
  { nome: 'Caído', descricao: 'Quando algo te fizer cair, teste de Destreza; se falhar, fica com Mobilidade debilitada e penalidade em testes de Reação.' },
  { nome: 'Cego', descricao: 'Recebe 3 desvantagens para Reagir e em testes relacionados à visão. Dura 1d4 rodadas ou uma cena.' },
  { nome: 'Surdo', descricao: 'Não consegue realizar testes de audição, além de não conseguir escutar.' },
  { nome: 'Desprevenido', descricao: 'Não pode Reagir a ataques.' },
  { nome: 'Memento Mori', descricao: 'Com a vida entre 0 e -9, você cai e precisa ser salvo. Tem 3 rodadas para ser recuperado com Medicina DT 10 + sua vida negativa; se não for, morre permanentemente, narrando seu último pensamento e/ou últimas palavras. Se um teste te recuperar, você é estabilizado com 1 de PV e rola Constituição (sem a penalidade de Fraco); se falhar, fica desacordado até o fim da cena, podendo escolher quando acorda.' },
  { nome: 'Traumatizado', descricao: 'Após um evento horrível (ver alguém que ama morrer, um massacre de perto), o mestre rola 2d10 para adicionar um trauma ao personagem, ou escolhe um. Pode ser temporário (dias ou cenas) ou permanente.' },
  { nome: 'Delirando', descricao: 'O medo toma conta das suas ações, e você perde sua ação para o mestre. (O mestre não pode fazer o personagem realizar uma ação que ele não faria, embora possa sugerir ao jogador depois que ele reassumir o controle.)' }
];


function novoIdCondicao() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

function condicoesDaFicha() {
    if (!ficha.condicoes || typeof ficha.condicoes !== 'object' || Array.isArray(ficha.condicoes)) ficha.condicoes = {}
    return ficha.condicoes
}

function adicionarCondicaoFicha(nome, turnos, descricao) {
    nome = String(nome || '').trim().slice(0, 40)
    if (!nome) { notificar('Escolha ou digite a condição.', 'aviso'); return false }
    const padrao = CONDICOES.find(c => c.nome.toLowerCase() === nome.toLowerCase())
    const t = Math.max(0, Math.min(99, Math.floor(Number(turnos) || 0)))
    const desc = String(descricao != null && descricao !== '' ? descricao : (padrao ? padrao.descricao : '')).slice(0, 700)
    condicoesDaFicha()[novoIdCondicao()] = { nome: padrao ? padrao.nome : nome, turnos: t, descricao: desc }
    condicoesMudaram()
    return true
}

function removerCondicaoFicha(id) {
    delete condicoesDaFicha()[id]
    condicoesMudaram()
}

function alterarTurnosCondicaoFicha(id, turnos) {
    const c = condicoesDaFicha()[id]
    if (!c) return
    c.turnos = Math.max(0, Math.min(99, Math.floor(Number(turnos) || 0)))
    condicoesMudaram()
}

function condicoesMudaram() {
    renderCondicoes()
    verifyAutoSave() // salva e, se estiver numa sala, envia ao mestre
}

function textoDaCondicao(c) {
    return [c.descricao, c.turnos ? c.turnos + ' turno(s) restante(s)' : 'Sem limite de turnos'].filter(Boolean).join('\n')
}

// Redesenha os emblemas perto dos status e o painel de condições (se existir na tela)
function renderCondicoes() {
    const lista = Object.entries(condicoesDaFicha())
    const emblemas = document.getElementById('condicoes-emblemas')
    if (emblemas) {
        emblemas.replaceChildren(...lista.map(([id, c]) => {
            const e = document.createElement('span')
            e.className = 'condicao-emblema'
            e.title = textoDaCondicao(c)
            e.textContent = c.nome + (c.turnos ? ' (' + c.turnos + ')' : '')
            return e
        }))
    }
    const contagem = document.getElementById('condicoes-contagem')
    if (contagem) contagem.textContent = lista.length ? lista.length : ''
    const botao = document.getElementById('condicoes-botao')
    if (botao) botao.classList.toggle('com-condicoes', lista.length > 0)

    const painel = document.querySelector('.condicoes-lista')
    if (!painel) return
    if (!lista.length) {
        const vazio = document.createElement('p')
        vazio.className = 'text sm'
        vazio.textContent = 'Nenhuma condição ativa.'
        painel.replaceChildren(vazio)
        return
    }
    painel.replaceChildren(...lista.map(([id, c]) => {
        const linha = document.createElement('div')
        linha.className = 'condicao-linha'
        const topo = document.createElement('div')
        topo.className = 'condicao-topo'
        const nome = document.createElement('b')
        nome.textContent = c.nome
        const rotulo = document.createElement('label')
        rotulo.className = 'text sm'
        rotulo.textContent = 'Turnos '
        const turnos = document.createElement('input')
        turnos.type = 'number'; turnos.min = 0; turnos.max = 99
        turnos.value = c.turnos || 0
        turnos.title = '0 = sem limite'
        turnos.addEventListener('change', () => alterarTurnosCondicaoFicha(id, turnos.value))
        rotulo.appendChild(turnos)
        const remover = document.createElement('button')
        remover.className = 'btn'
        remover.textContent = 'Remover'
        remover.addEventListener('click', () => removerCondicaoFicha(id))
        topo.append(nome, rotulo, remover)
        linha.appendChild(topo)
        if (c.descricao) {
            const d = document.createElement('p')
            d.className = 'text sm condicao-descricao'
            d.textContent = c.descricao
            linha.appendChild(d)
        }
        return linha
    }))
}

function abrirCondicoes() {
    montarFormularioCondicoes()
    renderCondicoes()
    panelOpen('painel-condicoes', null, null, true)
}

// Monta (uma vez) o formulário de adicionar condição
function montarFormularioCondicoes() {
    const form = document.querySelector('.condicoes-form')
    if (!form || form.dataset.pronto) return
    form.dataset.pronto = '1'
    const escolha = document.createElement('select')
    escolha.className = 'campo'
    escolha.innerHTML = '<option value="">Escolha a condição…</option>' +
        CONDICOES.map(c => '<option value="' + c.nome + '">' + c.nome + '</option>').join('') +
        '<option value="__outra">Outra (personalizada)…</option>'
    const nomeLivre = document.createElement('input')
    nomeLivre.placeholder = 'Nome da condição'
    nomeLivre.hidden = true
    nomeLivre.maxLength = 40
    const turnos = document.createElement('input')
    turnos.type = 'number'; turnos.min = 0; turnos.max = 99
    turnos.placeholder = 'Turnos'
    const descricao = document.createElement('p')
    descricao.className = 'text sm condicao-descricao'
    const adicionar = document.createElement('button')
    adicionar.className = 'btn'
    adicionar.textContent = '+ Adicionar'
    escolha.addEventListener('change', () => {
        nomeLivre.hidden = escolha.value !== '__outra'
        const c = CONDICOES.find(x => x.nome === escolha.value)
        descricao.textContent = c ? c.descricao : ''
        if (c) turnos.value = c.turnos || ''
    })
    adicionar.addEventListener('click', () => {
        const nome = escolha.value === '__outra' ? nomeLivre.value : escolha.value
        if (adicionarCondicaoFicha(nome, turnos.value)) {
            escolha.value = ''; nomeLivre.value = ''; turnos.value = ''; nomeLivre.hidden = true; descricao.textContent = ''
        }
    })
    const linha = document.createElement('div')
    linha.className = 'condicao-form-linha'
    linha.append(escolha, nomeLivre, turnos, adicionar)
    form.append(linha, descricao)
}


/* ==========================================================================
   CUSTOS (PV, PE e Medo) E USO DE MAGIAS, RITUAIS E HABILIDADES
   O custo fica em `custo: { pv, pe, md }`. PV e PE são gastos; o Medo começa
   em 0 e sobe até o máximo.
   ========================================================================== */
const numeroCusto = v => Math.max(0, parseInt(v) || 0)

function lerCusto(prefixo) {
    const campo = id => { const el = document.getElementById(prefixo + id + 'Cust'); return el ? numeroCusto(el.value) : 0 }
    return { pv: campo('PV'), pe: campo('PE'), md: campo('Md') }
}

function preencherCusto(prefixo, custo = {}) {
    ;[['PV', 'pv'], ['PE', 'pe'], ['Md', 'md']].forEach(([id, chave]) => {
        const el = document.getElementById(prefixo + id + 'Cust')
        if (el) el.value = custo[chave] || ''
    })
}

function textoDoCusto(custo) {
    if (!custo) return ''
    return [custo.pv && custo.pv + ' PV', custo.pe && custo.pe + ' PE', custo.md && custo.md + ' Medo'].filter(Boolean).join(' · ')
}

// Aplica o custo nos status do jogador. Retorna false (sem gastar nada) se não der.
function usarCusto(nome, custo) {
    custo = custo || {}
    const s = ficha.status
    const pv = numeroCusto(custo.pv), pe = numeroCusto(custo.pe), md = numeroCusto(custo.md)

    if (pv > s.vida) { notificar('PV insuficiente para usar "' + nome + '" (custa ' + pv + ', você tem ' + s.vida + ').', 'erro'); return false }
    if (pe > s.energia) { notificar('PE insuficiente para usar "' + nome + '" (custa ' + pe + ', você tem ' + s.energia + ').', 'erro'); return false }

    s.vida -= pv
    s.energia -= pe
    const medoAntes = s.medo
    s.medo = Math.min(s.medoMax, s.medo + md)
    statusAtu()

    let msg = '"' + nome + '" usado'
    const texto = textoDoCusto({ pv, pe, md: s.medo - medoAntes })
    msg += texto ? ': ' + texto : ' (sem custo)'
    notificar(msg)
    if (md && s.medo >= s.medoMax) notificar('Seu Medo chegou ao limite!', 'erro')
    return true
}

// Botão "Usar" das cartas
function botaoUsar(obj) {
    const b = document.createElement('button')
    b.className = 'btn'
    b.textContent = 'Usar'
    const t = textoDoCusto(obj.custo)
    if (t) b.title = 'Custo: ' + t
    b.onclick = e => { e.stopPropagation(); usarCusto(obj.name, obj.custo) }
    return b
}

// Campos de custo dentro dos painéis de edição
const camposCustoHtml = (p, c = {}) => `
    <p class="text">Custo (PV / PE / Medo):</p>
    <div class="linha-custo">
        <input type="number" min="0" id="${p}PVCust" class="input" placeholder="PV" value="${c.pv || ''}">
        <input type="number" min="0" id="${p}PECust" class="input" placeholder="PE" value="${c.pe || ''}">
        <input type="number" min="0" id="${p}MdCust" class="input" placeholder="Medo" value="${c.md || ''}">
    </div>`

/* ==========================================================================
   BIBLIOTECA DE MAGIAS E RITUAIS
   Fica no painel de criar magia (aba "Biblioteca"). Para preencher, adicione
   objetos na lista abaixo.

   Exemplo de magia:
     { tipo: 'magia', nome: 'Nome', descricao: 'Texto...', dado: '2d6', custo: { pe: 2 } },

   Exemplo de ritual (elemento: medo, morte, sangue, realidade ou energia):
     { tipo: 'ritual', elemento: 'sangue', nome: 'Nome', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },

   "dado" e "custo" são opcionais (custo: pv, pe e md, só os que existirem).
   Separe os objetos com vírgula.
   ========================================================================== */
const bibliotecaMagias = [
    // Adicione aqui as magias e rituais
    /*{ tipo: 'ritual', elemento: 'sangue', nome: 'Descarnar', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'sangue', nome: 'Armadura de Sangue', descricao: 'Esteja em contato com um alvo(incluindo a sí mesmo) sangrando e receba 4 de Medo, ou gaste 3 de PV e receba 4 de Medo. Você recebe +10 + 1d8 de vida temporarios, +1d4 de dano de sangue em todo ataque fisico e uma vantagem em todo teste de intimidação. Dura 1d4 turnos', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'sangue', nome: 'Vinculo de Sangue', descricao: 'Marque o simbolo com sangue em dois alvos e receba 5 de medo. Os alvos marcados iram dividir todo dano sofrido, caso um dos alvos entre em Memento Mori, o outro fica Fraco. ', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'sangue', nome: 'Odio', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'sangue', nome: 'Amaldiçoar arma', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'morte', nome: 'Decadenza', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'morte', nome: 'Cura Temporal', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'morte', nome: 'Velocidade Mortal', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'morte', nome: 'Repetir Espiral', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'morte', nome: 'Amaldiçoar arma', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'energia', nome: 'Ruptura', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'energia', nome: 'Raio Caotico', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'energia', nome: 'Velocidade caotica', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'energia', nome: 'Sobrecarga', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'energia', nome: 'Amaldiçoar arma', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'realidade', nome: 'Paranoia', descricao: 'Tenha um alvo no campo de visão, se consentre no simbolo e gaste 4 de Medo. O alvo recebe um dos seguintes comandos: Ataque a; Vá a; Use o(a); Dê o(a); Ou uma ação simples, como se abaixar ou pular; Tanto você tanto o alvo devem rolar Vontade (sendo a sua rolagem a DT do teste do alvo) Caso falhe o alvo é obrigado a executar essa ação. O alvo faz isso consientemente. Caso o alvo resista, você recebe 1 de Medo', dado: '', custo: { pv: 1, md: 1 } }, //Pode ser conjurado como Cantiga
    { tipo: 'ritual', elemento: 'realidade', nome: 'Ordenar', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'realidade', nome: 'Ocultar Sigilos', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'realidade', nome: 'Detectar Sigilos', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
    { tipo: 'ritual', elemento: 'realidade', nome: 'Amaldiçoar arma', descricao: 'Texto...', dado: '', custo: { pv: 1, md: 1 } },
*/

]

const filtroBibliotecaMagias = { tipo: 'todos', busca: '', aberto: null, pronto: false }

// Abas do painel de magia: "magicCreateTab" (Criar) e "magicLibTab" (Biblioteca)
function setMagicPanelTab(tab) {
    const naBiblioteca = tab == 'magicLibTab'
    document.getElementById('magicCreateTab').style.display = naBiblioteca ? 'none' : 'flex'
    document.getElementById('magicLibTab').style.display = naBiblioteca ? 'flex' : 'none'
    document.querySelectorAll('#createMagicTabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab))
    if (naBiblioteca) {
        filtroBibliotecaMagias.aberto = null
        renderBibliotecaMagias()
    }
}

function renderBibliotecaMagias() {
    const raiz = document.getElementById('magicLibTab')
    const filtros = raiz.querySelector('.filtros-biblioteca')
    const lista = raiz.querySelector('.lista-biblioteca')
    const busca = raiz.querySelector('.busca-biblioteca')

    if (!filtroBibliotecaMagias.pronto) {
        filtroBibliotecaMagias.pronto = true
        busca.addEventListener('input', () => {
            filtroBibliotecaMagias.busca = busca.value.trim().toLowerCase()
            renderBibliotecaMagias()
        })
    }

    filtros.innerHTML = ''
    ;[['todos', 'Todos'], ['magia', 'Magias'], ['ritual', 'Rituais']].forEach(([valor, rotulo]) => {
        const b = document.createElement('button')
        b.className = 'btn' + (filtroBibliotecaMagias.tipo == valor ? ' selecionado' : '')
        b.textContent = rotulo
        b.onclick = () => { filtroBibliotecaMagias.tipo = valor; renderBibliotecaMagias() }
        filtros.appendChild(b)
    })

    const visiveis = bibliotecaMagias.filter(m =>
        (filtroBibliotecaMagias.tipo == 'todos' || m.tipo == filtroBibliotecaMagias.tipo) &&
        (!filtroBibliotecaMagias.busca || (m.nome + ' ' + (m.descricao || '')).toLowerCase().includes(filtroBibliotecaMagias.busca))
    )

    lista.innerHTML = ''
    if (!visiveis.length) {
        const vazio = document.createElement('p')
        vazio.className = 'text biblioteca-vazia'
        vazio.textContent = bibliotecaMagias.length ? 'Nada encontrado.' : 'A biblioteca ainda está vazia.'
        lista.appendChild(vazio)
        return
    }

    visiveis.forEach(m => {
        const aberto = filtroBibliotecaMagias.aberto == m.nome
        const card = document.createElement('div')
        card.className = 'card-biblioteca' + (aberto ? ' aberto' : '')
        aplicarCorDoElemento(card, { data: { elemento: m.elemento } })

        const nome = document.createElement('h4')
        nome.textContent = m.nome
        card.appendChild(nome)

        const info = elementosRitual[m.elemento]
        const sub = document.createElement('div')
        sub.className = 'resumo-item'
        sub.textContent = (m.tipo == 'ritual' ? 'Ritual' + (info ? ' de ' + info.nome : '') : 'Magia') + (textoDoCusto(m.custo) ? ' · ' + textoDoCusto(m.custo) : '')
        card.appendChild(sub)

        if (aberto) {
            const desc = document.createElement('p')
            desc.className = 'descricao-biblioteca'
            desc.textContent = m.descricao || ''
            card.appendChild(desc)
            if (m.dado) {
                const extra = document.createElement('div')
                extra.className = 'resumo-item'
                extra.textContent = 'Dado: ' + m.dado
                card.appendChild(extra)
            }
        }

        const add = document.createElement('button')
        add.className = 'btn'
        add.textContent = 'Adicionar à ficha'
        add.onclick = e => { e.stopPropagation(); adicionarMagiaDaBiblioteca(m) }
        card.appendChild(add)

        card.onclick = () => {
            filtroBibliotecaMagias.aberto = aberto ? null : m.nome
            renderBibliotecaMagias()
        }
        lista.appendChild(card)
    })
}

function adicionarMagiaDaBiblioteca(m) {
    if (ficha.magias.some(x => x.name === m.nome)) {
        notificar('Você já tem "' + m.nome + '".')
        return
    }
    ficha.magias.push({
        name: m.nome,
        description: m.descricao || '',
        dice: m.dado || '',
        custo: { pv: numeroCusto(m.custo && m.custo.pv), pe: numeroCusto(m.custo && m.custo.pe), md: numeroCusto(m.custo && m.custo.md) },
        data: m.tipo == 'ritual' ? { tipo: 'ritual', elemento: m.elemento } : undefined,
        isFavorite: false
    })
    renderMagias()
    notificar('"' + m.nome + '" adicionado à ficha.')
}
