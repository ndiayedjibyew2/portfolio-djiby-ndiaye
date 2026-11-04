// Point d'entrée : chaque fonctionnalité vit dans son propre module.
import { initTheme } from './theme.js';
import { initMenu } from './menu.js';
import { initReveal } from './reveal.js';
import { initScrollSpy } from './scrollspy.js';
import { initFilter } from './filter.js';
import { initContactForm } from './contact.js';
import { initUi } from './ui.js';

document.documentElement.classList.add('js');

const $ = (id) => document.getElementById(id);

initTheme($('theme'));
initMenu($('burger'), $('menu'));
initFilter({ buttons: $('filters'), list: $('projects'), status: $('count') });
initReveal();
initScrollSpy(document.querySelectorAll('.menu a'), document.querySelectorAll('main section[id]'));
initContactForm($('form'));
initUi($('year'), $('top'));
