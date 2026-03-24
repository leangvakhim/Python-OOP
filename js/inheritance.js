// Data structure containing the content for each slide
const slidesData = [
    {
        title: "Welcome to OOP Inheritance!",
        text: `<p class="text-lg text-slate-600 mb-4 leading-relaxed">Object-Oriented Programming (OOP) might sound intimidating, but it's really just a way of organizing code to mimic the real world.</p>
                <p class="text-lg text-slate-600 leading-relaxed">Today, we'll learn about <b>Inheritance</b>—a superpower that lets you reuse code, save time, and keep your projects incredibly organized. Let's visualize how it works step by step!</p>`,
        visual: `
            <div class="text-center">
                <div class="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-100 mb-6 shadow-inner">
                    <svg class="w-12 h-12 text-blue-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                </div>
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">Python Inheritance</h2>
                <p class="text-slate-500 mt-3 text-lg">Click <span class="font-bold text-blue-600">Next</span> to begin the tutorial</p>
            </div>
        `
    },
    {
        title: "1. The Duplication Problem",
        text: `<p class="text-slate-600 mb-4 text-lg">Imagine we are building a game with different animals. We need a <b>Dog</b> and a <b>Cat</b>.</p>
                <p class="text-slate-600 mb-4 text-lg">Both animals need the ability to <code class="bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-100">eat()</code> and <code class="bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-100">sleep()</code>.</p>
                <p class="text-slate-600 text-lg">If we code them separately, we repeat ourselves! If we ever want to change how sleeping works, we have to find and update it in every single animal. This breaks the <b>DRY (Don't Repeat Yourself)</b> rule.</p>`,
        visual: `
            <div class="flex flex-col sm:flex-row gap-6 items-center sm:items-start w-full justify-center">
                <!-- Dog Class -->
                <div class="bg-white border-2 border-slate-200 rounded-xl p-5 w-48 shadow-lg">
                    <div class="bg-slate-100 rounded text-center py-2 font-bold text-slate-700 mb-4 border-b-2 border-slate-200 uppercase tracking-widest text-xs">Class: Dog</div>
                    <div class="space-y-3">
                        <div class="bg-red-50 border border-red-200 text-red-700 font-mono text-sm p-2 rounded flex flex-col items-center shadow-sm">
                            <span>eat()</span> <span class="text-[10px] uppercase font-bold text-red-400 mt-1">⚠️ Duplicate</span>
                        </div>
                        <div class="bg-red-50 border border-red-200 text-red-700 font-mono text-sm p-2 rounded flex flex-col items-center shadow-sm">
                            <span>sleep()</span> <span class="text-[10px] uppercase font-bold text-red-400 mt-1">⚠️ Duplicate</span>
                        </div>
                        <div class="bg-slate-50 border border-slate-200 text-slate-700 font-mono text-sm p-2 rounded shadow-sm text-center">bark()</div>
                    </div>
                </div>
                <!-- Cat Class -->
                <div class="bg-white border-2 border-slate-200 rounded-xl p-5 w-48 shadow-lg">
                    <div class="bg-slate-100 rounded text-center py-2 font-bold text-slate-700 mb-4 border-b-2 border-slate-200 uppercase tracking-widest text-xs">Class: Cat</div>
                    <div class="space-y-3">
                        <div class="bg-red-50 border border-red-200 text-red-700 font-mono text-sm p-2 rounded flex flex-col items-center shadow-sm">
                            <span>eat()</span> <span class="text-[10px] uppercase font-bold text-red-400 mt-1">⚠️ Duplicate</span>
                        </div>
                        <div class="bg-red-50 border border-red-200 text-red-700 font-mono text-sm p-2 rounded flex flex-col items-center shadow-sm">
                            <span>sleep()</span> <span class="text-[10px] uppercase font-bold text-red-400 mt-1">⚠️ Duplicate</span>
                        </div>
                        <div class="bg-slate-50 border border-slate-200 text-slate-700 font-mono text-sm p-2 rounded shadow-sm text-center">meow()</div>
                    </div>
                </div>
            </div>
        `
    },
    {
        title: "2. The Parent Blueprint",
        text: `<p class="text-slate-600 mb-4 text-lg">To fix this mess, we create a general category, or a <b>Parent Class</b> (sometimes called a Base Class or Superclass).</p>
                <p class="text-slate-600 mb-4 text-lg">Let's call it <code class="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold border border-blue-100">Animal</code>.</p>
                <p class="text-slate-600 text-lg">We extract the shared behaviors—like <code class="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">eat()</code> and <code class="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">sleep()</code>—and put them safely inside this single, easy-to-manage parent class.</p>`,
        visual: `
                <div class="flex flex-col items-center w-full justify-center transform transition-all duration-500 hover:scale-105">
                <!-- Animal Class -->
                <div class="bg-blue-50 border-2 border-blue-400 rounded-xl p-6 w-64 shadow-xl shadow-blue-100 z-10 relative overflow-hidden">
                    <div class="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
                    <div class="bg-blue-200/50 rounded text-center py-1 font-bold text-blue-800 mb-4 uppercase tracking-wider text-xs">Parent Class</div>
                    <div class="text-center font-extrabold text-2xl text-blue-900 mb-6">Animal</div>
                    <div class="space-y-3">
                        <div class="bg-white border border-blue-200 text-blue-700 font-mono text-sm p-3 rounded shadow-sm text-center font-semibold">eat()</div>
                        <div class="bg-white border border-blue-200 text-blue-700 font-mono text-sm p-3 rounded shadow-sm text-center font-semibold">sleep()</div>
                    </div>
                </div>
            </div>
        `
    },
    {
        title: "3. Inheritance in Action",
        text: `<p class="text-slate-600 mb-4 text-lg">Now comes the magic! We tell our <code class="font-bold">Dog</code> and <code class="font-bold">Cat</code> classes to <b>inherit</b> from <code class="font-bold text-blue-600">Animal</code>.</p>
                <p class="text-slate-600 mb-4 text-lg">They instantly receive all the abilities of the parent. They don't need to write <code class="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">eat()</code> or <code class="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">sleep()</code> again!</p>
                <p class="text-slate-600 text-lg">We only write the behaviors that make them unique: <code class="bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-200">bark()</code> for dogs and <code class="bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-200">meow()</code> for cats.</p>`,
        visual: `
            <div class="flex flex-col items-center w-full justify-center relative">
                <!-- Animal Class (Parent) -->
                <div class="bg-blue-50 border-2 border-blue-400 rounded-xl p-3 w-48 shadow-lg z-10">
                    <div class="text-center font-bold text-lg text-blue-900 mb-2">Animal</div>
                    <div class="flex gap-2 justify-center">
                        <span class="bg-white border border-blue-200 text-blue-700 font-mono text-xs p-1 px-2 rounded">eat()</span>
                        <span class="bg-white border border-blue-200 text-blue-700 font-mono text-xs p-1 px-2 rounded">sleep()</span>
                    </div>
                </div>

                <!-- Connecting Lines (Desktop) -->
                <div class="hidden sm:block w-full max-w-[280px]">
                    <svg class="w-full h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 200 40" preserveAspectRatio="none">
                        <path d="M100 0 L100 20 M100 20 L20 20 L20 40 M100 20 L180 20 L180 40" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M15 32 L20 40 L25 32" fill="currentColor" stroke="none"/>
                        <path d="M175 32 L180 40 L185 32" fill="currentColor" stroke="none"/>
                    </svg>
                </div>

                <!-- Connecting Line (Mobile) -->
                <div class="sm:hidden">
                    <svg class="w-6 h-8 text-slate-300 my-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0 L12 20" stroke-width="2" stroke-linecap="round"/>
                        <path d="M6 14 L12 22 L18 14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>

                <div class="flex flex-col sm:flex-row gap-4 sm:gap-12 items-center sm:items-start w-full justify-center">
                    <!-- Dog Class (Child) -->
                    <div class="bg-green-50 border-2 border-green-400 rounded-xl p-4 w-48 shadow-lg z-10 relative overflow-hidden">
                        <div class="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
                        <div class="bg-green-200/60 rounded text-center py-1 font-bold text-green-800 mb-2 uppercase tracking-wider text-[10px]">Child Class</div>
                        <div class="text-center font-bold text-lg text-green-900 mb-3">Dog</div>
                        <div class="space-y-2">
                            <div class="bg-blue-100/40 border border-blue-200 border-dashed text-blue-600/70 font-mono text-[11px] p-1.5 rounded text-center italic">inherits eat()</div>
                            <div class="bg-blue-100/40 border border-blue-200 border-dashed text-blue-600/70 font-mono text-[11px] p-1.5 rounded text-center italic">inherits sleep()</div>
                            <div class="bg-white border border-green-300 text-green-700 font-mono text-sm p-2 rounded shadow-sm text-center font-bold">bark()</div>
                        </div>
                    </div>
                    <!-- Cat Class (Child) -->
                    <div class="bg-green-50 border-2 border-green-400 rounded-xl p-4 w-48 shadow-lg z-10 relative overflow-hidden">
                        <div class="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
                        <div class="bg-green-200/60 rounded text-center py-1 font-bold text-green-800 mb-2 uppercase tracking-wider text-[10px]">Child Class</div>
                        <div class="text-center font-bold text-lg text-green-900 mb-3">Cat</div>
                        <div class="space-y-2">
                            <div class="bg-blue-100/40 border border-blue-200 border-dashed text-blue-600/70 font-mono text-[11px] p-1.5 rounded text-center italic">inherits eat()</div>
                            <div class="bg-blue-100/40 border border-blue-200 border-dashed text-blue-600/70 font-mono text-[11px] p-1.5 rounded text-center italic">inherits sleep()</div>
                            <div class="bg-white border border-green-300 text-green-700 font-mono text-sm p-2 rounded shadow-sm text-center font-bold">meow()</div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        title: "4. Show me the Python Code!",
        text: `<p class="text-slate-600 mb-4 text-lg">Writing this in Python is incredibly simple and clean.</p>
                <p class="text-slate-600 mb-4 text-lg">To make a child class inherit from a parent, you just put the parent's name in parentheses right after the child class's name:</p>
                <p class="text-center mb-4"><code class="bg-slate-100 border border-slate-200 px-3 py-2 rounded-lg inline-block font-mono text-lg text-pink-600 shadow-sm">class Dog(Animal):</code></p>
                <p class="text-slate-600 text-lg">Now, any <code class="font-bold">Dog</code> object can successfully call <code class="font-mono text-sm text-blue-600">.eat()</code> automatically!</p>`,
        visual: `
            <div class="w-full max-w-md mx-auto bg-[#1e1e2e] rounded-xl shadow-2xl overflow-hidden text-left text-sm font-mono leading-relaxed border border-[#3f3f5a]">
                <div class="bg-[#2a2a3c] px-4 py-2.5 flex items-center gap-2 border-b border-[#3f3f5a]">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div class="w-3 h-3 rounded-full bg-green-500"></div>
                    <span class="ml-2 text-slate-400 text-xs font-sans tracking-wide">animals.py</span>
                </div>
                <div class="p-6 text-slate-300 overflow-x-auto">
<span class="text-slate-500 italic"># 1. The Parent Class</span>
<span class="text-pink-400">class</span> <span class="text-yellow-300">Animal</span>:
<span class="text-pink-400">def</span> <span class="text-blue-300">eat</span>(<span class="text-purple-400">self</span>):
<span class="text-blue-300">print</span>(<span class="text-green-300">"Nom nom nom!"</span>)

<span class="text-pink-400">def</span> <span class="text-blue-300">sleep</span>(<span class="text-purple-400">self</span>):
<span class="text-blue-300">print</span>(<span class="text-green-300">"Zzzzz..."</span>)

<span class="text-slate-500 italic mt-5 block"># 2. The Child Class inherits (Animal)</span>
<span class="text-pink-400">class</span> <span class="text-yellow-300">Dog</span>(<span class="text-yellow-300 bg-yellow-900/30 px-1 rounded underline decoration-pink-500 decoration-2 underline-offset-4">Animal</span>):
<span class="text-pink-400">def</span> <span class="text-blue-300">bark</span>(<span class="text-purple-400">self</span>):
<span class="text-blue-300">print</span>(<span class="text-green-300">"Woof woof!"</span>)

<span class="text-slate-500 italic mt-5 block"># Let's test it!</span>
my_dog = Dog()
my_dog.<span class="text-blue-300">eat</span>()  <span class="text-slate-500 italic"># Inherited! Outputs: Nom nom nom!</span>
my_dog.<span class="text-blue-300">bark</span>() <span class="text-slate-500 italic"># Unique! Outputs: Woof woof!</span>
                </div>
            </div>
        `
    },
    {
        title: "5. Bonus: The super() power",
        text: `<p class="text-slate-600 mb-4 text-lg">Sometimes, a child class needs its own setup (like a Dog's <code class="font-mono text-sm">breed</code>), but it <b>also</b> needs the parent's setup (like an Animal's <code class="font-mono text-sm">name</code>).</p>
                <p class="text-slate-600 mb-4 text-lg">We use the <code class="bg-purple-100 text-purple-700 font-bold px-1.5 py-0.5 border border-purple-200 rounded">super()</code> function to achieve this seamlessly.</p>
                <p class="text-slate-600 text-lg">It literally means: <i>"Hey Python, temporarily act like the parent class and run this method for me so I don't have to write it again."</i></p>`,
        visual: `
                <div class="w-full max-w-md mx-auto bg-[#1e1e2e] rounded-xl shadow-2xl overflow-hidden text-left text-sm font-mono leading-relaxed border border-[#3f3f5a]">
                <div class="bg-[#2a2a3c] px-4 py-2.5 flex items-center gap-2 border-b border-[#3f3f5a]">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div class="w-3 h-3 rounded-full bg-green-500"></div>
                    <span class="ml-2 text-slate-400 text-xs font-sans tracking-wide">super_power.py</span>
                </div>
                <div class="p-6 text-slate-300 overflow-x-auto">
<span class="text-pink-400">class</span> <span class="text-yellow-300">Animal</span>:
<span class="text-pink-400">def</span> <span class="text-blue-300">__init__</span>(<span class="text-purple-400">self</span>, name):
<span class="text-purple-400">self</span>.name = name

<span class="text-pink-400">class</span> <span class="text-yellow-300">Dog</span>(<span class="text-yellow-300">Animal</span>):
<span class="text-pink-400">def</span> <span class="text-blue-300">__init__</span>(<span class="text-purple-400">self</span>, name, breed):
<span class="text-slate-500 italic"># 1. Call the Parent's __init__ first!</span>
<span class="text-white font-bold bg-purple-600/60 px-1 rounded">super()</span>.<span class="text-blue-300">__init__</span>(name)

<span class="text-slate-500 italic mt-2 block"># 2. Then add specific dog stuff</span>
<span class="text-purple-400">self</span>.breed = breed

<span class="text-slate-500 italic mt-5 block"># Creating the object</span>
my_dog = Dog(<span class="text-green-300">"Buddy"</span>, <span class="text-green-300">"Golden Retriever"</span>)
<span class="text-blue-300">print</span>(my_dog.name)  <span class="text-slate-500 italic"># Buddy</span>
                </div>
            </div>
        `
    }
];

// State management
let currentStep = 0;

// DOM Elements
const visualArea = document.getElementById('visual-area');
const textArea = document.getElementById('text-area');
const btnBack = document.getElementById('btn-back');
const btnNext = document.getElementById('btn-next');
const stepCounter = document.getElementById('step-counter');
const dotsContainer = document.getElementById('progress-dots');

// Function to update the UI based on the current step
function renderSlide(index) {
    // 1. Trigger fade out animations
    visualArea.classList.remove('opacity-100', 'scale-100');
    visualArea.classList.add('opacity-0', 'scale-95');

    textArea.classList.remove('opacity-100', 'translate-y-0');
    textArea.classList.add('opacity-0', 'translate-y-4');

    // 2. Wait for fade out, then change content and fade in
    setTimeout(() => {
        const slide = slidesData[index];

        // Inject Content
        visualArea.innerHTML = slide.visual;
        textArea.innerHTML = `
            <h2 class="text-3xl md:text-4xl font-extrabold text-slate-800 mb-6 leading-tight">${slide.title}</h2>
            <div class="prose prose-slate prose-lg max-w-none">${slide.text}</div>
        `;

        // Trigger fade in animations
        visualArea.classList.remove('opacity-0', 'scale-95');
        visualArea.classList.add('opacity-100', 'scale-100');

        textArea.classList.remove('opacity-0', 'translate-y-4');
        textArea.classList.add('opacity-100', 'translate-y-0');

        // Update Buttons and Navigation
        updateControls();
    }, 300); // 300ms matches the CSS transition duration mostly
}

// Function to update button states and progress indicators
function updateControls() {
    // Back Button
    btnBack.disabled = currentStep === 0;

    // Next Button logic
    if (currentStep === slidesData.length - 1) {
        // Change to Finish style
        btnNext.innerHTML = `Finish <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`;
        btnNext.classList.remove('bg-blue-600', 'hover:bg-blue-700', 'shadow-blue-200');
        btnNext.classList.add('bg-green-600', 'hover:bg-green-700', 'shadow-green-200');
    } else {
        // Normal Next style
        btnNext.innerHTML = `Next <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>`;
        btnNext.classList.remove('bg-green-600', 'hover:bg-green-700', 'shadow-green-200');
        btnNext.classList.add('bg-blue-600', 'hover:bg-blue-700', 'shadow-blue-200');
    }

    // Step text
    stepCounter.innerText = `Step ${currentStep + 1} of ${slidesData.length}`;

    // Generate progress dots
    dotsContainer.innerHTML = '';
    for (let i = 0; i < slidesData.length; i++) {
        const dot = document.createElement('div');
        dot.className = `h-2 rounded-full transition-all duration-500 ease-out cursor-pointer ${i === currentStep ? 'w-8 bg-blue-600' : 'w-2 bg-slate-200 hover:bg-slate-300'}`;

        // Allow clicking dots to jump to steps (optional UX enhancement)
        dot.onclick = () => {
            if (i !== currentStep) {
                currentStep = i;
                renderSlide(currentStep);
            }
        };

        dotsContainer.appendChild(dot);
    }
}

// Event Listeners
btnNext.addEventListener('click', () => {
    if (currentStep < slidesData.length - 1) {
        currentStep++;
        renderSlide(currentStep);
    } else {
        // If Finished, loop back to the start
        currentStep = 0;
        renderSlide(currentStep);
    }
});

btnBack.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        renderSlide(currentStep);
    }
});

// Initialize the app on load
renderSlide(currentStep);