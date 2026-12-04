const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() { navigation.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false'); }
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open); });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); } });
const topics = {
food: {title: 'Food & everyday life', description: 'A place to explore your questions about food, without turning every meal into a set of rules.', questions: ['What do common nutrition terms mean?', 'How can we think about food in the context of culture, budget, and daily life?', 'What questions could you take to a qualified nutrition professional?']},
movement: {title: 'Movement & routines', description: 'A closer look at the many ways movement can fit into everyday life, from familiar activities to something new.', questions: ['What kinds of movement do you enjoy?', 'What makes a routine practical for your schedule?', 'Where can you find guidance suited to your own circumstances?']},
perspective: {title: 'Mindset & perspective', description: 'Space to think about your own definition of wellbeing, and the messages we encounter about bodies and weight.', questions: ['What does wellbeing mean to you beyond a number?', 'How can you evaluate the information you see online?', 'Which expectations are your own, and which come from comparison?']}
};
const dialog = document.querySelector('#topic-dialog');
document.querySelectorAll('[data-topic]').forEach(button => { button.addEventListener('click', () => { const topic = topics[button.dataset.topic]; document.querySelector('#dialog-title').textContent = topic.title; document.querySelector('#dialog-description').textContent = topic.description; document.querySelector('#dialog-questions').replaceChildren(...topic.questions.map(question => { const item = document.createElement('li'); item.textContent = question; return item; })); dialog.showModal(); }); });
document.querySelectorAll('.dialog-close, .dialog-done').forEach(button => button.addEventListener('click', () => dialog.close()));
document.querySelector('#year').textContent = new Date().getFullYear();
