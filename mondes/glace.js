// Monde GLACÉ (id « glace ») : prolonge la route « Lac gelé » / « Canal gelé ». Direction artistique des deux habillages.
(window.WORLD_ART = window.WORLD_ART || {}).glace = {
  palette: {fond: '#10233f', accent: '#8fd8ec', danger: '#6a4fd0'},
  noel: {
    name: 'Le Miroir gelé', tagline: 'Sous la glace, les reflets ne suivent plus tout à fait.', base: 'Ponton des lutins',
    intro: {title: 'Au-delà du lac', text: 'Le lac ne finit plus : la glace court jusqu’à l’horizon et les sapins ensorcelés y ont laissé leurs ombres. Suis les lanternes tant qu’elles brillent.'},
    map: `<defs>
<linearGradient id="glace-n-sky" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1d3f66"/><stop offset=".55" stop-color="#14274c"/><stop offset="1" stop-color="#0b0f2c"/></linearGradient>
<linearGradient id="glace-n-ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8cc6d8"/><stop offset=".5" stop-color="#6aa0bf"/><stop offset="1" stop-color="#435f92"/></linearGradient>
<linearGradient id="glace-n-dusk" x1="0" y1="0" x2="1" y2="0"><stop offset=".32" stop-color="#150f38" stop-opacity="0"/><stop offset="1" stop-color="#150f38" stop-opacity=".66"/></linearGradient>
<linearGradient id="glace-n-shore" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f6a8a"/><stop offset=".5" stop-color="#2c4b6e"/><stop offset="1" stop-color="#1e2148"/></linearGradient>
<linearGradient id="glace-n-hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3f3a"/><stop offset="1" stop-color="#251a26"/></linearGradient>
<radialGradient id="glace-n-warm"><stop offset="0" stop-color="#ffd58a" stop-opacity=".8"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient>
<radialGradient id="glace-n-cold"><stop offset="0" stop-color="#bff4ff" stop-opacity=".75"/><stop offset="1" stop-color="#6fd2f0" stop-opacity="0"/></radialGradient>
<radialGradient id="glace-n-void"><stop offset="0" stop-color="#03020a"/><stop offset=".7" stop-color="#0d0824"/><stop offset="1" stop-color="#241a52"/></radialGradient>
<radialGradient id="glace-n-stain"><stop offset="0" stop-color="#120a30" stop-opacity=".85"/><stop offset=".6" stop-color="#1a1244" stop-opacity=".45"/><stop offset="1" stop-color="#1a1244" stop-opacity="0"/></radialGradient>
<radialGradient id="glace-n-vig" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="#050818" stop-opacity="0"/><stop offset="1" stop-color="#050818" stop-opacity=".7"/></radialGradient>
</defs>
<rect width="400" height="340" fill="url(#glace-n-sky)"/>
<path d="M270 18h0M175 20h0M37 6h0M28 11h0M247 7h0M229 10h0M64 6h0M160 20h0M183 13h0" stroke="#e8f4ff" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
<path d="M0 12C60 2 120 18 190 8S300 14 400 4" fill="none" stroke="#7fe0c8" stroke-width="5" opacity=".13"/>
<circle cx="46" cy="14" r="5.5" fill="#eef6e6"/>
<path d="M0 36L22 20 40 30 66 10 92 30 112 18 140 32 168 14 196 30 226 12 252 30 276 16 304 32 330 10 356 28 378 16 400 28V36z" fill="#1b3359"/>
<path d="M66 10l8 9-6-2-4 4-5-3zM168 14l7 7-6-1-4 4-3-5zM226 12l7 8-7-2-4 3-2-4zM330 10l7 8-6-1-4 4-4-4z" fill="#a9c3df" opacity=".75"/>
<rect y="34" width="400" height="306" fill="url(#glace-n-ice)"/>
<path d="M20 27l2.5 4h-1l2 3h-7l2 -3h-1zM34 25.6l3 4.8h-1.2l2.4 3.6h-8.4l2.4 -3.6h-1.2zM50 27l2.5 4h-1l2 3h-7l2 -3h-1zM64 24.9l3.3 5.2h-1.3l2.6 3.9h-9.1l2.6 -3.9h-1.3zM82 27l2.5 4h-1l2 3h-7l2 -3h-1zM98 25.6l3 4.8h-1.2l2.4 3.6h-8.4l2.4 -3.6h-1.2zM116 27l2.5 4h-1l2 3h-7l2 -3h-1zM134 26.3l2.8 4.4h-1.1l2.2 3.3h-7.7l2.2 -3.3h-1.1zM262 27l2.5 4h-1l2 3h-7l2 -3h-1zM280 25.6l3 4.8h-1.2l2.4 3.6h-8.4l2.4 -3.6h-1.2zM298 27l2.5 4h-1l2 3h-7l2 -3h-1z" fill="#12284a"/>
<path d="M318 35v-8M318 31.5l2.5 -3M318 30l-2.5 -2.5M318 28.5l1.5 -2.5M334 35v-9.6M334 30.8l3 -3.6M334 29l-3 -3M334 27.2l1.8 -3M350 35v-8M350 31.5l2.5 -3M350 30l-2.5 -2.5M350 28.5l1.5 -2.5M366 35v-9.6M366 30.8l3 -3.6M366 29l-3 -3M366 27.2l1.8 -3M384 35v-8M384 31.5l2.5 -3M384 30l-2.5 -2.5M384 28.5l1.5 -2.5" stroke="#0b0d2a" stroke-width="1" fill="none"/>
<g fill="#eafcff" opacity=".16"><path d="M96 60l70-12 6 5-68 14zM214 150l80-18 5 6-78 20zM30 276l96-30 6 6-94 32zM240 250l60-14 4 6-58 16z"/></g>
<g fill="#21416e" opacity=".3"><ellipse cx="200" cy="180" rx="60" ry="26"/><ellipse cx="130" cy="110" rx="40" ry="14"/><ellipse cx="270" cy="270" rx="46" ry="14"/></g>
<path d="M300 196C262 204 232 190 196 204S150 236 118 228M306 172C280 150 262 128 232 104" fill="none" stroke="#120a30" stroke-width="2.6" stroke-linecap="round" opacity=".24"/>
<path d="M150 118l8 -0.7l13 -2.3l7 -2.6l7.5 -7.2l8.3 -6M236 130l-16 1.8l-12.1 5.1l-5.5 4.3l-4.9 4.4l-10 4.4M118 262l13.7 -3.4l10.4 -2.2l7.8 -1.9l5.3 -3.3M226 232l7.4 1.3l8.2 4.6l7.2 1.1l8.6 4.5M160 200l2.8 5.2l-0.1 5.5l-2.2 6.3l-2.9 4.9" fill="none" stroke="#16335c" stroke-width="1.6" opacity=".5"/><path d="M150 118l8 -0.7l13 -2.3l7 -2.6l7.5 -7.2l8.3 -6M236 130l-16 1.8l-12.1 5.1l-5.5 4.3l-4.9 4.4l-10 4.4M118 262l13.7 -3.4l10.4 -2.2l7.8 -1.9l5.3 -3.3M226 232l7.4 1.3l8.2 4.6l7.2 1.1l8.6 4.5M160 200l2.8 5.2l-0.1 5.5l-2.2 6.3l-2.9 4.9" fill="none" stroke="#effcff" stroke-width=".7" opacity=".75" transform="translate(-.8 -.8)"/>
<ellipse cx="152" cy="152" rx="11" ry="5.5" fill="#dff6fa"/><ellipse cx="152" cy="153.2" rx="9.9" ry="4.1" fill="#10294a"/><ellipse cx="250" cy="168" rx="13" ry="6" fill="#c9e2f2"/><ellipse cx="250" cy="169.3" rx="11.7" ry="4.4" fill="#0c1f40"/><ellipse cx="262" cy="238" rx="16" ry="7.5" fill="#a9bfe6"/><ellipse cx="262" cy="239.7" rx="14.4" ry="5.6" fill="#0a1434"/><ellipse cx="136" cy="252" rx="9" ry="4.5" fill="#dff6fa"/><ellipse cx="136" cy="253" rx="8.1" ry="3.3" fill="#10294a"/>
<path d="M0 34H16C24 58 10 82 20 102 42 106 64 120 64 138 64 152 40 156 26 162 12 170 12 196 16 214 20 238 8 252 0 262z" fill="#547f9f"/>
<path d="M16 34C24 58 10 82 20 102 42 106 64 120 64 138 64 152 40 156 26 162 12 170 12 196 16 214 20 238 8 252 0 262" fill="none" stroke="#d6eef4" stroke-width="2.5" opacity=".85"/>
<path d="M14 54.8l4 6.4h-1.6l3.2 4.8h-11.2l3.2 -4.8h-1.6zM8 78l5 8h-2l4 6h-14l4 -6h-2zM30 99.4l4.5 7.2h-1.8l3.6 5.4h-12.6l3.6 -5.4h-1.8zM50 116.2l3.5 5.6h-1.4l2.8 4.2h-9.8l2.8 -4.2h-1.4zM6 137.4l4.5 7.2h-1.8l3.6 5.4h-12.6l3.6 -5.4h-1.8zM4 222l5 8h-2l4 6h-14l4 -6h-2zM10 240.8l4 6.4h-1.6l3.2 4.8h-11.2l3.2 -4.8h-1.6z" fill="#173a4f"/><path d="M14 54.8l2.6 4.3l-2.6 -1.3l-2.6 1.3zM8 78l3.2 5.4l-3.2 -1.6l-3.2 1.6zM30 99.4l2.9 4.9l-2.9 -1.4l-2.9 1.4zM50 116.2l2.2 3.8l-2.2 -1.1l-2.2 1.1zM6 137.4l2.9 4.9l-2.9 -1.4l-2.9 1.4zM4 222l3.2 5.4l-3.2 -1.6l-3.2 1.6zM10 240.8l2.6 4.3l-2.6 -1.3l-2.6 1.3z" fill="#e6f6fa"/>
<g><path d="M26 134h18v10H26z" fill="#6b4337"/><path d="M23 135l12-9 12 9z" fill="#eaf7fb"/><path d="M33 137h5v5h-5z" fill="#ffd27a"/>
<path d="M40 148h14v8H40z" fill="#5c3a33"/><path d="M38 149l9-7 9 7z" fill="#dcedf3"/><path d="M45 150h4v4h-4z" fill="#ffc766"/>
<path d="M142 184h13v9h-13z" fill="#8a4a42"/><path d="M140 185l8.5-7 8.5 7z" fill="#eaf7fb"/><path d="M147 187h3.500v4H147z" fill="#ffd27a"/></g>
<circle cx="80" cy="186" r="84" fill="url(#glace-n-warm)" opacity=".42"/>
<ellipse cx="80" cy="192" rx="50" ry="29" fill="#e4f8fa" opacity=".3"/><ellipse cx="80" cy="192" rx="50" ry="29" fill="none" stroke="#f4feff" stroke-width="1" opacity=".55"/>
<path d="M46 190c8-12 26-14 32-4s22 8 28-2M54 202c10 6 20 2 26-6M100 178c6 4 12 12 6 20" fill="none" stroke="#fff" stroke-width=".8" opacity=".6"/>
<path d="M24.1 176.9 Q28.4 173.9 32.7 160.8 Q42.9 160 53 149.2 Q66.5 152.1 80 145 Q93.5 152.1 107 149.2 Q117.2 160 127.3 160.8 Q131.6 173.9 135.9 176.9 " fill="none" stroke="#ffe2a3" stroke-width=".8" opacity=".7"/><path d="M24.1 185.9v-9M32.7 169.8v-9M53 158.2v-9M80 154v-9M107 158.2v-9M127.3 169.8v-9M135.9 185.9v-9" stroke="#2a3c52" stroke-width="1.3"/><circle cx="24.1" cy="175.9" r="9" fill="url(#glace-n-warm)"/><circle cx="24.1" cy="175.9" r="1.9" fill="#ffe9b0"/><circle cx="32.7" cy="159.8" r="9" fill="url(#glace-n-warm)"/><circle cx="32.7" cy="159.8" r="1.9" fill="#ffe9b0"/><circle cx="53" cy="148.2" r="9" fill="url(#glace-n-warm)"/><circle cx="53" cy="148.2" r="1.9" fill="#ffe9b0"/><circle cx="80" cy="144" r="9" fill="url(#glace-n-warm)"/><circle cx="80" cy="144" r="1.9" fill="#ffe9b0"/><circle cx="107" cy="148.2" r="9" fill="url(#glace-n-warm)"/><circle cx="107" cy="148.2" r="1.9" fill="#ffe9b0"/><circle cx="127.3" cy="159.8" r="9" fill="url(#glace-n-warm)"/><circle cx="127.3" cy="159.8" r="1.9" fill="#ffe9b0"/><circle cx="135.9" cy="175.9" r="9" fill="url(#glace-n-warm)"/><circle cx="135.9" cy="175.9" r="1.9" fill="#ffe9b0"/>
<g><circle cx="54" cy="163" r="3.2" fill="#f1fbfd"/><circle cx="54" cy="158.5" r="2.2" fill="#f1fbfd"/><path d="M53 158h2" stroke="#e8823a" stroke-width="1"/></g>
<path d="M118 76l10-22 9 10 7-6 6 20z" fill="#c8e9f3"/><path d="M128 54l9 10-4 13-15-1z" fill="#7fb1cf"/><path d="M276 70l8-18 8 6 9 14z" fill="#b5d3ec"/><path d="M284 52l8 6-2 13-14-1z" fill="#6f95c4"/>
<ellipse cx="204" cy="60" rx="74" ry="34" fill="url(#glace-n-cold)" opacity=".5"/>
<g transform="rotate(-7 200 58)">
<path d="M146 44Q150 68 178 71H230Q252 67 258 42L247 47Q200 58 158 47z" fill="url(#glace-n-hull)"/>
<path d="M158 47Q200 58 247 47Q200 39 158 47z" fill="#7b5a48"/>
<path d="M151 54Q200 68 254 52M156 62Q200 74 248 60" fill="none" stroke="#17101c" stroke-width=".8" opacity=".7"/>
<path d="M202 50L206 6M188 20l34-4" stroke="#2a1d24" stroke-width="2.2" stroke-linecap="round"/>
<path d="M190 20l31-3-3 18-6-5-6 8-7-7-6 6z" fill="#c9d8e6" opacity=".85"/><path d="M196 19l-1 12M208 18l-1 13" stroke="#8fa3bb" stroke-width=".6"/>
<path d="M206 8l12 4-11 3z" fill="#9a2e3c"/>
<circle cx="253" cy="38" r="11" fill="url(#glace-n-cold)"/><circle cx="253" cy="38" r="2.2" fill="#e9fdff"/><circle cx="152" cy="40" r="9" fill="url(#glace-n-cold)"/><circle cx="152" cy="40" r="1.8" fill="#e9fdff"/>
</g>
<path d="M140 74l8-12 5 9 8-6 3 10zM238 72l6-9 7 5 6-10 7 15z" fill="#e2f6fb"/><path d="M148 62l5 9-3 4-10-1zM257 58l7 15-10 0z" fill="#86b6d2"/>
<ellipse cx="320" cy="190" rx="92" ry="58" fill="url(#glace-n-stain)"/>
<path d="M367.8 197.6l6.9 4.5l5.1 3.6l4.6 2l9.1 5.1M347.1 213.4l4.4 3.8l8.7 4.4l9.4 2.1l5.6 3.6M313.7 217.8l-4.4 5.2l-6 3l-7.1 2.2l-3.7 2.8M283.3 208.7l-9.5 2.5l-10.5 2.7l-4.7 1.7l-6.5 4.8M270.1 190.4l-6.5 -0.4l-10.5 -0.8l-10.9 2.6l-9.8 3.5M280.2 171.5l-3.5 -4.9l0.7 -6.2l4.9 -4.2l2.5 -3.1M308.9 160.7l-7.2 -5.2l-4.8 -4.3l-4.6 -3.9l-7.6 -3.3M342.8 163.2l3.4 -6.2l2.6 -3.3l3 -3.5l4.5 -5.9M366.1 177.8l7.1 -3.1l6.9 -0.4l8.8 0.9l8 0.2" fill="none" stroke="#0d0828" stroke-width="1.5" opacity=".8"/>
<ellipse cx="320" cy="188" rx="52" ry="30" fill="#8292cc"/><ellipse cx="320" cy="186.5" rx="52" ry="30" fill="none" stroke="#c6d2f6" stroke-width="1.2" opacity=".7"/>
<ellipse cx="320" cy="193" rx="48" ry="25" fill="url(#glace-n-void)"/>
<path d="M300 186c-6-16 8-22 2-40M338 184c8-14-4-22 6-38M322 180c-2-10 6-14 2-24" fill="none" stroke="#0a0622" stroke-width="3.5" stroke-linecap="round" opacity=".42"/>
<path d="M270 184l-7 -3.6l5.6 -24z" fill="#d5e0fa"/><path d="M270 184l4.9 -4.8l-6.3 -22.8z" fill="#6c7cba"/><path d="M296 162l-6 -3l4.8 -20z" fill="#d5e0fa"/><path d="M296 162l4.2 -4l-5.4 -19z" fill="#6c7cba"/><path d="M348 162l-6 -3.3l4.8 -22z" fill="#d5e0fa"/><path d="M348 162l4.2 -4.4l-5.4 -20.9z" fill="#6c7cba"/><path d="M374 186l-7 -3.9l5.6 -26z" fill="#d5e0fa"/><path d="M374 186l4.9 -5.2l-6.3 -24.7z" fill="#6c7cba"/>
<path d="M378 34C372 70 386 100 376 136 370 160 384 176 380 204 376 232 388 250 400 262V34z" fill="#232552"/>
<path d="M378 34C372 70 386 100 376 136 370 160 384 176 380 204 376 232 388 250 400 262" fill="none" stroke="#7a84b8" stroke-width="2" opacity=".7"/>
<path d="M390 84v-16M390 77l5 -6M390 74l-5 -5M390 71l3 -5M386 128v-19.2M386 119.6l6 -7.2M386 116l-6 -6M386 112.4l3.6 -6M394 160v-14.4M394 153.7l4.5 -5.4M394 151l-4.5 -4.5M394 148.3l2.7 -4.5M388 226v-19.2M388 217.6l6 -7.2M388 214l-6 -6M388 210.4l3.6 -6M396 250v-16M396 243l5 -6M396 240l-5 -5M396 237l3 -5" stroke="#07061a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<path d="M286 140v-9M362 142v-9M258 214v-9" stroke="#1c1b3c" stroke-width="1.3"/><circle cx="286" cy="130" r="1.8" fill="#3a3a66"/><circle cx="258" cy="204" r="1.8" fill="#3a3a66"/>
<circle cx="362" cy="132" r="7" fill="#a78bff" opacity=".22"/><circle cx="362" cy="132" r="1.7" fill="#c9b6ff"/>
<g fill="#ece6ff"><circle cx="388" cy="112" r=".9"/><circle cx="391.5" cy="112" r=".9"/><circle cx="391" cy="238" r=".9"/><circle cx="394.5" cy="238" r=".9"/></g>
<path d="M0 262C56 248 118 284 160 276 186 271 214 271 240 276 286 285 342 248 400 262V340H0z" fill="url(#glace-n-shore)"/>
<path d="M0 262C56 248 118 284 160 276 186 271 214 271 240 276 286 285 342 248 400 262" fill="none" stroke="#cfe6f0" stroke-width="2.5" opacity=".6"/>
<path d="M18 281.8l6.5 10.4h-2.6l5.2 7.8h-18.2l5.2 -7.8h-2.6zM40 302.6l5.5 8.8h-2.2l4.4 6.6h-15.4l4.4 -6.6h-2.2zM66 291.4l4.5 7.2h-1.8l3.6 5.4h-12.6l3.6 -5.4h-1.8zM98 308l5 8h-2l4 6h-14l4 -6h-2zM124 298.2l3.5 5.6h-1.4l2.8 4.2h-9.8l2.8 -4.2h-1.4zM6 313.2l6 9.6h-2.4l4.8 7.2h-16.8l4.8 -7.2h-2.4z" fill="#122c40"/><path d="M18 281.8l4.2 7l-4.2 -2.1l-4.2 2.1zM40 302.6l3.5 5.9l-3.5 -1.8l-3.5 1.8zM66 291.4l2.9 4.9l-2.9 -1.4l-2.9 1.4zM98 308l3.2 5.4l-3.2 -1.6l-3.2 1.6zM124 298.2l2.2 3.8l-2.2 -1.1l-2.2 1.1zM6 313.2l3.8 6.5l-3.8 -1.9l-3.8 1.9z" fill="#cfe3ec" opacity=".9"/>
<path d="M318 316v-20.8M318 306.9l6.5 -7.8M318 303l-6.5 -6.5M318 299.1l3.9 -6.5M346 300v-17.6M346 292.3l5.5 -6.6M346 289l-5.5 -5.5M346 285.7l3.3 -5.5M372 322v-22.4M372 312.2l7 -8.4M372 308l-7 -7M372 303.8l4.2 -7M392 298v-16M392 291l5 -6M392 288l-5 -5M392 285l3 -5M296 328v-14.4M296 321.7l4.5 -5.4M296 319l-4.5 -4.5M296 316.3l2.7 -4.5" stroke="#090a20" stroke-width="1.7" fill="none" stroke-linecap="round"/>
<path d="M189 304h22l-4-52h-14z" fill="#6a4a3a"/><path d="M189.5 296h21M190.5 286h19M191.5 276h17M192.5 266h15M193 258h14" stroke="#2c1d1c" stroke-width="1"/>
<path d="M191 252v-9M209 252v-9" stroke="#3a2a28" stroke-width="2"/><circle cx="191" cy="242" r="8" fill="url(#glace-n-warm)"/><circle cx="209" cy="242" r="8" fill="url(#glace-n-warm)"/><circle cx="191" cy="242" r="1.8" fill="#ffe9b0"/><circle cx="209" cy="242" r="1.8" fill="#ffe9b0"/>
<g><path d="M140 292h20v12h-20z" fill="#5c3a33"/><path d="M137 293l13-10 13 10z" fill="#d8eaf1"/><path d="M147 296h5v5h-5z" fill="#ffd27a"/></g>
<path d="M349 306h0M198 154h0M202 170h0M229 323h0M317 158h0M246 156h0M105 328h0M320 108h0M269 71h0M359 212h0M137 177h0M366 324h0M119 176h0M280 318h0" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>
<rect width="400" height="340" fill="url(#glace-n-dusk)"/><rect width="400" height="340" fill="url(#glace-n-vig)"/>`,
    routes: [
      {name: 'Baie des patineurs', txt: 'Guirlandes, cabanes de pêche et glace bien lisse. Les sapins y glissent en farandole, presque joyeux.', verb: 'Chausser les patins', difficulty: 'Glissant'},
      {name: 'Épave aux fanaux', txt: 'Un vieux voilier pris dans la banquise. Ses fanaux brûlent d’un feu bleu que personne n’a allumé.', verb: 'Monter à bord', difficulty: 'Brumeux'},
      {name: 'Puits sans reflet', txt: 'Un trou noir dans la glace, où la lumière des lanternes ne revient pas. Les ombres en sortent une à une.', verb: 'Approcher du bord', difficulty: 'Obscur'}
    ],
    res: {n: 'Ombres gelées', c: '#a99cf0', path: 'M12 2l6 8-6 12-6-12zM6 10h12M9.5 13c1 2.5 3 3.5 5 3'},
    key: {n: 'Lanterne de givre'},
    weapon: {n: 'Onde de givre', crate: 'OND'},
    sombre: [
      'route 1 : crépuscule bleu encore chaud, guirlandes ambrées et glace claire ; sur les côtés, cabanes éclairées et bonshommes de neige, mais les dernières lanternes au bout de la baie sont déjà éteintes.',
      'route 2 : la nuit est tombée et l’ambre a disparu, tout est éclairé par le bleu froid des lanternes de l’épave ; sur les côtés, brume basse, icebergs, voiles en lambeaux, et des ombres qui glissent sous la glace à contresens de la troupe.',
      'route 3 : presque plus de couleur, violet sombre et noir, la glace ne renvoie plus le reflet des lutins ; sur les côtés, arbres nus, lanternes mortes, et des paires d’yeux pâles qui s’ouvrent entre les troncs puis se referment.'
    ],
    idees: [
      {obstacle: 'Ronde de bonshommes de neige : une rangée de bonshommes plantés en travers de la piste, avec un seul passage libre qui change de côté à chaque rangée.',
       monstre: 'Sapin patineur : un petit sapin monté sur deux lames, qui fonce en zigzag, rebondit sur les bords de la route et revient à la charge tant qu’il n’est pas éteint.'},
      {obstacle: 'Ancre gelée : une ancre et sa chaîne tendue au ras de la glace barrent la moitié de la route ; on saute la chaîne ou on contourne l’ancre.',
       monstre: 'Lanterne errante : une lanterne bleue qui flotte sans porteur, avance par à-coups et souffle une brume qui cache les sapins derrière elle tant qu’on ne l’a pas soufflée.'},
      {obstacle: 'Tache sans reflet : une flaque d’ombre mate qui glisse lentement en travers de la glace ; y poser le pied freine la troupe et suspend ses tirs un instant.',
       monstre: 'Ombre de sapin : une silhouette plate de sapin, sans sapin au-dessus, qui rampe sous la glace à l’abri des boules de neige et ne se dresse qu’au moment de toucher la troupe.'}
    ]
  },
  zombies: {
    name: 'Port des glaces', tagline: 'Au bout du canal, un port où plus rien ne bouge. Presque.', base: 'Écluse nord',
    intro: {title: 'Fin du canal', text: 'Le canal débouche sur un port figé dans la banquise. Quelque chose de noir suinte sous la glace, et les infectés viennent y boire.'},
    map: `<defs>
<linearGradient id="glace-z-sky" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b3a3a"/><stop offset=".6" stop-color="#1a2224"/><stop offset="1" stop-color="#1c1010"/></linearGradient>
<linearGradient id="glace-z-ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fa7a6"/><stop offset=".5" stop-color="#6c8686"/><stop offset="1" stop-color="#4d5e62"/></linearGradient>
<linearGradient id="glace-z-dusk" x1="0" y1="0" x2="1" y2="0"><stop offset=".3" stop-color="#1b0b0b" stop-opacity="0"/><stop offset="1" stop-color="#1b0b0b" stop-opacity=".7"/></linearGradient>
<linearGradient id="glace-z-quay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#39474a"/><stop offset=".5" stop-color="#2b3639"/><stop offset="1" stop-color="#231e20"/></linearGradient>
<radialGradient id="glace-z-fire"><stop offset="0" stop-color="#ffb65c" stop-opacity=".85"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>
<radialGradient id="glace-z-flare"><stop offset="0" stop-color="#ff5a48" stop-opacity=".85"/><stop offset="1" stop-color="#c41f1f" stop-opacity="0"/></radialGradient>
<radialGradient id="glace-z-water"><stop offset="0" stop-color="#030405"/><stop offset=".7" stop-color="#120708"/><stop offset="1" stop-color="#3a1012"/></radialGradient>
<radialGradient id="glace-z-stain"><stop offset="0" stop-color="#2a0a0a" stop-opacity=".8"/><stop offset=".6" stop-color="#3a1010" stop-opacity=".4"/><stop offset="1" stop-color="#3a1010" stop-opacity="0"/></radialGradient>
<linearGradient id="glace-z-beam" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f3c8" stop-opacity=".6"/><stop offset="1" stop-color="#e9f3c8" stop-opacity="0"/></linearGradient>
<radialGradient id="glace-z-vig" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="#040607" stop-opacity="0"/><stop offset="1" stop-color="#040607" stop-opacity=".75"/></radialGradient>
</defs>
<rect width="400" height="340" fill="url(#glace-z-sky)"/>
<ellipse cx="350" cy="36" rx="70" ry="22" fill="url(#glace-z-flare)" opacity=".4"/>
<path d="M300 36c-4-14 8-18 2-34M70 36c4-12-6-18 2-32M352 36c6-12-4-20 6-34" fill="none" stroke="#0c1012" stroke-width="7" stroke-linecap="round" opacity=".5"/>
<path d="M0 36v-28h17v28zM20 36v-21h26v21zM48 36v-12h18v12zM70 36v-28h17v28zM89 36v-18h14v18zM105 36v-9h13v9zM119 36v-13h19v13zM140 36v-20h11v20zM152 36v-18h17v18zM171 36v-25h10v25zM185 36v-15h13v15zM202 36v-16h20v16zM225 36v-13h18v13zM243 36v-13h15v13zM260 36v-11h24v11zM287 36v-14h24v14zM313 36v-23h25v23zM341 36v-27h16v27zM357 36v-16h21v16zM381 36v-20h11v20zM394 36v-9h27v9z" fill="#11191b"/><path d="M235 30h0M223 26h0M92 31h0M213 25h0M179 26h0M202 21h0M112 21h0M41 30h0M84 26h0" stroke="#e0a85a" stroke-width="1.7" opacity=".8" stroke-linecap="square"/>
<rect y="36" width="400" height="304" fill="url(#glace-z-ice)"/>
<g fill="#eef6f2" opacity=".12"><path d="M70 70l90-14 6 6-88 16zM200 160l70-14 5 6-68 16zM40 240l80-22 6 6-78 24z"/></g>
<g fill="#263a40" opacity=".3"><ellipse cx="190" cy="180" rx="64" ry="24"/><ellipse cx="110" cy="100" rx="44" ry="13"/><ellipse cx="250" cy="262" rx="50" ry="12"/></g>
<path d="M60 96l23.3 -5.1l21.4 -0.8l24 -1.2l20.8 -4.2l11.6 0.2l13.1 3.9l10.7 4.3M140 140l3.2 7.1l12.5 8.2l3.2 6.1l-3.7 9.3l-6.1 10.3l4.5 12.8M230 110l16 3.6l15.5 8.6l6.6 8.2l0.4 8.7l-10.6 11.6l-11.8 10.8M170 226l10.9 -4l12.5 -4.8l16.1 -2.8l15.2 -5.1l13.8 -4.9l18.4 -2.1l15.6 0.8M40 250l9.1 -0.8l10.8 0.4l16.9 -1.9l15.1 0.7l19.8 -1.4M256 150l-6 3.8l-16.7 5.5l-7.8 4.9l-7.6 8.7l-10.1 9.7M120 64l10.1 2.5l12.2 0.5l15.4 1.9l10.1 -0.1M216 248l12.9 0.9l15.7 0.5l10.3 -3.3l8.5 0.3l15.3 5.7" fill="none" stroke="#2c4146" stroke-width="1.5" opacity=".55"/><path d="M60 96l23.3 -5.1l21.4 -0.8l24 -1.2l20.8 -4.2l11.6 0.2l13.1 3.9l10.7 4.3M140 140l3.2 7.1l12.5 8.2l3.2 6.1l-3.7 9.3l-6.1 10.3l4.5 12.8M230 110l16 3.6l15.5 8.6l6.6 8.2l0.4 8.7l-10.6 11.6l-11.8 10.8M170 226l10.9 -4l12.5 -4.8l16.1 -2.8l15.2 -5.1l13.8 -4.9l18.4 -2.1l15.6 0.8M40 250l9.1 -0.8l10.8 0.4l16.9 -1.9l15.1 0.7l19.8 -1.4M256 150l-6 3.8l-16.7 5.5l-7.8 4.9l-7.6 8.7l-10.1 9.7M120 64l10.1 2.5l12.2 0.5l15.4 1.9l10.1 -0.1M216 248l12.9 0.9l15.7 0.5l10.3 -3.3l8.5 0.3l15.3 5.7" fill="none" stroke="#e4efec" stroke-width=".6" opacity=".6" transform="translate(-.8 -.8)"/>
<ellipse cx="160" cy="168" rx="10" ry="5" fill="#b9cac8"/><ellipse cx="160" cy="169.1" rx="9" ry="3.7" fill="#0c1719"/><ellipse cx="238" cy="214" rx="13" ry="6" fill="#a3b3b2"/><ellipse cx="238" cy="215.3" rx="11.7" ry="4.4" fill="#0a1214"/><ellipse cx="118" cy="268" rx="8" ry="4" fill="#b9cac8"/><ellipse cx="118" cy="268.9" rx="7.2" ry="3" fill="#0c1719"/>
<path d="M266 47C300 42 344 58 400 48V66C344 76 300 60 268 62z" fill="#0c1518"/>
<path d="M290 50l10-2 3 6-11 3zM322 56l12 0 1 6-12 1zM356 58l9-3 4 6-10 3zM378 52l10-1 2 5-11 2z" fill="#9db2b1"/>
<path d="M0 36H22C26 60 18 84 24 104H52L60 112V160L52 168H24C18 200 26 236 0 268z" fill="#141c1e"/>
<path d="M0 36H18C22 60 14 84 20 100H50L56 108V156L50 164H20C14 196 22 232 0 262z" fill="#566668"/>
<path d="M18 36C22 60 14 84 20 100H50L56 108V156L50 164H20C14 196 22 232 0 262" fill="none" stroke="#93a5a4" stroke-width="1.3"/>
<path d="M8 60h6M8 84h6M30 108h6M30 150h6M8 190h6M8 226h6" stroke="#1d2628" stroke-width="3" stroke-linecap="round"/>
<path d="M30 112V70L96 58M30 76L64 64M30 88l12-20M96 58v16" fill="none" stroke="#161d20" stroke-width="2.2"/><path d="M24 112h12v8H24z" fill="#161d20"/><path d="M93 74h6v5h-6z" fill="#a8452f"/>
<circle cx="80" cy="186" r="80" fill="url(#glace-z-fire)" opacity=".3"/>
<g transform="translate(74 152) rotate(-14)">
<path d="M-48 -5H36Q49 -5 51 4Q49 14 36 14H-48z" fill="#150f0e"/>
<path d="M-48 -9H36Q49 -9 51 0Q49 9 36 9H-48z" fill="#3d2620"/><path d="M-45 -6.500H35Q45 -6.5 47 0Q45 6.5 35 6.500H-45z" fill="#6a4031"/>
<path d="M-26 -5h17v10h-17zM-6 -5h17v10H-6zM14 -5h17v10H14z" fill="#46524a"/><path d="M-26 -5h17v3h-17zM-6 -5h17v3H-6zM14 -5h17v3H14z" fill="#66756a"/>
<path d="M-44 -5.500h14v11h-14z" fill="#a9a48f"/><path d="M-44 -5.500h14v4h-14z" fill="#c9c5b2"/><path d="M-40 0h6v3.500h-6z" fill="#ffc56a"/>
<path d="M30 -9l4 18M-2 -9l1 18" stroke="#8a4a2a" stroke-width=".8" opacity=".6"/></g><g transform="translate(152 190) rotate(66) scale(0.8)">
<path d="M-48 -5H36Q49 -5 51 4Q49 14 36 14H-48z" fill="#150f0e"/>
<path d="M-48 -9H36Q49 -9 51 0Q49 9 36 9H-48z" fill="#3d2620"/><path d="M-45 -6.500H35Q45 -6.5 47 0Q45 6.5 35 6.500H-45z" fill="#6a4031"/>
<path d="M-26 -5h17v10h-17zM-6 -5h17v10H-6zM14 -5h17v10H14z" fill="#46524a"/><path d="M-26 -5h17v3h-17zM-6 -5h17v3H-6zM14 -5h17v3H14z" fill="#66756a"/>
<path d="M-44 -5.500h14v11h-14z" fill="#a9a48f"/><path d="M-44 -5.500h14v4h-14z" fill="#c9c5b2"/><path d="M-40 0h6v3.500h-6z" fill="#1c2528"/>
<path d="M30 -9l4 18M-2 -9l1 18" stroke="#8a4a2a" stroke-width=".8" opacity=".6"/></g>
<ellipse cx="80" cy="194" rx="34" ry="17" fill="#c9d3cc" opacity=".22"/>
<path d="M60 168l6 18" stroke="#7a5a3a" stroke-width="3"/>
<path d="M96 205h0M107 208h0M114 218h0M125 221h0M132 231h0M143 234h0M150 244h0M161 247h0M168 257h0" stroke="#26343a" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
<path d="M40 140h7v8h-7z" fill="#2a2523"/><circle cx="43.5" cy="138" r="13" fill="url(#glace-z-fire)"/><path d="M41 140l2.5-6 2.5 6z" fill="#ffd27a"/>
<path d="M160 34L84 92 128 120z" fill="url(#glace-z-beam)" opacity=".75"/>
<g>
<path d="M136 44L150 64H264L272 40z" fill="#0c0f11"/>
<path d="M136 40L149 58H263L271 36z" fill="#171d20"/><path d="M144.5 52L149 58H263L265.5 52z" fill="#8e3a2a"/>
<path d="M136 40L271 36 263 30 150 33z" fill="#3c4a4e"/>
<path d="M168 40v16M192 40v17M226 39v18M250 38v19" stroke="#6e3d24" stroke-width="1" opacity=".7"/>
<path d="M204 12h46v22h-46z" fill="#8f958c"/><path d="M204 12h46v6h-46z" fill="#b4b9ae"/><path d="M244 12h6v22h-6z" fill="#5e665f"/>
<path d="M208 21h5v4h-5zM216 21h5v4h-5zM224 21h5v4h-5zM232 21h5v4h-5z" fill="#162125"/><path d="M216 21h5v4h-5z" fill="#d9c98a"/>
<path d="M230 2h11v11h-11z" fill="#22282b"/><path d="M230 5h11v3h-11z" fill="#a8452f"/>
<path d="M180 33V8M174 14h12" stroke="#1a2023" stroke-width="1.6"/><circle cx="180" cy="8" r="5" fill="url(#glace-z-flare)"/><circle cx="180" cy="8" r="1.3" fill="#ff8f7a"/>
<circle cx="160" cy="34" r="8" fill="#e9f3c8" opacity=".3"/><circle cx="160" cy="34" r="2.4" fill="#f6fbe0"/>
</g>
<path d="M126 66l8-10 6 8 8-5 4 9zM262 66l7-8 6 5 7-9 5 12z" fill="#d6e2df"/><path d="M134 56l6 8-3 4-11-2zM282 54l5 12h-10z" fill="#7d9696"/>
<ellipse cx="320" cy="190" rx="96" ry="60" fill="url(#glace-z-stain)"/>
<path d="M214 170C240 176 256 172 274 182M246 252C262 240 270 224 284 212M300 112C298 130 304 146 308 160" fill="none" stroke="#4a1210" stroke-width="3.5" stroke-linecap="round" opacity=".5"/>
<path d="M222 166C244 172 258 170 272 178M306 116C303 132 308 146 311 158" fill="none" stroke="#6a1a16" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>
<path d="M380.8 197.4l11.6 -0.8l9.8 2.3l9.6 4.8M354.3 220.8l5.3 4.8l6.1 5.6l1.4 5.7M307.7 226.3l1.4 4.1l-1.8 3.1l1 3.2M268.3 210.4l-7.3 2l-6.1 -0.2l-5.8 0M259.2 182.6l-8.2 -3.3l-6.4 -2.9l-11.6 -0.9M285.7 159.2l-9.2 -5.1l-9.2 -3l-8.8 -2.4M332.3 153.7l0.4 -6.8l-0.1 -7.1l1.8 -4.6M371.7 169.6l5 -1.2l5.1 -3.3l5.6 -3.8" fill="none" stroke="#1a0c0c" stroke-width="1.4" opacity=".7"/>
<ellipse cx="320" cy="190" rx="62" ry="37" fill="none" stroke="#0e0e0c" stroke-width="4.5"/><ellipse cx="320" cy="190" rx="62" ry="37" fill="none" stroke="#d6a62c" stroke-width="3.2" stroke-dasharray="9 6"/>
<ellipse cx="320" cy="188" rx="50" ry="29" fill="#7f9090"/><ellipse cx="320" cy="193" rx="46" ry="24" fill="url(#glace-z-water)"/>
<path d="M292 196q6-3 12 0M334 202q7-3 13 0M312 186q5-2 9 0" fill="none" stroke="#5a6a6c" stroke-width=".8" opacity=".7"/>
<path d="M349 190l3 -5 1.5 4.5" fill="none" stroke="#9aa79e" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>
<path d="M262 170v-12M378 172v-12M290 150v-11M350 150v-11" stroke="#15191a" stroke-width="1.6"/>
<g fill="#ff5a48"><circle cx="262" cy="157" r="1.7"/><circle cx="378" cy="159" r="1.7"/><circle cx="290" cy="138" r="1.5"/><circle cx="350" cy="138" r="1.5"/></g>
<circle cx="276" cy="222" r="20" fill="url(#glace-z-flare)" opacity=".8"/><path d="M272 224l8-3" stroke="#ffd0c0" stroke-width="1.8" stroke-linecap="round"/>
<path d="M370 36C364 80 382 110 380 150 378 190 384 230 400 262V36z" fill="#141a1c"/><path d="M374 36C368 80 386 110 384 150 382 190 388 230 400 256V36z" fill="#465254"/>
<path d="M378 64h22v12h-22z" fill="#6e3229"/><path d="M378 64h22v3.6h-22z" fill="#8c4337"/><path d="M382 64v12M386 64v12M390 64v12M394 64v12" stroke="#0008" stroke-width=".6"/><path d="M381 79h19v12h-19z" fill="#2c5053"/><path d="M381 79h19v3.6h-19z" fill="#3d6c6a"/><path d="M385 79v12M389 79v12M393 79v12M397 79v12" stroke="#0008" stroke-width=".6"/><path d="M384 106h16v12h-16z" fill="#55553f"/><path d="M384 106h16v3.6h-16z" fill="#727256"/><path d="M388 106v12M392 106v12M396 106v12M400 106v12" stroke="#0008" stroke-width=".6"/><path d="M385 214h15v12h-15z" fill="#5e2b25"/><path d="M385 214h15v3.6h-15z" fill="#7a3a31"/><path d="M389 214v12M393 214v12M397 214v12M401 214v12" stroke="#0008" stroke-width=".6"/>
<g transform="rotate(24 364 246)"><path d="M352 240h20v11h-20z" fill="#28474a"/><path d="M352 240h20v3.3h-20z" fill="#37605f"/><path d="M356 240v11M360 240v11M364 240v11M368 240v11" stroke="#0008" stroke-width=".6"/></g>
<path d="M0 270H150L160 258H240L250 270H400V340H0z" fill="url(#glace-z-quay)"/>
<path d="M0 270H150L160 258H240L250 270H400" fill="none" stroke="#8fa09f" stroke-width="1.5" opacity=".8"/>
<path d="M160 258L200 268 240 258" fill="none" stroke="#10171a" stroke-width="4"/><path d="M160 258L200 268 240 258" fill="none" stroke="#56666a" stroke-width="1.2"/>
<path d="M152 274h96" stroke="#0e0e0c" stroke-width="3"/><path d="M152 274h96" stroke="#d6a62c" stroke-width="3" stroke-dasharray="6 6"/>
<path d="M150 270v70M250 270v70" stroke="#161d20" stroke-width="2" opacity=".8"/>
<g><path d="M118 284h22v16h-22z" fill="#4a5556"/><path d="M116 284h26v-4h-26z" fill="#2a3234"/><path d="M123 288h6v5h-6z" fill="#ffc56a"/><circle cx="126" cy="290" r="10" fill="url(#glace-z-fire)" opacity=".7"/></g>
<path d="M258 290q4-4 8 0t8 0 8 0M260 296q4-4 8 0t8 0" fill="none" stroke="#5a5a48" stroke-width="3" stroke-linecap="round"/>
<path d="M20 290h40M20 300h40M30 284v24M50 284v24M330 288h46M330 298h46M340 282v24M366 282v24" stroke="#1a2224" stroke-width="1.2" opacity=".8"/>
<path d="M300 320l20-6 18 4M40 322l26-4" stroke="#3a1412" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>
<g fill="#7d8d8c" opacity=".2"><path d="M0 274c30 2 50 10 84 6l-10 12c-30 4-50-2-74 2zM270 276c40 6 80-2 130 0v14c-50 2-90 8-124-2z"/><path d="M60 326c20-6 50-4 70 0l-8 8H66zM290 300c16-4 30-2 40 2l-6 6h-30z"/></g>
<path d="M20 276h0M56 276h0M92 276h0M128 276h0M272 276h0M308 276h0M344 276h0M380 276h0" stroke="#11181a" stroke-width="5" stroke-linecap="round"/>
<g><path d="M296 296h30v14h-30z" fill="#35443a"/><path d="M296 296h30v5h-30z" fill="#4b5d50"/><path d="M326 299h11v11h-11z" fill="#2b372f"/><path d="M329 301h6v4h-6z" fill="#7fa0a3"/><path d="M302 311h0M320 311h0M332 311h0" stroke="#0c1011" stroke-width="4.5" stroke-linecap="round"/></g>
<g fill="#dfeae6" opacity=".07"><ellipse cx="276" cy="195.8" rx="98.7" ry="8"/><ellipse cx="338.4" cy="254.3" rx="84.7" ry="11.6"/><ellipse cx="61.3" cy="101.9" rx="80.7" ry="11.8"/><ellipse cx="357.3" cy="169.9" rx="93.3" ry="12.9"/><ellipse cx="50.2" cy="192.7" rx="89.4" ry="11.4"/></g>
<rect width="400" height="340" fill="url(#glace-z-dusk)"/><rect width="400" height="340" fill="url(#glace-z-vig)"/>`,
    routes: [
      {name: 'Quai des péniches', txt: 'Des péniches soudées par la glace, un brasero encore chaud. Les infectés tournent entre les coques.', verb: 'Longer les coques', difficulty: 'Glissant'},
      {name: 'Brise-glace échoué', txt: 'Le navire a ouvert un chenal avant de se taire. Son projecteur balaie encore la glace, et ce qui en sort.', verb: 'Remonter le chenal', difficulty: 'Exposé'},
      {name: 'Bassin condamné', txt: 'Barrage jaune, fusées rouges, eau noire. Les traces sur la glace vont toutes dans le même sens.', verb: 'Franchir le barrage', difficulty: 'Macabre'}
    ],
    res: {n: 'Fioles d’ombre', c: '#9a7bd1', path: 'M9 3h6M10 3v5l-4 9a3 3 0 0 0 3 4h6a3 3 0 0 0 3-4l-4-9V3M7.5 15h9'},
    key: {n: 'Passe de l’éclusier'},
    weapon: {n: 'Onde de choc', crate: 'OND'},
    sombre: [
      'route 1 : fin de journée grise et verdâtre, le brasero et une cabine éclairée donnent encore un peu de chaud ; sur les côtés, coques rouillées, cordages gelés et quelques silhouettes immobiles sur les ponts.',
      'route 2 : la lumière tombe, seul le projecteur blafard du navire découpe la glace ; sur les côtés, l’eau noire du chenal, des gilets de sauvetage pris dans la glace et des coulures brunes le long de la coque.',
      'route 3 : nuit rouge des fusées de détresse, la glace vire au brun-rouge et des traces de traînage convergent vers le bassin ; sur les côtés, bâches et formes allongées derrière les grillages, mains gelées qui dépassent de l’eau.'
    ],
    idees: [
      {obstacle: 'Amarre tendue : un câble d’acier givré tendu entre deux péniches à hauteur de cheville ; on le saute, sinon toute la troupe part en glissade.',
       monstre: 'Batelier pris : un infecté en ciré, enchâssé dans un bloc de glace jusqu’à la taille, lent mais très résistant ; le bloc éclate en morceaux glissants quand il tombe.'},
      {obstacle: 'Chenal ouvert : une bande d’eau noire laissée par le brise-glace coupe la route en biais, avec quelques plaques flottantes qui forment un gué étroit.',
       monstre: 'Noyé du chenal : un infecté gonflé et bleui qui jaillit d’un trou d’eau au passage de la troupe, agrippe le premier rang, puis replonge s’il n’est pas abattu à temps.'},
      {obstacle: 'Barrage flottant : un boudin jaune de confinement posé en travers de la glace, hérissé de piquets ; un seul segment crevé laisse passer.',
       monstre: 'Porteur d’ombre : un infecté à la peau fendue d’où coule un liquide noir ; il laisse une traînée qui ralentit la troupe et éclabousse large, rouge et noir, quand il tombe.'}
    ]
  }
};
