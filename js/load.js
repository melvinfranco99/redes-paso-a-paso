/* Ficheros de contenido (cada uno registra módulos y shorts) */
const DATA_FILES = ['modules.js', 'fund.js', 'ip.js', 'tcpip.js', 'lan.js', 'cables.js', 'wifi.js', 'pan.js', 'wan.js', 'sec.js', 'lab.js', 'fw.js', 'ej.js', 'pro.js'];
DATA_FILES.forEach(f => document.write('<script src="js/data/' + f + '"><\/script>'));
