
// Reveal-on-scroll using IntersectionObserver
;(function(){
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        reveals.forEach((el) => io.observe(el));
    } else {
        // Fallback: reveal all
        reveals.forEach(el => el.classList.add('revealed'));
    }
})();

// Smooth scroll fallback for anchor links (most browsers support CSS smooth-scroll)
;(function(){
    const isSmoothSupported = 'scrollBehavior' in document.documentElement.style;
    if (isSmoothSupported) return; // CSS handles it

    document.addEventListener('click', function(e){
        const a = e.target.closest('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (target) {
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.pageYOffset - 20;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
})();

    // TMB / TDEE Calculator
    (function(){
        const btn = document.getElementById('calc-btn');
        if (!btn) return;

        function calculateBMR({ gender, age, weight, height }){
            // Mifflin-St Jeor
            if (gender === 'male'){
                return 10 * weight + 6.25 * height - 5 * age + 5;
            }
            return 10 * weight + 6.25 * height - 5 * age - 161;
        }

        btn.addEventListener('click', function(){
            const gender = document.getElementById('gender').value;
            const age = Number(document.getElementById('age').value) || 0;
            const weight = Number(document.getElementById('weight').value) || 0;
            const height = Number(document.getElementById('height').value) || 0;
            const activity = Number(document.getElementById('activity').value) || 1.2;

            const bmr = Math.round(calculateBMR({ gender, age, weight, height }));
            const tdee = Math.round(bmr * activity);

            const out = document.getElementById('tmb-output');
            const out2 = document.getElementById('tdee-output');
            out.textContent = `TMB estimada: ${bmr} kcal/dia 🧠`;
            out2.textContent = `TDEE (com atividade): ${tdee} kcal/dia — use como referência para planos de treino e alimentação.`;
        });
    })();