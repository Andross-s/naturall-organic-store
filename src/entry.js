/**
 * Main entry point - loads scripts in correct order.
 * script.js and language.js must register listeners before main.js dispatches partialsLoaded.
 */
import './js/script.js';
import './js/language.js';
import './main.js';
