# Wonderloft

The browser loads the supplied room and character GLBs with Three.js. The static host serves the built page from `dist`. All runtime resources, including Three.js and the Traditional Chinese font subset, are local. There is no server-side rendering or telemetry.

## Start here

Open 成長 → 守則本 and select 數學, 九九乘法 or 國語文. Choose a method and verify it with the pupil. The multiplication table includes a separate 81-cell drill that remembers progress without spending points or clearing a lesson. The language cards use Traditional Chinese, with beginning sounds, radicals, measure words, antonyms, punctuation and cause-and-effect reading.

This repository includes the complete downloadable 3D assets required for the room. No learner records, photos, user credentials or server secrets are included. Saved progress belongs to the current site origin and browser.

## Development

Use Node 22 or newer and run `npm ci`, `npm test` and `npm run build`. Serve `dist` with an HTTP static server. The HTML, styles, SVG and losslessly packed room parts live in `dist`. Edit the JavaScript modules in `src` and rebuild the bundle.

Each original asset is fully represented in the checked-in chunks. When re-packing this same source file, use `node tools/pack.mjs /path/to/room.glb`. The packer preserves exact floating point data, face winding, index order and encoded images. The loader reconstructs 99,205,888 bytes and checks the original digest on secure origins. The train separates 6,003 triangles from the single indexed mesh during loading. Together the room and moving cars still have 2,054,742 source triangles. Extra trim, rails, lights and a new rug surface are separate from that count. Repack the matching character with `node tools/pack.mjs /path/to/character.glb boy`. Its original 52,858,632 bytes include 684,232 triangles. The combined source triangle count is 2,738,974.

## Room material review

Run `npm run review` to capture the room without the child at 23 fixed camera positions. This command uses the real assets, procedural surfaces, lighting, weather, and software rasterizer. It writes PNGs, a labeled contact sheet and a numeric report to the ignored `review/` directory. Inspect seams, intersections and fabric scale in the close-ups. Also inspect the WebGL path for normal maps, specular highlights, shadows and shader errors.

```sh
npm run review -- review/round1 all Day-Clear,Night-Clear
npm run review -- review/round2 window,bed,desk,table,railway Sunset-Clear,Day-Rain,Night-Snow
npm run review -- review/joinery stairs,landing,gallery,beams,plaster,slide Day-Clear,Sunset-Cloudy,Night-Rain
WIDTH=1000 npm run review -- review/switches desk Night-Clear-on,Night-Clear-off
```

The command returns a nonzero exit code for broken original geometry, missing finish maps, black frames, empty views, excessive clipping or flat output. These checks flag rendering failures. Individual material errors still need a visual comparison with the same camera and light settings. The review files stay outside the deployed bundle.

The floor uses an in-memory 2048 × 2048 oak field. Surface masks and generated fabric details use room coordinates. Fitted cushions, toys, joinery, the climbing panel and desk pieces retain the original faces underneath. The static additions share the room's ambient occlusion and window projection. Small parts of the original pillow and toy cores are inset under the new covers. The source GLBs and baked maps remain unchanged.

The staircase, loft frame and wall finishes are separate Three.js meshes. Their construction dimensions are in thousandths of a scene unit. The wall art is drawn into seeded textures during loading, while the frames, model plane and corner moulding are solid geometry. The slide uses a common height function for the seat animation and the centreline of the moulded shell. Changes to a tread or the slide should also pass the contact checks in the scene test.

## GitHub Pages

Pages serves the root of the `gh-pages` branch. The source and built bundle are versioned together on `main`. Paths in the bundle use the project directory, including the 32 original asset parts. The empty `.nojekyll` file keeps static names intact.

After making a change, run `npm test` and `npm run build`, commit the updated source and build output, and push `main`. Run `npm run pages` to publish the committed `dist` tree. The script checks for uncommitted changes and keeps Pages history without force-pushing. It requires a configured Git remote named `origin` and write access to that repository.

## Runtime

- The preferred renderer is Three.js WebGL 2. A CPU fallback shares the camera, full-resolution meshes, base color and light configuration. Its software shading approximates the PBR materials. It caches geometry between lighting changes and draws the train separately. Slow devices may pause when changing the camera.
- The runtime builds per-vertex occlusion once. A separate depth map controls the directional light. The window, outdoor scenery, weather and room all use the same projected view. The room redraws on changes and during animation. Shader health, room face count, map dimensions and canvas size are checked every 15 seconds while visible.
- Room units follow the uploaded GLB. Y is up, the wood floor is near -0.3355 and the rug top is at -0.3277. The cutaway faces positive X and Z. The camera is constrained to the open sides.
- At the default second-grade height, the 1.20 m scan is rooted at (-0.12, -0.3275, -0.08) on the rug with uniform scale 0.267. The supplied mesh contains no authored animations. `actor.js` and `arms.js` build 40 bones in the native bind coordinates, assign two weights per vertex and calculate joint rotations in real time. Vertex shader skinning and the fallback share the skeleton. A position morph changes the cheeks and lips. Both renderers use the bind-space eyelid profile. The collar repair follows the original folded neckband across UV seams on the full-size color map.
- The room opens in free play. Buddy switches to a close orthographic view. Touch devices and small viewports render the room and child together. In larger non-touch close-ups, WebGL caches room color and depth and composes the animated character over them. Room uses the wide cutaway camera. Both views use the same lights and character. The fallback recomputes affected pixels while a gesture is playing and pauses idle breathing. Reduced-motion mode holds a single pose for each action. Stand clears the pose.
- The app processes the teaching rules locally. No portrait photo is shipped.

