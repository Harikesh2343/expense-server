
console.log('DIAG_START');
try { require('cookie-parser'); console.log('COOKIE_PARSER_OK'); } catch (e) { console.log('COOKIE_PARSER_FAIL: ' + e.message); }
console.log('DIAG_END');
