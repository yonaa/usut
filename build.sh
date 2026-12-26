#!/bin/sh
# src/* -> demo/index.html (satu berkas)
cd "$(dirname "$0")" && { cat src/head.html src/base.css src/density.css src/kit.css src/app.css src/fonts.css; printf '</style>\n</head>\n<body>\n<aside id="sb" aria-label="Menu"></aside>\n<header id="top"></header>\n<main id="view" tabindex="-1"></main>\n<dialog id="dlg"></dialog>\n<div id="toast" role="status" hidden></div>\n<script>\n'; cat src/en.js src/data.js src/mesin.js src/susun.js src/app.js; printf '\n</script>\n</body>\n</html>\n'; } > demo/index.html && wc -c demo/index.html
