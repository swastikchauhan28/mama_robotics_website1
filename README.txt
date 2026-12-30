Mama Robotics website, final edition

Deploy: copy index.html, site.js, fonts/ and assets/ to the web root. No server code, no build step, no outside requests.

1. Phone: the form, call buttons and footer use +91 93224 18319 (second line +91 98345 12803). Change them in index.html (data-tel, data-tel-text and the tel: links).
2. Form: on a phone it opens the messages app with the sentence filled in. On a computer it copies the sentence and shows the number. To send it to your own form or CRM, replace the submit handler in source/src/main.js ("one sentence, one button").
3. Photos: assets/training.jpg and assets/repair.jpg were captured from the current website at screen size. Replace them with the originals, same names.
4. Film: add assets/film.mp4 and the "Watch the film" button appears by itself.
5. Copy lives in index.html. Each line on screen has data-s (scene) and data-w (when it appears and leaves, 0 to 1).
6. Scenes, camera moves and timing: table S in main.js. Studio lights and floor: studio.js. Machines: model.js. Field: world.js. Polyhouse and yard for the tools scene: places.js. Sky, lens, colour grade and the 1,25,000 lights: film.js. The state outlines the lights follow (Gujarat and Maharashtra, from Natural Earth, public domain): states.js.

To change the 3D: npm i three@0.160.1 esbuild, then
   npx esbuild source/src/main.js --bundle --minify --target=es2020 --outfile=site.js

Fonts: Inter, Anek Latin and Anek Devanagari, all SIL Open Font License.
Quality drops by itself on slower devices. Reduced motion is respected. Without WebGL the page shows a still.
