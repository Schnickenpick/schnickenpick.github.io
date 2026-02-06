import { items } from './items.js';

const openBtn = document.getElementById('open-btn');
const godBtn = document.getElementById('god-mode-btn');
const ribbon = document.getElementById('case-ribbon');
const itemCard = document.getElementById('item-card');
const itemImg = document.getElementById('item-img');
const itemName = document.getElementById('item-name');
const itemRarity = document.getElementById('item-rarity');

const ITEM_WIDTH = 141; 
const WINNING_INDEX = 35; 
let godModeActive = false;

// Toggle God Mode
godBtn.addEventListener('click', () => {
    godModeActive = !godModeActive;
    godBtn.classList.toggle('active');
    godBtn.innerText = godModeActive ? "God Mode: ON" : "God Mode: OFF";
});

function getRandomItem() {
    let currentPool = items;

    // IF GOD MODE IS ON: Only allow "gold" items to be picked
    if (godModeActive) {
        currentPool = items.filter(i => i.rarity === 'gold');
    }

    const totalWeight = currentPool.reduce((sum, item) => sum + item.chance, 0);
    let random = Math.random() * totalWeight;
    
    for (const item of currentPool) {
        if (random < item.chance) return item;
        random -= item.chance;
    }
}

function openCase() {
    openBtn.disabled = true;
    itemCard.classList.add('hidden');
    ribbon.style.transition = 'none';
    ribbon.style.transform = 'translateX(0)';
    ribbon.innerHTML = '';

    const winningItem = getRandomItem();

    for (let i = 0; i < 40; i++) {
        const item = (i === WINNING_INDEX) ? winningItem : getRandomItem();
        const element = document.createElement('div');
        element.className = `ribbon-item ${item.rarity}`;
        element.innerHTML = `<img src="${item.image}">`;
        ribbon.appendChild(element);
    }

    setTimeout(() => {
        ribbon.style.transition = 'transform 5s cubic-bezier(0.15, 0, 0.05, 1)';
        const viewportWidth = document.querySelector('.case-viewport').offsetWidth;
        const stopAt = (WINNING_INDEX * ITEM_WIDTH) - (viewportWidth / 2) + (ITEM_WIDTH / 2);
        const tinyOffset = Math.floor(Math.random() * 80) - 40;
        ribbon.style.transform = `translateX(-${stopAt + tinyOffset}px)`;
    }, 50);

    setTimeout(() => {
        displayWinner(winningItem);
        openBtn.disabled = false;
    }, 5100);
}

function displayWinner(item) {
    itemCard.classList.remove('hidden');
    itemImg.src = item.image;
    itemName.innerText = item.name;
    itemRarity.innerText = item.rarity.toUpperCase();
    itemCard.className = item.rarity;
}

openBtn.addEventListener('click', openCase);