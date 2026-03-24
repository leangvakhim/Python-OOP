// --- DATA: Step-by-Step Content ---
const steps = [
    {
        title: "What is Polymorphism?",
        desc: "The word means <strong>'many forms'</strong>.<br><br>In the real world, think of the command <strong>'Speak!'</strong>. If you say it to different animals, they all understand the command, but they respond in their own unique way. You don't need a special command like 'Bark!' for a dog and 'Meow!' for a cat. One command does it all.",
        code: "# Concept: One Command, Many Behaviours\n\n# Command: Speak!\n# Dog -> Woof!\n# Cat -> Meow!\n# Duck -> Quack!",
        visualHtml: `
            <div class="flex gap-6 items-end justify-center h-full">
                <div class="text-center transform transition hover:scale-110">
                    <div class="text-6xl mb-2">🐶</div>
                </div>
                <div class="text-center transform transition hover:scale-110">
                    <div class="text-6xl mb-2">🐱</div>
                </div>
                <div class="text-center transform transition hover:scale-110">
                    <div class="text-6xl mb-2">🦆</div>
                </div>
            </div>
            <div class="absolute top-10 text-xl font-bold text-indigo-600 bg-indigo-100 px-4 py-2 rounded-full shadow-sm animate-pulse">
                Command: "Speak!"
            </div>
        `
    },
    {
        title: "Step 1: The Blueprint (Base Class)",
        desc: "In Python, we start by creating a general category, called a <strong>Base Class</strong>. Let's call it <code>Animal</code>.<br><br>We give it a method (an action) called <code>speak()</code>. However, a generic 'animal' doesn't have a specific sound, so we leave it blank using <code>pass</code>.",
        code: "<span class='text-pink-400'>class</span> <span class='text-blue-300'>Animal</span>:\n    <span class='text-pink-400'>def</span> <span class='text-yellow-200'>speak</span>(<span class='text-orange-300'>self</span>):\n        <span class='text-slate-500'># Generic animals don't make a sound</span>\n        <span class='text-pink-400'>pass</span>",
        visualHtml: `
            <div class="flex flex-col items-center justify-center h-full text-slate-400">
                <div class="text-8xl mb-4 opacity-50">🐾</div>
                <div class="text-xl font-mono bg-white px-4 py-2 rounded shadow-sm border border-slate-200 text-slate-600">
                    Animal.speak() = ???
                </div>
                <p class="mt-4 text-center text-sm px-8">A generic blueprint. It establishes the rule: "All animals must be able to speak."</p>
            </div>
        `
    },
    {
        title: "Step 2: Specific Forms (Subclasses)",
        desc: "Now we create specific animals: a <code>Dog</code> and a <code>Cat</code>. These are <strong>Subclasses</strong> that inherit from <code>Animal</code>.<br><br>The crucial part: They <strong>override</strong> the <code>speak()</code> method with their own unique sounds. They take the generic command and make it their own.",
        code: "<span class='text-pink-400'>class</span> <span class='text-blue-300'>Dog</span>(<span class='text-blue-300'>Animal</span>):\n    <span class='text-pink-400'>def</span> <span class='text-yellow-200'>speak</span>(<span class='text-orange-300'>self</span>):\n        <span class='text-pink-400'>return</span> <span class='text-green-300'>\"Woof! Woof!\"</span>\n\n<span class='text-pink-400'>class</span> <span class='text-blue-300'>Cat</span>(<span class='text-blue-300'>Animal</span>):\n    <span class='text-pink-400'>def</span> <span class='text-yellow-200'>speak</span>(<span class='text-orange-300'>self</span>):\n        <span class='text-pink-400'>return</span> <span class='text-green-300'>\"Meow!\"</span>",
        visualHtml: `
            <div class="flex w-full justify-around items-center h-full">
                <div class="flex flex-col items-center bg-white p-6 rounded-xl shadow-md border-t-4 border-indigo-500 w-32">
                    <div class="text-6xl mb-4">🐶</div>
                    <code class="text-xs font-bold text-indigo-600 mb-2">Dog(Animal)</code>
                    <div class="text-xs bg-slate-100 px-2 py-1 rounded w-full text-center">speak() -> "Woof!"</div>
                </div>
                <div class="flex flex-col items-center bg-white p-6 rounded-xl shadow-md border-t-4 border-emerald-500 w-32">
                    <div class="text-6xl mb-4">🐱</div>
                    <code class="text-xs font-bold text-emerald-600 mb-2">Cat(Animal)</code>
                    <div class="text-xs bg-slate-100 px-2 py-1 rounded w-full text-center">speak() -> "Meow!"</div>
                </div>
            </div>
        `
    },
    {
        title: "Step 3: The Magic in Action",
        desc: "Here is the true power of polymorphism. We can write a single function that asks <strong>any</strong> animal to speak.<br><br>Notice how the function <code>make_animal_speak</code> doesn't care if it's a Dog or a Cat. It just calls <code>.speak()</code>, and Python automatically figures out which version to use!",
        code: "<span class='text-pink-400'>def</span> <span class='text-yellow-200'>make_animal_speak</span>(<span class='text-orange-300'>animal</span>):\n    <span class='text-slate-500'># We don't know what animal this is!</span>\n    <span class='text-blue-300'>print</span>(animal.<span class='text-yellow-200'>speak</span>())\n\n<span class='text-slate-500'># Create our objects</span>\nmy_dog = <span class='text-blue-300'>Dog</span>()\nmy_cat = <span class='text-blue-300'>Cat</span>()\n\n<span class='text-slate-500'># Same function, different behaviors!</span>\nmake_animal_speak(my_dog) <span class='text-slate-500'># Prints: Woof! Woof!</span>\nmake_animal_speak(my_cat) <span class='text-slate-500'># Prints: Meow!</span>",
        visualHtml: `
            <div class="flex flex-col items-center justify-center w-full h-full gap-6">
                <div class="flex gap-8 items-end">
                    <div class="relative flex flex-col items-center">
                        <div id="bubble-dog" class="speech-bubble mb-2 absolute -top-12">Woof! Woof!</div>
                        <div class="text-7xl transition-transform" id="icon-dog">🐶</div>
                    </div>
                    <div class="relative flex flex-col items-center">
                        <div id="bubble-cat" class="speech-bubble mb-2 absolute -top-12">Meow!</div>
                        <div class="text-7xl transition-transform" id="icon-cat">🐱</div>
                    </div>
                </div>
                <button onclick="runPolymorphism()" class="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all active:scale-95 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
                    </svg>
                    Run make_animal_speak()
                </button>
                <div id="output-console" class="text-sm font-mono bg-slate-800 text-green-400 px-4 py-2 rounded-lg mt-2 opacity-0 transition-opacity w-64 text-center h-10 flex items-center justify-center">
                    Waiting for execution...
                </div>
            </div>
        `
    },
    {
        title: "Summary: Why use it?",
        desc: "<strong>1. Less Code:</strong> We write one function (<code>make_animal_speak</code>) that handles hundreds of different animals instead of writing hundreds of separate functions.<br><br><strong>2. Flexibility:</strong> If we add a <code>Cow</code> class tomorrow, we don't have to change our original code. The <code>Cow</code> will just know how to <code>speak()</code>!<br><br>Polymorphism makes code neat, expandable, and easy to maintain.",
        code: "<span class='text-slate-500'># Adding a new animal is effortless!</span>\n<span class='text-pink-400'>class</span> <span class='text-blue-300'>Cow</span>(<span class='text-blue-300'>Animal</span>):\n    <span class='text-pink-400'>def</span> <span class='text-yellow-200'>speak</span>(<span class='text-orange-300'>self</span>):\n        <span class='text-pink-400'>return</span> <span class='text-green-300'>\"Moo!\"</span>\n\nnew_animal = <span class='text-blue-300'>Cow</span>()\n\n<span class='text-slate-500'># The existing function STILL works instantly</span>\n<span class='text-slate-500'># without needing any updates!</span>\nmake_animal_speak(new_animal) <span class='text-slate-500'># Prints: Moo!</span>",
        visualHtml: `
            <div class="flex flex-col items-center justify-center h-full text-center">
                <div class="flex gap-4 mb-6">
                    <div class="text-5xl bg-white p-3 rounded-full shadow">🐶</div>
                    <div class="text-5xl bg-white p-3 rounded-full shadow">🐱</div>
                    <div class="text-5xl bg-white p-3 rounded-full shadow border-4 border-green-400 border-dashed animate-bounce">🐮</div>
                    <div class="text-5xl bg-white p-3 rounded-full shadow">🦆</div>
                </div>
                <h3 class="text-xl font-bold text-slate-800 mb-2">Seamless Expansion</h3>
                <p class="text-slate-500 max-w-sm">New classes plug right into existing systems seamlessly. That's the beauty of Polymorphism.</p>

                <div class="mt-8 text-green-500 font-bold flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Concept Mastered!
                </div>
            </div>
        `
    }
];