## Rendering recovery

The room’s original 4096 × 4096 color atlas is decoded in 128-row strips. A failed decode retries from the verified local GLB. WebGL uploads those RGBA bytes directly with the original sRGB sampling, orientation and mipmaps. The software path reads the same bytes.

Normal and metallic/roughness maps use the same strip conversion for both models, without color space conversion. Metallic and roughness share a single packed texture per scan. The material extensions in `src/surface.js` reject invalid samples from a failed upload, using neutral tangent-space normals and a matte finish. A partly broken atlas can distort lighting without triggering whole-frame recovery.

A 64 × 64 in-memory sample checks for a predominantly black frame on view, size and lighting changes and during visible health checks. Transparent sky pixels are ignored. A failed close-up composite retries direct WebGL. If direct drawing fails or the graphics context stays lost, a new canvas draws the existing scene in software without resetting the lesson. The optional query `?renderer=software` starts in that mode. No samples are saved or transmitted.

## Free play

The activity button shows the current phase and allows pause, resume, or a next activity. Close-ups frames the next seated, ball, slide or bed activity, then restores a wide view on walks. Buddy suspends the room clock and hides the loose props until the user returns. Reduced-motion mode starts free play paused.

- `routine.js` uses a measured floor graph, shortest paths, a shuffled activity list and interruption points. The child finishes a descent or sits up before changing course. This is a local animation controller, with no speech recognition, model calls or external connections.
- `mobility.js` solves two-link leg poses for walking and climbing. It also drives seating, lying down, looking at pages and catching a ball. `arms.js` coordinates palm, wrist, knuckle, thumb and finger poses with the current activity.
- `toys.js` creates a folding picture book and colored ball. Their transforms follow the actor or fixed points in the room, depending on the action.
- `clearance.js` splits 1,026 seam vertices in memory and scales the upper bunk along its length to 70% to expose the slide entry. The original number of faces and the packed files are unchanged. The stair and chute paths are specific to this room.

## Teaching at the blackboard

Select the window-side easel or 黑板 to pause the playroom and teach the boy. Select Room to resume free play. The Three.js easel is in `src/little-board.js`. In the close view, the boy stays in the 3D scene and an HTML, SVG and canvas surface adapts to the screen.

- `src/lesson-model.js` and `src/topics.js` work with the subject modules to implement 24 topics. Each has an initial task, two related tasks, and a separate recall task. The pupil repeats an explicit method, acts on confirmation, and compares the result with independent quantities. A compatible rule carries over to the next card.
- `src/audio.js` loads short bird, cricket and raindrop clips from `dist/audio/` on demand. Ambient playback is opt-in, with silent intervals between clips. Reading and dictation lower the volume. Snow is silent.
- `src/teach-input.js` converts supported Traditional Chinese instructions into the same limited set of actions as the board buttons. Read-aloud uses the device’s local Taiwan Mandarin voice when available. Tap the speaker again to stop playback. Optional dictation requires a supported browser and explicit user action. The browser may send speech to its recognition service. The application stores neither recordings nor transcripts. Recognition time is limited to 900 seconds per Taipei calendar day.
- `src/chalk.js` supplies freehand chalk, erasing, undo, a blank canvas and a separate counting area. In the latter, each completed stroke counts as one candy or coin. Only the confirmed count enters the teaching model. No general image recognition or remote tutoring is used.

- `src/subjects.js` registers subject-specific engines, diagrams, input and skill descriptions. `src/times.js` provides nine multiplication topics and the 9 × 9 practice table. `src/chinese.js` provides six language topics. The board and journal share a version-compatible storage format.
- To rebuild the Traditional Chinese font after changing prompts, use FontTools with Noto Sans CJK Bold TTC, face index 3. Include all characters from the source modules and `dist/index.html` in the subset. The resulting `dist/board-tc.woff` is tracked.

## Growth

- `src/growth.js` stores the active card, per-topic progress, pupil, wardrobe, points and recent daily counts in the current browser under `wonderloft.study.1`. If storage is unavailable, play continues in memory. Do not rely on this for synchronized accounts, multi-tab spending or a tamper-resistant points ledger.
- The suggested topic uses the grade, term and prerequisite chain. Manual selection stays open. Taipei time is used for the August 31 promotion and February 11 term boundary. A promotion sets aside the previous shoes and restores the basic pair. Subject progress and owned items remain available. The six simulated heights range from 114 to 144 cm.
- A topic gives 3, 2 and 2 points for the three distinct cards. A new problem is available once the three are complete and seven full days have passed since the first success. The one-time recall bonus is 4 points without opening the hint. Replaying a card adds nothing. No money is involved. Parents can disable earning and redemption.
- `src/journal.js` provides the notebook, wardrobe, pupil draw and parent summary. `src/outfit.js` uses the same supplied character mesh for all four personalities, with reversible dyes and a three-dimensional backpack that follows the chest. Try-on is temporary until confirmed.

## Regression checks

`npm test` reconstructs both assets, tests the light and weather combinations and the moving train, checks all skin weights, and compares sampled software vertices against Three.js skinning across seven poses. It also checks ground contact, jump apex, gesture completion, reduced motion, 1,440 frames of free play, queued tasks, and pause behavior. Further suites check the 72 lesson cards, 24 recall cards, 81 multiplication practice cells, 45 coin exchanges, resume behavior, term transitions, points, wardrobe, speech lifecycle with a mock recognizer, material recovery and the easel. The on-screen guide reports the active renderer and original face counts. The browser checks source counts, texture sizes and transform health on load and every 15 seconds while visible.