// --- STATE & DOM ELEMENTS ---
let currentStep = 0;

const titleEl = document.getElementById('step-title');
const descEl = document.getElementById('step-desc');
const codeEl = document.getElementById('step-code');
const visualEl = document.getElementById('visual-container');
const counterEl = document.getElementById('step-counter');
const progressEl = document.getElementById('progress-bar');

const btnNext = document.getElementById('btn-next');
const btnBack = document.getElementById('btn-back');
const dotsContainer = document.getElementById('dots-container');

// --- LOGIC ---

function initDots() {
    dotsContainer.innerHTML = '';
    steps.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === 0 ? 'bg-indigo-600 scale-125' : 'bg-slate-300'}`;
        dotsContainer.appendChild(dot);
    });
}

function updateDots() {
    const dots = dotsContainer.children;
    for (let i = 0; i < dots.length; i++) {
        if (i === currentStep) {
            dots[i].className = 'w-2.5 h-2.5 rounded-full transition-all duration-300 bg-indigo-600 scale-125';
        } else {
            dots[i].className = 'w-2.5 h-2.5 rounded-full transition-all duration-300 bg-slate-300';
        }
    }
}

function removeAnimations() {
    titleEl.classList.remove('fade-in');
    descEl.classList.remove('fade-in');
    codeEl.parentElement.classList.remove('fade-in');
    visualEl.classList.remove('fade-in');

    // Trigger reflow to restart animation
    void titleEl.offsetWidth;
}

function addAnimations() {
    titleEl.classList.add('fade-in');
    descEl.classList.add('fade-in');
    codeEl.parentElement.classList.add('fade-in');
    visualEl.classList.add('fade-in');
}

function renderStep() {
    const step = steps[currentStep];

    removeAnimations();

    // Update content
    titleEl.innerHTML = step.title;
    descEl.innerHTML = step.desc;
    codeEl.innerHTML = step.code;
    visualEl.innerHTML = step.visualHtml;

    // Update UI indicators
    counterEl.innerText = currentStep + 1;
    progressEl.style.width = `${((currentStep + 1) / steps.length) * 100}%`;

    // Update button states
    btnBack.disabled = currentStep === 0;

    if (currentStep === steps.length - 1) {
        btnNext.innerHTML = "Finish";
        btnNext.classList.replace('bg-indigo-600', 'bg-emerald-500');
        btnNext.classList.replace('hover:bg-indigo-700', 'hover:bg-emerald-600');
        btnNext.classList.replace('shadow-indigo-200', 'shadow-emerald-200');
    } else {
        btnNext.innerHTML = "Next Step &rarr;";
        btnNext.classList.replace('bg-emerald-500', 'bg-indigo-600');
        btnNext.classList.replace('hover:bg-emerald-600', 'hover:bg-indigo-700');
        btnNext.classList.replace('shadow-emerald-200', 'shadow-indigo-200');
    }

    updateDots();
    addAnimations();
}

// Action for Step 3 specifically (exposed to window so inline onclick works)
window.runPolymorphism = function () {
    const bubbleDog = document.getElementById('bubble-dog');
    const bubbleCat = document.getElementById('bubble-cat');
    const iconDog = document.getElementById('icon-dog');
    const iconCat = document.getElementById('icon-cat');
    const consoleOut = document.getElementById('output-console');
    const btn = document.querySelector('button[onclick="runPolymorphism()"]');

    // Reset
    bubbleDog.classList.remove('show-bubble');
    bubbleCat.classList.remove('show-bubble');
    iconDog.style.transform = 'scale(1)';
    iconCat.style.transform = 'scale(1)';
    consoleOut.style.opacity = '1';
    btn.disabled = true;
    btn.classList.add('opacity-50', 'cursor-not-allowed');

    // Sequence
    setTimeout(() => {
        consoleOut.innerHTML = "> make_animal_speak(my_dog)";
        iconDog.style.transform = 'scale(1.1) translateY(15px)';
        bubbleDog.classList.add('show-bubble');
    }, 500);

    setTimeout(() => {
        bubbleDog.classList.remove('show-bubble');
        iconDog.style.transform = 'scale(1)';

        consoleOut.innerHTML = "> make_animal_speak(my_cat)";
        iconCat.style.transform = 'scale(1.1) translateY(-10px)';
        bubbleCat.classList.add('show-bubble');
    }, 2500);

    setTimeout(() => {
        bubbleCat.classList.remove('show-bubble');
        iconCat.style.transform = 'scale(1)';
        consoleOut.innerHTML = "<span class='text-slate-400'>Execution finished.</span>";
        btn.disabled = false;
        btn.classList.remove('opacity-50', 'cursor-not-allowed');
    }, 4500);
};

// Event Listeners
btnNext.addEventListener('click', () => {
    if (currentStep < steps.length - 1) {
        currentStep++;
        renderStep();
    } else {
        // Restart logic
        currentStep = 0;
        renderStep();
    }
});

btnBack.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        renderStep();
    }
});

// Initialize
initDots();
renderStep();