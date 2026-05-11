let Eurostat = {
  id: 'Eurostat',
  init: (deck) => {
    initDecorations(deck)
  }
}

export default Eurostat;

const LOGGING = true;

function log (content) {
  if (LOGGING == true) {
    console.log(content);
  }
}

const black_css = `
/**
 * Black theme for reveal.js. This is the opposite of the 'white' theme.
 *
 * By Hakim El Hattab, http://hakim.se
 */

// @font-face {
//     font-family: 'Source Sans Pro';
//     src: url('./source-sans-pro-regular.eot');
//     src: url('./source-sans-pro-regular.eot?#iefix') format('embedded-opentype'),
//          url('./source-sans-pro-regular.woff') format('woff'),
//          url('./source-sans-pro-regular.ttf') format('truetype');
//     font-weight: normal;
//     font-style: normal;
// }
//
// @font-face {
//     font-family: 'Source Sans Pro';
//     src: url('./source-sans-pro-italic.eot');
//     src: url('./source-sans-pro-italic.eot?#iefix') format('embedded-opentype'),
//          url('./source-sans-pro-italic.woff') format('woff'),
//          url('./source-sans-pro-italic.ttf') format('truetype');
//     font-weight: normal;
//     font-style: italic;
// }
//
// @font-face {
//     font-family: 'Source Sans Pro';
//     src: url('./source-sans-pro-semibold.eot');
//     src: url('./source-sans-pro-semibold.eot?#iefix') format('embedded-opentype'),
//          url('./source-sans-pro-semibold.woff') format('woff'),
//          url('./source-sans-pro-semibold.ttf') format('truetype');
//     font-weight: 600;
//     font-style: normal;
// }
//
// @font-face {
//     font-family: 'Source Sans Pro';
//     src: url('./source-sans-pro-semibolditalic.eot');
//     src: url('./source-sans-pro-semibolditalic.eot?#iefix') format('embedded-opentype'),
//          url('./source-sans-pro-semibolditalic.woff') format('woff'),
//          url('./source-sans-pro-semibolditalic.ttf') format('truetype');
//     font-weight: 600;
//     font-style: italic;
// }

section.has-light-background, section.has-light-background h1, section.has-light-background h2, section.has-light-background h3, section.has-light-background h4, section.has-light-background h5, section.has-light-background h6 {
  color: #222;
}

/*********************************************
 * GLOBAL STYLES
 *********************************************/
:root {
  --r-background-color: #191919;
  --r-main-font: 'Arimo', Arial, Helvetica, sans-serif;
  --r-main-font-size: 42px;
  --r-main-color: #fff;
  --r-block-margin: 20px;
  --r-heading-margin: 0 0 20px 0;
  --r-heading-font: 'Arimo', Arial, Helvetica, sans-serif;
  --r-heading-color: #fff;
  --r-heading-line-height: 1.2;
  --r-heading-letter-spacing: normal;
  --r-heading-text-transform: uppercase;
  --r-heading-text-shadow: none;
  --r-heading-font-weight: 600;
  --r-heading1-text-shadow: none;
  --r-heading1-size: 2.5em;
  --r-heading2-size: 1.6em;
  --r-heading3-size: 1.3em;
  --r-heading4-size: 1em;
  --r-code-font: monospace;
  --r-link-color: #42affa;
  --r-link-color-dark: #068de9;
  --r-link-color-hover: #8dcffc;
  --r-selection-background-color: rgba(66, 175, 250, 0.75);
  --r-selection-color: #fff;
  --r-overlay-element-bg-color: 240, 240, 240;
  --r-overlay-element-fg-color: 0, 0, 0;
}

.reveal-viewport {
  background: #191919;
  background-color: var(--r-background-color);
}

.reveal {
  font-family: var(--r-main-font);
  font-size: var(--r-main-font-size);
  font-weight: normal;
  color: var(--r-main-color);
}

.reveal ::selection {
  color: var(--r-selection-color);
  background: var(--r-selection-background-color);
  text-shadow: none;
}

.reveal ::-moz-selection {
  color: var(--r-selection-color);
  background: var(--r-selection-background-color);
  text-shadow: none;
}

.reveal .slides section,
.reveal .slides section > section {
  line-height: 1.3;
  font-weight: inherit;
}

/*********************************************
 * HEADERS
 *********************************************/
.reveal h1,
.reveal h2,
.reveal h3,
.reveal h4,
.reveal h5,
.reveal h6 {
  margin: var(--r-heading-margin);
  color: var(--r-heading-color);
  font-family: var(--r-heading-font);
  font-weight: var(--r-heading-font-weight);
  line-height: var(--r-heading-line-height);
  letter-spacing: var(--r-heading-letter-spacing);
  text-transform: var(--r-heading-text-transform);
  text-shadow: var(--r-heading-text-shadow);
  word-wrap: break-word;
}

.reveal h1 {
  font-size: var(--r-heading1-size);
}

.reveal h2 {
  font-size: var(--r-heading2-size);
}

.reveal h3 {
  font-size: var(--r-heading3-size);
}

.reveal h4 {
  font-size: var(--r-heading4-size);
}

.reveal h1 {
  text-shadow: var(--r-heading1-text-shadow);
}

/*********************************************
 * OTHER
 *********************************************/
.reveal p {
  margin: var(--r-block-margin) 0;
  line-height: 1.3;
}

/* Remove trailing margins after titles */
.reveal h1:last-child,
.reveal h2:last-child,
.reveal h3:last-child,
.reveal h4:last-child,
.reveal h5:last-child,
.reveal h6:last-child {
  margin-bottom: 0;
}

/* Ensure certain elements are never larger than the slide itself */
.reveal img,
.reveal video,
.reveal iframe {
  max-width: 95%;
  max-height: 95%;
}

.reveal strong,
.reveal b {
  font-weight: bold;
}

.reveal em {
  font-style: italic;
}

.reveal ol,
.reveal dl,
.reveal ul {
  display: inline-block;
  text-align: left;
  margin: 0 0 0 1em;
}

.reveal ol {
  list-style-type: decimal;
}

.reveal ul {
  list-style-type: disc;
}

.reveal ul ul {
  list-style-type: square;
}

.reveal ul ul ul {
  list-style-type: circle;
}

.reveal ul ul,
.reveal ul ol,
.reveal ol ol,
.reveal ol ul {
  display: block;
  margin-left: 40px;
}

.reveal dt {
  font-weight: bold;
}

.reveal dd {
  margin-left: 40px;
}

.reveal blockquote {
  display: block;
  position: relative;
  width: 70%;
  margin: var(--r-block-margin) auto;
  padding: 5px;
  font-style: italic;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: 0px 0px 2px rgba(0, 0, 0, 0.2);
}

.reveal blockquote p:first-child,
.reveal blockquote p:last-child {
  display: inline-block;
}

.reveal q {
  font-style: italic;
}

.reveal pre {
  display: block;
  position: relative;
  width: 90%;
  margin: var(--r-block-margin) auto;
  text-align: left;
  font-size: 0.55em;
  font-family: var(--r-code-font);
  line-height: 1.2em;
  word-wrap: break-word;
  box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.15);
}

.reveal code {
  font-family: var(--r-code-font);
  text-transform: none;
  tab-size: 2;
}

.reveal pre code {
  display: block;
  padding: 5px;
  overflow: auto;
  max-height: 400px;
  word-wrap: normal;
}

.reveal .code-wrapper {
  white-space: normal;
}

.reveal .code-wrapper code {
  white-space: pre;
}

.reveal table {
  margin: auto;
  border-collapse: collapse;
  border-spacing: 0;
}

.reveal table th {
  font-weight: bold;
}

.reveal table th,
.reveal table td {
  text-align: left;
  padding: 0.2em 0.5em 0.2em 0.5em;
  border-bottom: 1px solid;
}

.reveal table th[align=center],
.reveal table td[align=center] {
  text-align: center;
}

.reveal table th[align=right],
.reveal table td[align=right] {
  text-align: right;
}

.reveal table tbody tr:last-child th,
.reveal table tbody tr:last-child td {
  border-bottom: none;
}

.reveal sup {
  vertical-align: super;
  font-size: smaller;
}

.reveal sub {
  vertical-align: sub;
  font-size: smaller;
}

.reveal small {
  display: inline-block;
  font-size: 0.6em;
  line-height: 1.2em;
  vertical-align: top;
}

.reveal small * {
  vertical-align: top;
}

.reveal img {
  margin: var(--r-block-margin) 0;
}

/*********************************************
 * LINKS
 *********************************************/
.reveal a {
  color: var(--r-link-color);
  text-decoration: none;
  transition: color 0.15s ease;
}

.reveal a:hover {
  color: var(--r-link-color-hover);
  text-shadow: none;
  border: none;
}

.reveal .roll span:after {
  color: #fff;
  background: var(--r-link-color-dark);
}

/*********************************************
 * Frame helper
 *********************************************/
.reveal .r-frame {
  border: 4px solid var(--r-main-color);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
}

.reveal a .r-frame {
  transition: all 0.15s linear;
}

.reveal a:hover .r-frame {
  border-color: var(--r-link-color);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.55);
}

/*********************************************
 * NAVIGATION CONTROLS
 *********************************************/
.reveal .controls {
  color: var(--r-link-color);
}

/*********************************************
 * PROGRESS BAR
 *********************************************/
.reveal .progress {
  background: rgba(0, 0, 0, 0.2);
  color: var(--r-link-color);
}

/*********************************************
 * PRINT BACKGROUND
 *********************************************/
@media print {
  .backgrounds {
    background-color: var(--r-background-color);
  }
}
`;

const monokai_css = `
/*
Monokai style - ported by Luigi Maselli - http://grigio.org
*/

.hljs {
  display: block;
  overflow-x: auto;
  padding: 0.5em;
  background: #272822;
  color: #ddd;
}

.hljs-tag,
.hljs-keyword,
.hljs-selector-tag,
.hljs-literal,
.hljs-strong,
.hljs-name {
  color: #f92672;
}

.hljs-code {
  color: #66d9ef;
}

.hljs-class .hljs-title {
  color: white;
}

.hljs-attribute,
.hljs-symbol,
.hljs-regexp,
.hljs-link {
  color: #bf79db;
}

.hljs-string,
.hljs-bullet,
.hljs-subst,
.hljs-title,
.hljs-section,
.hljs-emphasis,
.hljs-type,
.hljs-built_in,
.hljs-builtin-name,
.hljs-selector-attr,
.hljs-selector-pseudo,
.hljs-addition,
.hljs-variable,
.hljs-template-tag,
.hljs-template-variable {
  color: #a6e22e;
}

.hljs-comment,
.hljs-quote,
.hljs-deletion,
.hljs-meta {
  color: #75715e;
}

.hljs-keyword,
.hljs-selector-tag,
.hljs-literal,
.hljs-doctag,
.hljs-title,
.hljs-section,
.hljs-type,
.hljs-selector-id {
  font-weight: bold;
}
`;

const eurostat_css = `
/*********************************************
 * COLORS
 *********************************************/

:root {
  --eurostat-blue: #003398;
  --nlesc-purple: #380339;
  --eurostat-yellow: #F1C407;
  --light-gray: #D8D8D8;
  --dark-gray: #2b2b2b;
  --gray-transparent: rgba(128, 128, 128, .5);

  --link-color: var(--nlesc-purple);
  --link-color-hover: var(--eurostat-yellow);

}

/*********************************************
 * GLOBAL STYLES
 *********************************************/

p, div, ul {
  font-family: 'Arimo', Arial, Helvetica, sans-serif;
  font-optical-sizing: auto;
  font-weight: 400 !important;
  font-style: normal;
}

h1, h2, h3, h4, h5 {
  font-family: 'Arimo', Arial, Helvetica, sans-serif;
  font-optical-sizing: auto;
  font-weight: 400 !important;
}

code {
  font-family: "Fira Code", monospace !important;
  font-optical-sizing: auto !important;
  font-weight: 500;
  font-style: normal;
  background-color: var(--gray-transparent);
}

.reveal h1,
.reveal h2,
.reveal h3,
.reveal h4,
.reveal h5,
.reveal h6 {
  text-transform: none;
}

.reveal {
  font-size: 36px; }  /* make stuff smaller */

::selection {
  color: #0f0;
  background: var(--nlesc-purple);
  text-shadow: none; }

::-moz-selection {
  color: #fff;
  background: var(--nlesc-purple);
  text-shadow: none; }


/*********************************************
 * CUSTOM COLORS
 *********************************************/
.primary { color: var(--eurostat-blue) !important; }
.secondary { color: var(--nlesc-purple) !important; }
.tertiary { color: var(--light-gray) !important; }

/*********************************************
 * LINKS
 *********************************************/
.reveal a {
  color: var(--link-color); }

.reveal a:hover {
  color: var(--link-color-hover); }

.reveal .roll span:after {
  color: #fff;
  background: var(--eurostat-blue); }

/*********************************************
 * IMAGES
 *********************************************/
.reveal section img { /* undo stupid img frames */
  background: none;
  border: none;
  box-shadow: none;
}

.reveal a:hover img {
  border-color: var(--eurostat-blue); }

/*********************************************
 * HIGHLIGHT COLORS
 *********************************************/

.reveal .slides section .fragment.highlight-blue.visible {
  color: var(--eurostat-blue); }

/*********************************************
 * NAVIGATION CONTROLS
 *********************************************/
.reveal .controls {
  color: var(--eurostat-yellow); }

/*********************************************
 * PROGRESS BAR
 *********************************************/
.reveal .progress {
  background: rgba(0, 0, 0, 0.2);
  color: var(--eurostat-yellow); }

.reveal .progress span {
  background: var(--eurostat-yellow);
  -webkit-transition: width 800ms cubic-bezier(0.26, 0.86, 0.44, 0.985);
  -moz-transition: width 800ms cubic-bezier(0.26, 0.86, 0.44, 0.985);
  transition: width 800ms cubic-bezier(0.26, 0.86, 0.44, 0.985); }

/*********************************************
 * FOOTER
 *********************************************/

.slides .footer {
  font-size: x-small !important;
  width: 100%;
  clear: both;
/*  padding: 50px 0 0 0;*/
}

/*********************************************
 * PRINT BACKGROUND
 *********************************************/
@media print {
  .backgrounds {
    background-color: var(--dark-gray); } }

/*********************************************
 * DIM BACKGROUND PICTURES
 *********************************************/
.dim .backgrounds {
	-webkit-filter: brightness(.4) !important;
	-moz-filter: brightness(.4) !important;
	-o-filter: brightness(.4) !important;
	-ms-filter: brightness(.4) !important;
	filter: brightness(.4) !important;
  -webkit-transition: -webkit-filter 100ms linear;
  transition: filter 100ms linear;
}

.dim_3 .backgrounds {
	-webkit-filter: brightness(.3) !important;
	-moz-filter: brightness(.3) !important;
	-o-filter: brightness(.3) !important;
	-ms-filter: brightness(.3) !important;
	filter: brightness(.3) !important;
  -webkit-transition: -webkit-filter 100ms linear;
  transition: filter 100ms linear;
}

.dim_8 .backgrounds {
	-webkit-filter: brightness(.8) !important;
	-moz-filter: brightness(.8) !important;
	-o-filter: brightness(.8) !important;
	-ms-filter: brightness(.8) !important;
	filter: brightness(.8) !important;
  -webkit-transition: -webkit-filter 100ms linear;
  transition: filter 100ms linear;
}

.backgrounds {
	-webkit-filter: brightness(1) !important;
	-moz-filter: brightness(1) !important;
	-o-filter: brightness(1) !important;
	-ms-filter: brightness(1) !important;
	filter: brightness(1) !important;
  -webkit-transition: -webkit-filter 1s linear;
  transition: filter 1s linear;
}

/*********************************************
 * ALLOW FOR DECORATIONS
 *********************************************/
.slides {
	/* puts the slide content above overlays and decorations*/
	z-index: 10 !important;
}

.speaker-notes {
	/* puts the slide content above overlays and decorations*/
	z-index: 3 !important;
}

footer {
	display: none !important;
}
`;

const initDecorations = function(Reveal) {


if (!document.getElementById('fonts'))
{
  var head  = document.getElementsByTagName('head')[0];
  var link  = document.createElement('link');
  link.id   = 'fonts';
  link.rel  = 'stylesheet';
  link.type = 'text/css';
  link.href = 'https://fonts.googleapis.com/css2?family=Arimo:wght@400;700&display=swap';
  link.media = 'all';
  head.appendChild(link);
}

if (!document.getElementById('icons'))
{
  var head  = document.getElementsByTagName('head')[0];
  var link  = document.createElement('link');
  link.id   = 'icons';
  link.rel  = 'stylesheet';
  link.type = 'text/css';
  link.href = 'https://fonts.googleapis.com/icon?family=Material+Icons';
  link.media = 'all';
  head.appendChild(link);
}

const decoration_elements = `
<div id="eurostat_wave" style="opacity: 1; transition: bottom 1s; position: absolute; right: 0; bottom: 0; width: 16vw; height: auto; z-index: 2;">
  <svg
   version="1.1"
   viewBox="0 0 7869 4769"
   style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd"
   id="svg107"
   sodipodi:docname="eurostat_decoration.svg"
   inkscape:version="1.4.2 (ebf0e940d0, 2025-05-08)"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:xlink="http://www.w3.org/1999/xlink"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:svg="http://www.w3.org/2000/svg">
  <defs
     id="defs107">
    <linearGradient
       id="linearGradient121"
       inkscape:collect="always">
      <stop
         style="stop-color:#f9c700;stop-opacity:1;"
         offset="0"
         id="stop122" />
      <stop
         style="stop-color:#f9faec;stop-opacity:1;"
         offset="1"
         id="stop123" />
    </linearGradient>
    <linearGradient
       id="linearGradient115"
       inkscape:collect="always">
      <stop
         style="stop-color:#f2f2f2;stop-opacity:1;"
         offset="0"
         id="stop115" />
      <stop
         style="stop-color:#909494;stop-opacity:1;"
         offset="1"
         id="stop116" />
    </linearGradient>
    <linearGradient
       id="linearGradient108"
       inkscape:collect="always">
      <stop
         style="stop-color:#0c44c8;stop-opacity:1;"
         offset="0"
         id="stop108" />
      <stop
         style="stop-color:#072b89;stop-opacity:1;"
         offset="1"
         id="stop109" />
    </linearGradient>
    <linearGradient
       inkscape:collect="always"
       xlink:href="#linearGradient108"
       id="linearGradient109"
       x1="6308.3252"
       y1="1162.825"
       x2="5000"
       y2="2706"
       gradientUnits="userSpaceOnUse" />
    <linearGradient
       inkscape:collect="always"
       xlink:href="#linearGradient115"
       id="linearGradient114"
       x1="4732.5"
       y1="3014"
       x2="3724.7534"
       y2="1784.2638"
       gradientUnits="userSpaceOnUse" />
    <linearGradient
       inkscape:collect="always"
       xlink:href="#linearGradient121"
       id="linearGradient119"
       x1="1933"
       y1="3178.5"
       x2="597.5"
       y2="4645.5"
       gradientUnits="userSpaceOnUse" />
  </defs>
  <sodipodi:namedview
     id="namedview107"
     pagecolor="#ffffff"
     bordercolor="#000000"
     borderopacity="0.25"
     inkscape:showpageshadow="2"
     inkscape:pageopacity="0.0"
     inkscape:pagecheckerboard="0"
     inkscape:deskcolor="#d1d1d1"
     inkscape:zoom="0.08599747"
     inkscape:cx="2639.6125"
     inkscape:cy="2872.1775"
     inkscape:window-width="2560"
     inkscape:window-height="1371"
     inkscape:window-x="0"
     inkscape:window-y="0"
     inkscape:window-maximized="1"
     inkscape:current-layer="svg107" />
  <path
     style="fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round"
     d="M 599,4767.5 3267.5,1872.1481 4601.5,2930.3188 7268,-0.5 7869,0 v 4769 z"
     id="path123" />
  <path
     style="fill:url(#linearGradient119);fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round"
     d="m 3866.5,1588.5 -2668,3180 -1199,-2 2667,-3177.5 z"
     id="path116" />
  <path
     style="display:inline;fill:url(#linearGradient109);stroke:none;stroke-width:2;stroke-linecap:round;fill-opacity:1"
     d="m 7867.5,-0.5 -2667,3179.5 -599,-715.5 2067,-2464 z"
     id="path108" />
  <path
     style="fill:url(#linearGradient114);stroke:none;stroke-width:2;stroke-linecap:round;fill-opacity:1"
     d="m 5199.5,3177.5 -1333,-1589 -599,715 734,875 z"
     id="path113" />
</svg>
</div>

<div id="logo_color" style="transition: opacity 1s, left 1s; opacity: 1; position: absolute; left: -12vw; bottom: 1.5vh; z-index: 2; width: 12vw;">
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2364 322">
<path d="M0 0 C152.46 0 304.92 0 462 0 C462 101.97 462 203.94 462 309 C309.54 309 157.08 309 0 309 C0 207.03 0 105.06 0 0 Z " fill="#003398" transform="translate(1902,4)"/>
<path d="M0 0 C1.05477539 0.31348389 1.05477539 0.31348389 2.13085938 0.63330078 C30.43662912 9.40493556 52.64113695 30.39746617 66.6875 56.0625 C73.83702323 69.64831466 78.54219277 84.87236956 81 100 C81.30550781 101.87558594 81.30550781 101.87558594 81.6171875 103.7890625 C83.4000323 115.98809671 83.87280835 128.70147019 83 141 C82 142 82 142 79.12829494 142.12304783 C77.83133222 142.12212604 76.53436949 142.12120424 75.19810486 142.12025452 C74.1187654 142.12153615 74.1187654 142.12153615 73.0176211 142.12284368 C70.5884642 142.1245006 68.15937523 142.11897368 65.73022461 142.11352539 C63.99610903 142.11324354 62.26199332 142.11340121 60.52787781 142.1139679 C55.80493679 142.11425595 51.08202094 142.10835799 46.3590858 142.10139394 C41.4289721 142.09516166 36.49885788 142.0945567 31.56874084 142.09336853 C22.22603638 142.09025484 12.88334356 142.08204095 3.54064423 142.07201904 C-7.09279055 142.06085907 -17.72622587 142.05534775 -28.35966504 142.05032361 C-50.2397832 142.03985836 -72.11989087 142.02225819 -94 142 C-93.55475043 145.34243458 -93.09680928 148.6830161 -92.63671875 152.0234375 C-92.51196167 152.9611499 -92.38720459 153.8988623 -92.25866699 154.86499023 C-90.16479544 169.92640226 -85.03974541 182.86935555 -72.6875 192.4375 C-67.4291126 195.99400268 -62.11356273 198.33566082 -56 200 C-55.03912476 200.2638147 -55.03912476 200.2638147 -54.05883789 200.53295898 C-36.64024318 204.90461611 -17.72818468 202.95232723 -2.1796875 194.078125 C3.50180686 190.36491247 10.25777786 185.94022682 13.07804871 179.56187439 C14.44212237 176.57028959 15.72281128 174.38384449 18 172 C22.56932979 170.58790498 26.96602342 170.83232834 31.7109375 171.0234375 C33.04752289 171.0421098 34.38417716 171.05633453 35.72085571 171.0663147 C39.22442555 171.10434148 42.72379035 171.20240146 46.22570801 171.31335449 C49.80484109 171.41601038 53.38466011 171.46139773 56.96484375 171.51171875 C63.97828068 171.6186837 70.98893809 171.78914315 78 172 C73.6503627 195.26895222 57.72913365 219.71812395 38.6484375 233.5078125 C8.30327736 254.25711935 -30.04821026 258.7284517 -65.74414062 252.52294922 C-86.93928249 248.44783196 -105.44758505 239.96791508 -122 226 C-122.88558594 225.33291016 -122.88558594 225.33291016 -123.7890625 224.65234375 C-146.42260565 207.11402951 -157.86631202 175.3631503 -161.74609375 148.046875 C-166.25469016 112.26396179 -160.25945571 74.43541776 -138.6875 44.8125 C-137.14798452 42.85668697 -135.58502162 40.91911932 -134 39 C-133.19046875 38.01386719 -132.3809375 37.02773437 -131.546875 36.01171875 C-100.16797868 -0.20554033 -45.52758196 -13.66455714 0 0 Z M-80.03515625 62.875 C-89.23986241 72.58545924 -94 85.75950671 -94 99 C-58.36 99 -22.72 99 14 99 C10.97798215 82.37890185 5.74050905 67.59839232 -7 56 C-29.17367927 40.70236921 -60.80664886 45.1596765 -80.03515625 62.875 Z " fill="#7D8088" transform="translate(163,66)"/>
<path d="M0 0 C13.41003036 12.07459165 18.72688793 24.84480513 19.82421875 42.54296875 C20.12969255 51.74826479 20.08393299 60.96178893 20.06804848 70.17110062 C20.06031401 74.86016617 20.07123528 79.54908417 20.08525085 84.23812866 C20.12263065 97.56142778 20.14128201 110.88465834 20.12963867 124.20800781 C20.1233451 131.59252607 20.13538744 138.9768017 20.16608399 146.36126077 C20.18140985 150.24323209 20.18814239 154.12472588 20.17150307 158.00670242 C20.10936284 173.54678035 20.55139763 188.69283526 23.11401367 204.04833984 C23.31611356 205.26434183 23.51821344 206.48034382 23.72643757 207.73319435 C25.01317695 214.75399028 26.969234 221.01527751 29.82421875 227.54296875 C30.15421875 228.53296875 30.48421875 229.52296875 30.82421875 230.54296875 C23.84355366 231.85724381 16.87902622 231.6687823 9.796875 231.640625 C8.43924512 231.63875715 7.08161456 231.63733498 5.72398376 231.63633728 C2.17139791 231.63254097 -1.38114629 231.62273571 -4.93371582 231.6116333 C-8.56713294 231.60135676 -12.20055687 231.59682635 -15.83398438 231.59179688 C-22.94793358 231.58111052 -30.06185468 231.56406924 -37.17578125 231.54296875 C-37.66258558 229.95195203 -38.14688234 228.36016794 -38.63012695 226.76806641 C-38.90008987 225.88172516 -39.1700528 224.99538391 -39.44819641 224.08218384 C-40.31692052 221.05040356 -40.89208538 218.03511066 -41.36328125 214.91796875 C-41.52183594 213.89445313 -41.68039062 212.8709375 -41.84375 211.81640625 C-41.95332031 211.06617188 -42.06289062 210.3159375 -42.17578125 209.54296875 C-42.67464844 210.02765625 -43.17351562 210.51234375 -43.6875 211.01171875 C-65.66786723 231.53198977 -96.71894465 238.27065677 -126.125 237.796875 C-147.54161317 236.7192755 -168.69645016 231.98170724 -185.17578125 217.54296875 C-185.85253906 216.97191406 -186.52929688 216.40085937 -187.2265625 215.8125 C-199.29016257 204.82642537 -205.42143609 188.32342287 -206.30053711 172.26391602 C-206.96080998 151.44577975 -204.34227431 132.118615 -189.98828125 116.04296875 C-184.51091455 110.27126429 -178.205759 106.19479417 -171.17578125 102.54296875 C-170.30179688 102.08535156 -169.4278125 101.62773437 -168.52734375 101.15625 C-144.44959012 89.96468416 -115.20909102 88.04572434 -89.11328125 84.98046875 C-75.07218412 83.30645508 -60.47934707 81.28961598 -49.17578125 72.10546875 C-44.25325057 65.79847631 -44.62528698 58.8348169 -45.41796875 51.21484375 C-46.59042407 44.37153309 -49.73870884 38.62712747 -54.92578125 33.97265625 C-64.31210172 27.44134159 -76.08107811 27.03897328 -87.11328125 27.10546875 C-88.28568359 27.08548828 -89.45808594 27.06550781 -90.66601562 27.04492188 C-101.29327489 27.05079005 -112.58018803 28.59916021 -120.4609375 36.36328125 C-126.06864846 43.49107787 -128.2176002 50.73115405 -130.17578125 59.54296875 C-152.61578125 59.54296875 -175.05578125 59.54296875 -198.17578125 59.54296875 C-198.17578125 54.15238411 -197.81673079 49.94359879 -196.48828125 44.85546875 C-196.30821533 44.15921387 -196.12814941 43.46295898 -195.94262695 42.74560547 C-190.5316607 22.59489901 -178.67821769 7.20426137 -160.765625 -3.4609375 C-149.60519931 -9.80174616 -137.62791673 -13.61747886 -125.17578125 -16.45703125 C-124.45793457 -16.62364258 -123.74008789 -16.79025391 -123.00048828 -16.96191406 C-86.40838383 -24.93574057 -30.32668484 -24.17227083 0 0 Z M-54.30078125 116.85546875 C-63.76867509 120.29450652 -73.39783988 122.0114929 -83.34375 123.4375 C-111.51090154 127.02273594 -111.51090154 127.02273594 -133.734375 143.42578125 C-138.7031742 150.72412587 -139.07693089 158.9410858 -138.17578125 167.54296875 C-136.32217353 176.10487109 -132.62130736 182.00893344 -125.26171875 186.78515625 C-116.62859324 191.49726061 -107.5093999 191.88471714 -97.86328125 191.85546875 C-96.28643555 191.87963867 -96.28643555 191.87963867 -94.67773438 191.90429688 C-79.84043363 191.9134163 -68.03558905 187.77028927 -57.18359375 177.63671875 C-45.69994033 165.66154709 -46.78180981 150.35121502 -46.98828125 134.85546875 C-47.00335448 132.88217167 -47.01703822 130.90886345 -47.02929688 128.93554688 C-47.0620953 124.13774246 -47.11373212 119.34048038 -47.17578125 114.54296875 C-49.49727543 114.54296875 -52.19435175 116.05672199 -54.30078125 116.85546875 Z " fill="#7D8088" transform="translate(1632.17578125,83.45703125)"/>
<path d="M0 0 C22.11 0 44.22 0 67 0 C67.01458252 4.64191406 67.02916504 9.28382812 67.04418945 14.06640625 C67.09463366 29.44121314 67.16109831 44.81592039 67.23571491 60.19062805 C67.28054592 69.50793318 67.31998934 78.82520117 67.34643555 88.14257812 C67.369519 96.27027085 67.40303103 104.39784477 67.44870156 112.52544308 C67.47249526 116.82289791 67.49131423 121.12023609 67.49761391 125.41775513 C67.5037282 129.47585704 67.52395192 133.53366103 67.55427551 137.59165192 C67.56295543 139.06846281 67.56679962 140.54531281 67.56500816 142.02214813 C67.55031958 159.74360818 69.9328101 179.07411971 82 193 C92.38889021 202.13032421 106.57920364 201.74206011 119.59619141 201.1640625 C130.41421225 200.42572104 141.24842903 196.35376784 148.8125 188.375 C158.84188419 175.65831669 163.06373174 158.4968414 163.15821838 142.50160217 C163.1680072 141.23827057 163.17779602 139.97493896 163.18788147 138.67332458 C163.19378407 137.29141273 163.19959462 135.90950048 163.20532227 134.52758789 C163.21491221 133.05859102 163.22492293 131.58959684 163.23532104 130.12060547 C163.2622553 126.1480235 163.28332668 122.1754298 163.30332303 118.20280766 C163.32525376 114.04545682 163.35260765 109.88814169 163.37937927 105.7308197 C163.42921062 97.86518607 163.47418475 89.99953251 163.51740164 82.13386005 C163.57610907 71.50013304 163.64234436 60.86645306 163.70815182 50.23276806 C163.81157692 33.48854378 163.90496545 16.74427887 164 0 C186.11 0 208.22 0 231 0 C231 83.49 231 166.98 231 253 C208.89 253 186.78 253 164 253 C163.67 243.43 163.34 233.86 163 224 C161.55625 225.65 160.1125 227.3 158.625 229 C145.37957306 243.74017447 128.73567594 253.15223468 109 256 C108.27296875 256.11085938 107.5459375 256.22171875 106.796875 256.3359375 C80.46770394 259.64947263 50.40431689 255.99092075 28.83984375 239.59765625 C9.93143693 223.8016224 4.03640618 201.57205003 1 178 C0.87505944 177.06065487 0.87505944 177.06065487 0.74759483 176.10233307 C-0.21546068 167.89629454 -0.13332667 159.69097655 -0.11352539 151.44287109 C-0.11324288 149.78624473 -0.11340251 148.12961824 -0.1139679 146.47299194 C-0.11425336 142.00264119 -0.10839729 137.53231758 -0.10139394 133.06197309 C-0.09511854 128.38015349 -0.0945533 123.69833317 -0.09336853 119.01651001 C-0.09026752 110.16284525 -0.08207078 101.30919292 -0.07201904 92.45553362 C-0.06081961 82.37085201 -0.05533782 72.28616978 -0.05032361 62.20148349 C-0.03988709 41.46764719 -0.02155697 20.73382792 0 0 Z " fill="#7D8088" transform="translate(281,65)"/>
<path d="M0 0 C0.79873535 0.18804199 1.5974707 0.37608398 2.42041016 0.56982422 C31.79088069 7.76504571 57.07390498 25.14246371 73 51 C73.51771973 51.83990479 73.51771973 51.83990479 74.04589844 52.69677734 C94.05279363 85.80677995 96.66033239 128.74919931 87.734375 165.76318359 C80.40501115 194.06630739 63.00961682 220.32770557 37.90625 235.75390625 C5.00485477 255.03777957 -36.47114741 259.51035967 -73.2890625 249.93359375 C-102.26178124 241.73841367 -127.89441545 224.42215285 -143.13427734 198.03613281 C-161.94157932 163.7724958 -166.52968057 120.77645802 -155.65673828 83.15234375 C-146.06874864 51.72940075 -127.79359581 26.72339783 -98.75 10.75 C-69.68857408 -4.58765685 -31.75930356 -7.61805858 0 0 Z M-77 67 C-88.5245705 82.15757707 -92.17711292 101.33074946 -93 120 C-93.04125 120.91523438 -93.0825 121.83046875 -93.125 122.7734375 C-93.62765967 145.70728496 -89.39840165 169.90576427 -74.1640625 187.81640625 C-63.19737836 198.88206769 -49.88167141 203.12789612 -34.625 203.3125 C-19.77915566 203.23134856 -5.92331621 198.65410068 4.9765625 188.24609375 C22.85648785 168.39868626 25.22551942 140.48553285 24 115 C22.38414985 94.37351022 17.1805806 74.78044572 1.58203125 60.1875 C-9.73275964 50.60159547 -23.52798526 47.14121049 -38.203125 47.62109375 C-53.79150739 49.1767245 -66.78239073 54.72151413 -77 67 Z " fill="#7D8088" transform="translate(885,67)"/>
<path d="M0 0 C0.75924774 0.00182281 1.51849548 0.00364563 2.30075073 0.00552368 C30.19359157 0.11768692 61.36984606 3.6092351 82.875 23.3125 C83.77863281 24.13621094 84.68226563 24.95992187 85.61328125 25.80859375 C98.88712102 38.47172912 106.92792624 54.91600997 108.875 73.3125 C108.875 75.2925 108.875 77.2725 108.875 79.3125 C87.755 79.3125 66.635 79.3125 44.875 79.3125 C43.225 74.3625 41.575 69.4125 39.875 64.3125 C34.99377098 55.62153126 28.15898656 52.53284192 18.9453125 49.27734375 C12.05628132 47.3537831 5.29418488 47.04373345 -1.8125 47 C-2.67931396 46.99436035 -3.54612793 46.9887207 -4.43920898 46.98291016 C-14.84117229 47.09939793 -23.80382234 48.73755488 -32.125 55.3125 C-35.41618335 58.7818144 -36.38047114 62.55360745 -36.625 67.25 C-36.30674285 73.42793286 -34.70058673 77.66234172 -30.37109375 82.1171875 C-25.07369342 86.38164215 -19.15241162 88.570382 -12.78125 90.6796875 C-11.41112511 91.13401405 -11.41112511 91.13401405 -10.01332092 91.59751892 C0.95955424 95.12510006 12.17200826 97.49304312 23.4375 99.875 C90.3774488 114.11875763 90.3774488 114.11875763 106.6875 138.6875 C116.97385859 155.97429708 117.88524221 174.80814016 113.875 194.3125 C108.53523987 215.05541434 95.18948572 231.2545011 76.93798828 242.0871582 C40.5060216 262.64231579 -10.01453935 261.08840977 -49.18359375 250.22265625 C-63.01731764 245.94730142 -74.98484705 239.75089274 -85.125 229.3125 C-86.24261719 228.20841797 -86.24261719 228.20841797 -87.3828125 227.08203125 C-104.41269147 209.36977037 -110.125 190.68911661 -110.125 166.3125 C-89.005 166.3125 -67.885 166.3125 -46.125 166.3125 C-45.135 173.2425 -45.135 173.2425 -44.125 180.3125 C-39.99806182 192.02767935 -33.01081479 199.56255681 -22.125 205.3125 C-6.83222901 211.56520932 11.12568163 212.82476143 26.875 207.3125 C35.46070317 203.66136334 41.97931586 199.15504499 45.75 190.4375 C47.66558009 184.49576055 47.86108719 178.89227704 45.3125 173.125 C37.40840104 159.40826469 19.24873225 156.33422989 5.16748047 152.48706055 C-4.55314748 149.88350578 -14.34236815 147.59473529 -24.14523315 145.3248291 C-74.2719905 133.70505971 -74.2719905 133.70505971 -91.125 116.3125 C-91.69605469 115.75046875 -92.26710938 115.1884375 -92.85546875 114.609375 C-104.16257347 102.63372681 -105.6904938 87.99549042 -105.375 72.36328125 C-104.64736712 53.05554274 -97.39541772 36.94649019 -83.4375 23.5625 C-71.62927374 13.47249861 -57.327875 7.56427584 -42.3125 4.125 C-41.63864258 3.96999023 -40.96478516 3.81498047 -40.27050781 3.65527344 C-26.92779524 0.81072858 -13.60431293 -0.06836715 0 0 Z " fill="#7D8088" transform="translate(1108.125,63.6875)"/>
<path d="M0 0 C22.11 0 44.22 0 67 0 C67 21.78 67 43.56 67 66 C85.15 66 103.3 66 122 66 C122 84.15 122 102.3 122 121 C103.85 121 85.7 121 67 121 C67.09665547 143.30559527 67.09665547 143.30559527 67.22207737 165.61097717 C67.27187689 173.59024357 67.31734732 181.56945645 67.34643555 189.54882812 C67.36948574 195.86801981 67.40296138 202.18705783 67.44870156 208.50612748 C67.47254005 211.84881319 67.48977408 215.19120831 67.49761391 218.53399277 C67.50727453 222.27533142 67.53535913 226.01612146 67.56762695 229.75732422 C67.56619186 230.85281082 67.56475677 231.94829742 67.5632782 233.07698059 C67.67065223 241.91360504 68.85639645 251.20970134 75 258 C82.21256706 262.35555021 89.61741766 263.14338692 97.9375 263.125 C99.65259766 263.12886719 99.65259766 263.12886719 101.40234375 263.1328125 C108.27573772 262.93426076 115.13712982 262.42892939 122 262 C122 279.49 122 296.98 122 315 C108.72295969 316.20700366 95.9368957 317.35280287 82.6875 317.25 C81.59603165 317.24534729 81.59603165 317.24534729 80.48251343 317.24060059 C56.24293752 317.12005676 31.58186758 315.0943213 13.15234375 297.44140625 C1.08744877 283.75618055 -0.16168589 266.29627468 -0.11352539 248.94311523 C-0.11324283 247.54279075 -0.1134026 246.14246612 -0.1139679 244.74214172 C-0.11425318 240.96592242 -0.10840015 237.1897353 -0.10139394 233.41352344 C-0.09511541 229.45773659 -0.09455305 225.5019489 -0.09336853 221.54615784 C-0.09026843 214.0665982 -0.08207294 206.5870533 -0.07201904 199.10750014 C-0.06081676 190.58750393 -0.0553371 182.067507 -0.05032361 173.54750526 C-0.03988915 156.03166014 -0.0215602 138.5158352 0 121 C-10.56 121 -21.12 121 -32 121 C-32 102.85 -32 84.7 -32 66 C-21.44 66 -10.88 66 0 66 C0 44.22 0 22.44 0 0 Z " fill="#7D8088" transform="translate(1278,0)"/>
<path d="M0 0 C22.11 0 44.22 0 67 0 C67 21.78 67 43.56 67 66 C81.52 66 96.04 66 111 66 C111 84.15 111 102.3 111 121 C96.48 121 81.96 121 67 121 C67.08549505 137.56831596 67.17911282 154.13651858 67.28752708 170.70469761 C67.33760798 178.39791954 67.38405135 186.09113106 67.421875 193.78442383 C67.45485874 200.49139411 67.49472505 207.19828249 67.54279006 213.90516227 C67.56799174 217.45504158 67.58979153 221.004867 67.60334396 224.55481148 C67.61861746 228.52174683 67.64925956 232.48848403 67.68115234 236.45532227 C67.68331253 237.62704987 67.68547272 238.79877747 67.68769836 240.00601196 C67.54326683 249.99817181 67.54326683 249.99817181 72.3125 258.3125 C78.60229034 262.26190323 84.76961042 263.14343456 92.125 263.125 C93.13820313 263.12757813 94.15140625 263.13015625 95.1953125 263.1328125 C100.47384179 262.94855172 105.73650006 262.43862499 111 262 C111 279.49 111 296.98 111 315 C86.55239956 323.14920015 45.55737673 318.90624986 22.25 308.80859375 C12.57515838 303.85677447 5.44878531 295.36715685 2 285 C-0.01646233 275.57895704 -0.27886834 266.2589816 -0.22705078 256.6628418 C-0.2264851 255.17325854 -0.22680629 253.68367473 -0.22793579 252.1940918 C-0.22850418 248.19287289 -0.21683424 244.19177654 -0.20278788 240.19058585 C-0.19019375 235.99325942 -0.18910323 231.79592945 -0.18673706 227.59858704 C-0.1805476 219.66935812 -0.16417147 211.74018506 -0.14403808 203.81098062 C-0.12159971 194.77579242 -0.11066578 185.74060141 -0.10064721 176.70539224 C-0.07980269 158.13689016 -0.04315854 139.56846455 0 121 C-14.52 121 -29.04 121 -44 121 C-44 102.85 -44 84.7 -44 66 C-29.48 66 -14.96 66 0 66 C0 44.22 0 22.44 0 0 Z " fill="#7D8088" transform="translate(1727,0)"/>
<path d="M0 0 C0 21.12 0 42.24 0 64 C-3.63 63.67 -7.26 63.34 -11 63 C-27.98346734 62.23991819 -44.10848942 62.72546271 -59 72 C-60.13308594 72.70189453 -60.13308594 72.70189453 -61.2890625 73.41796875 C-76.09254448 83.71936085 -82.43379716 101.85277329 -85.52330017 118.88490295 C-86.30031397 124.46863524 -86.17811855 130.1016007 -86.20532227 135.72827148 C-86.21522186 136.99725784 -86.22512146 138.2662442 -86.23532104 139.57368469 C-86.2622242 143.03594992 -86.28331219 146.49822858 -86.30332303 149.96053958 C-86.3252732 153.58537632 -86.35261748 157.21017236 -86.37937927 160.8349762 C-86.42918457 167.69125202 -86.47416823 174.54755057 -86.51740164 181.40387064 C-86.57613805 190.67433662 -86.64235917 199.94474897 -86.70815182 209.21516705 C-86.81153611 223.81007517 -86.9049517 238.40502969 -87 253 C-109.11 253 -131.22 253 -154 253 C-154 169.84 -154 86.68 -154 1 C-131.89 1 -109.78 1 -87 1 C-86.67 14.86 -86.34 28.72 -86 43 C-82.535 38.05 -82.535 38.05 -79 33 C-59.42756688 9.61652288 -31.36713827 -6.27342765 0 0 Z " fill="#7D8088" transform="translate(721,65)"/>
<path d="M0 0 C0.66 0 1.32 0 2 0 C3.32 3.96 4.64 7.92 6 12 C10.95 12.33 15.9 12.66 21 13 C17.37180514 16.62819486 13.93828859 19.79441627 10 23 C10.2165625 23.75925781 10.433125 24.51851563 10.65625 25.30078125 C10.9346875 26.29464844 11.213125 27.28851563 11.5 28.3125 C11.7784375 29.29863281 12.056875 30.28476562 12.34375 31.30078125 C13 34 13 34 13 37 C8.95579349 35.22054913 5.53921513 32.60470327 2 30 C-1.03852705 31.40976705 -3.5939595 33.08870228 -6.25 35.125 C-6.95640625 35.66382813 -7.6628125 36.20265625 -8.390625 36.7578125 C-8.92171875 37.16773438 -9.4528125 37.57765625 -10 38 C-10.66 37.67 -11.32 37.34 -12 37 C-11.68804688 36.18015625 -11.37609375 35.3603125 -11.0546875 34.515625 C-10.47074219 32.89914062 -10.47074219 32.89914062 -9.875 31.25 C-9.28332031 29.64898437 -9.28332031 29.64898437 -8.6796875 28.015625 C-7.78135494 25.13254622 -7.78135494 25.13254622 -8.59375 22.83984375 C-10.35172857 20.53982179 -12.29045364 19.02079504 -14.625 17.3125 C-16.09777173 16.22766657 -17.56044523 15.12853985 -19 14 C-19 13.67 -19 13.34 -19 13 C-13.72 13 -8.44 13 -3 13 C-2.67 10.69 -2.34 8.38 -2 6 C-1.37743972 3.98583438 -0.72433347 1.97984481 0 0 Z " fill="#EDC10A" transform="translate(2136,243)"/>
<path d="M0 0 C0.66 0.33 1.32 0.66 2 1 C3.23498385 4.94854928 4.0659186 8.9664667 5 13 C10.28 13 15.56 13 21 13 C16.96080655 17.03919345 13.60212178 19.84168113 9 23 C9.30035156 23.83144531 9.60070313 24.66289063 9.91015625 25.51953125 C10.29042969 26.60621094 10.67070312 27.69289063 11.0625 28.8125 C11.44535156 29.89144531 11.82820313 30.97039062 12.22265625 32.08203125 C13 35 13 35 12 38 C8.37 35.36 4.74 32.72 1 30 C-1.660625 31.7015625 -1.660625 31.7015625 -4.375 33.4375 C-9.75 36.875 -9.75 36.875 -12 38 C-11.69255859 36.87851563 -11.69255859 36.87851563 -11.37890625 35.734375 C-11.10949219 34.74953125 -10.84007813 33.7646875 -10.5625 32.75 C-10.16224609 31.28820312 -10.16224609 31.28820312 -9.75390625 29.796875 C-9.14455416 27.53627347 -8.55761745 25.27377991 -8 23 C-8.7940625 22.44570312 -9.588125 21.89140625 -10.40625 21.3203125 C-11.4271875 20.59585938 -12.448125 19.87140625 -13.5 19.125 C-14.5209375 18.40570313 -15.541875 17.68640625 -16.59375 16.9453125 C-17.3878125 16.30335937 -18.181875 15.66140625 -19 15 C-19 14.34 -19 13.68 -19 13 C-14.05 13 -9.1 13 -4 13 C-3.525625 11.22625 -3.05125 9.4525 -2.5625 7.625 C-1.125 2.25 -1.125 2.25 0 0 Z " fill="#EEC10A" transform="translate(2187,51)"/>
<path d="M0 0 C3.60052794 3.60052794 3.86739908 9.16070514 5 14 C9.95 14 14.9 14 20 14 C20 14.66 20 15.32 20 16 C18.217871 17.44074715 16.37339724 18.80510649 14.5 20.125 C13.4790625 20.84945312 12.458125 21.57390625 11.40625 22.3203125 C10.6121875 22.87460938 9.818125 23.42890625 9 24 C9.30035156 24.91523437 9.60070313 25.83046875 9.91015625 26.7734375 C10.29042969 27.96195313 10.67070312 29.15046875 11.0625 30.375 C11.44535156 31.55835937 11.82820313 32.74171875 12.22265625 33.9609375 C13 37 13 37 12 39 C8.37 36.36 4.74 33.72 1 31 C-3.47014404 33.50328066 -7.76946537 36.1108544 -12 39 C-11.7834375 38.18015625 -11.566875 37.3603125 -11.34375 36.515625 C-11.0653125 35.43796875 -10.786875 34.3603125 -10.5 33.25 C-10.2215625 32.18265625 -9.943125 31.1153125 -9.65625 30.015625 C-8.85824011 26.86294698 -8.85824011 26.86294698 -9 23 C-11.43188814 20.78278473 -11.43188814 20.78278473 -14.5 18.8125 C-16.34416806 17.55744118 -18.18060403 16.29070786 -20 15 C-20 14.67 -20 14.34 -20 14 C-14.72 14 -9.44 14 -4 14 C-3.71125 12.618125 -3.4225 11.23625 -3.125 9.8125 C-2.36695066 6.3796194 -1.45231137 3.21583233 0 0 Z " fill="#EEC10A" transform="translate(2048,88)"/>
<path d="M0 0 C2.31005869 2.31005869 2.72174103 3.83083657 3.625 6.9375 C4.01558594 8.25041016 4.01558594 8.25041016 4.4140625 9.58984375 C5 12 5 12 5 15 C9.95 15 14.9 15 20 15 C15 20 15 20 12.125 21.8125 C11.42375 22.534375 10.7225 23.25625 10 24 C10.050044 27.00264018 10.30180778 29.14562592 11 32 C11.1753125 32.75796875 11.350625 33.5159375 11.53125 34.296875 C11.99142521 36.20524866 12.49208246 38.10377453 13 40 C9.96147295 38.59023295 7.4060405 36.91129772 4.75 34.875 C4.04359375 34.33617187 3.3371875 33.79734375 2.609375 33.2421875 C2.07828125 32.83226562 1.5471875 32.42234375 1 32 C-3.34170523 34.3836813 -7.2064129 36.78119883 -11 40 C-12 38 -12 38 -11.40625 35.79296875 C-10.80450686 34.06295721 -10.20035859 32.33378028 -9.59375 30.60546875 C-8.90136884 27.56719089 -8.9319856 25.92873281 -10 23 C-12.04412912 20.93841368 -12.04412912 20.93841368 -14.5625 19.25 C-16.05208213 18.18103311 -17.53430529 17.10149178 -19 16 C-19 15.67 -19 15.34 -19 15 C-14.05 15 -9.1 15 -4 15 C-3.71125 13.453125 -3.4225 11.90625 -3.125 10.3125 C-2.40424822 6.68299997 -1.57309607 3.37092016 0 0 Z " fill="#F5C605" transform="translate(2136,36)"/>
<path d="M0 0 C2.74710511 4.12065766 3.63965531 8.23879359 5 13 C9.95 13.33 14.9 13.66 20 14 C13.7 20.3 13.7 20.3 10 23 C9.34 23 8.68 23 8 23 C8.30035156 23.74765625 8.60070313 24.4953125 8.91015625 25.265625 C9.29042969 26.25046875 9.67070312 27.2353125 10.0625 28.25 C10.44535156 29.22453125 10.82820313 30.1990625 11.22265625 31.203125 C12.01113787 34.04007395 12.02437812 35.29409552 11 38 C10.33613281 37.47148437 9.67226562 36.94296875 8.98828125 36.3984375 C8.10527344 35.73070312 7.22226563 35.06296875 6.3125 34.375 C5.44238281 33.70210937 4.57226562 33.02921875 3.67578125 32.3359375 C1.08147768 30.68341527 1.08147768 30.68341527 -1.6328125 31.625 C-3.71522315 32.83458506 -5.41916609 34.00363218 -7.1875 35.625 C-10 38 -10 38 -12 38 C-11.7834375 37.16855469 -11.566875 36.33710938 -11.34375 35.48046875 C-11.0653125 34.39378906 -10.786875 33.30710938 -10.5 32.1875 C-10.08234375 30.56908203 -10.08234375 30.56908203 -9.65625 28.91796875 C-8.89029052 26.01066025 -8.89029052 26.01066025 -9 23 C-11.45493834 20.88687326 -11.45493834 20.88687326 -14.5 18.875 C-16.34640995 17.60209617 -18.1834804 16.31520737 -20 15 C-20 14.67 -20 14.34 -20 14 C-14.72 14 -9.44 14 -4 14 C-3.67 11.69 -3.34 9.38 -3 7 C-2.16522732 4.54758493 -1.10440837 2.35287 0 0 Z " fill="#F1C407" transform="translate(2239,139)"/>
<path d="M0 0 C0.66 0 1.32 0 2 0 C2.50512244 1.60256108 3.00391627 3.20711792 3.5 4.8125 C3.7784375 5.70582031 4.056875 6.59914062 4.34375 7.51953125 C5 10 5 10 5 13 C10.28 13 15.56 13 21 13 C14.7 19.3 14.7 19.3 11 22 C10.34 22 9.68 22 9 22 C9.433125 23.24716797 9.433125 23.24716797 9.875 24.51953125 C10.24625 25.60621094 10.6175 26.69289062 11 27.8125 C11.556875 29.43091797 11.556875 29.43091797 12.125 31.08203125 C13 34 13 34 13 37 C10.15921909 35.7500564 7.96609026 34.17602101 5.5625 32.25 C2.81585254 30.18701597 2.81585254 30.18701597 -0.5625 30.375 C-3.57465841 32.38310561 -6.2339197 34.66419885 -9 37 C-9.66 37 -10.32 37 -11 37 C-9.9318153 31.88634986 -8.76892524 26.92772031 -7 22 C-7.57234375 21.73316406 -8.1446875 21.46632812 -8.734375 21.19140625 C-11.09311961 19.95103193 -13.123112 18.54054336 -15.25 16.9375 C-15.95640625 16.41027344 -16.6628125 15.88304687 -17.390625 15.33984375 C-17.92171875 14.89769531 -18.4528125 14.45554688 -19 14 C-19 13.67 -19 13.34 -19 13 C-14.05 12.67 -9.1 12.34 -4 12 C-2.68 8.04 -1.36 4.08 0 0 Z " fill="#F2C407" transform="translate(2034,140)"/>
<path d="M0 0 C2.74710511 4.12065766 3.63965531 8.23879359 5 13 C9.95 13.33 14.9 13.66 20 14 C13.7 20.3 13.7 20.3 10 23 C9.34 23 8.68 23 8 23 C8.30035156 23.83144531 8.60070313 24.66289063 8.91015625 25.51953125 C9.29042969 26.60621094 9.67070312 27.69289063 10.0625 28.8125 C10.44535156 29.89144531 10.82820313 30.97039062 11.22265625 32.08203125 C12 35 12 35 11 38 C10.33613281 37.47148438 9.67226562 36.94296875 8.98828125 36.3984375 C8.10527344 35.73070312 7.22226563 35.06296875 6.3125 34.375 C5.44238281 33.70210937 4.57226562 33.02921875 3.67578125 32.3359375 C1.09336235 30.69165624 1.09336235 30.69165624 -1.5625 31.59375 C-3.9573271 32.97538102 -6.13257898 34.42540056 -8.3125 36.125 C-9.00988281 36.66382813 -9.70726563 37.20265625 -10.42578125 37.7578125 C-10.94527344 38.16773438 -11.46476562 38.57765625 -12 39 C-11.86722656 38.34773438 -11.73445313 37.69546875 -11.59765625 37.0234375 C-11.33275391 35.71246094 -11.33275391 35.71246094 -11.0625 34.375 C-10.88847656 33.51648438 -10.71445313 32.65796875 -10.53515625 31.7734375 C-9.97226737 28.85627618 -9.47724787 25.9322797 -9 23 C-9.7940625 22.43410156 -10.588125 21.86820313 -11.40625 21.28515625 C-12.4271875 20.55167969 -13.448125 19.81820312 -14.5 19.0625 C-15.5209375 18.33160156 -16.541875 17.60070312 -17.59375 16.84765625 C-18.3878125 16.23792969 -19.181875 15.62820312 -20 15 C-20 14.67 -20 14.34 -20 14 C-14.72 14 -9.44 14 -4 14 C-3.67 11.69 -3.34 9.38 -3 7 C-2.16522732 4.54758493 -1.10440837 2.35287 0 0 Z " fill="#F3C407" transform="translate(2225,88)"/>
<path d="M0 0 C3.60052794 3.60052794 3.86739908 9.16070514 5 14 C9.95 14 14.9 14 20 14 C13.7 20.3 13.7 20.3 10 23 C9.34 23 8.68 23 8 23 C8.41572266 23.99580078 8.41572266 23.99580078 8.83984375 25.01171875 C9.20207031 25.89472656 9.56429687 26.77773437 9.9375 27.6875 C10.29714844 28.55761719 10.65679688 29.42773438 11.02734375 30.32421875 C11.9570312 32.88179265 12.54162625 35.3221323 13 38 C9.50219052 36.46096383 6.73524139 34.30911521 3.78125 31.92578125 C2.04888664 30.82886331 2.04888664 30.82886331 0.078125 31.1328125 C-2.57220327 32.23877655 -4.51927797 33.75823954 -6.75 35.5625 C-7.54921875 36.20316406 -8.3484375 36.84382813 -9.171875 37.50390625 C-9.77515625 37.99761719 -10.3784375 38.49132812 -11 39 C-12.33303504 35.00089487 -11.10536038 33.14361957 -9.59375 29.3515625 C-8.85545035 26.42750732 -8.97905827 24.84048677 -10 22 C-12.04412912 19.93841368 -12.04412912 19.93841368 -14.5625 18.25 C-16.05208213 17.18103311 -17.53430529 16.10149178 -19 15 C-19 14.67 -19 14.34 -19 14 C-14.05 14 -9.1 14 -4 14 C-3.71125 12.618125 -3.4225 11.23625 -3.125 9.8125 C-2.36695066 6.3796194 -1.45231137 3.21583233 0 0 Z " fill="#F5C605" transform="translate(2085,229)"/>
<path d="M0 0 C2 1 2 1 2.8515625 3.1796875 C3.10679687 4.06914062 3.36203125 4.95859375 3.625 5.875 C3.88539063 6.75929687 4.14578125 7.64359375 4.4140625 8.5546875 C5 11 5 11 5 14 C9.95 14 14.9 14 20 14 C15 19 15 19 12.125 20.875 C11.42375 21.57625 10.7225 22.2775 10 23 C9.9434891 26.36852515 9.9434891 26.36852515 11 30 C11.26296875 31.10408203 11.26296875 31.10408203 11.53125 32.23046875 C11.99567371 34.15987606 12.49495409 36.08082555 13 38 C9.50219052 36.46096383 6.73524139 34.30911521 3.78125 31.92578125 C2.04354771 30.82134531 2.04354771 30.82134531 0.046875 31.1640625 C-2.38184954 32.15594619 -4.18617693 33.4458386 -6.25 35.0625 C-6.95640625 35.61035156 -7.6628125 36.15820312 -8.390625 36.72265625 C-9.18726562 37.35494141 -9.18726562 37.35494141 -10 38 C-10.66 37.67 -11.32 37.34 -12 37 C-11.566875 35.73542969 -11.566875 35.73542969 -11.125 34.4453125 C-10.75375 33.34960938 -10.3825 32.25390625 -10 31.125 C-9.62875 30.03445313 -9.2575 28.94390625 -8.875 27.8203125 C-7.901228 25.17379146 -7.901228 25.17379146 -8 23 C-9.78513689 21.5829027 -11.62901835 20.23915516 -13.5 18.9375 C-15.34867345 17.64669644 -17.18637885 16.33960653 -19 15 C-19 14.67 -19 14.34 -19 14 C-14.05 14 -9.1 14 -4 14 C-3.71125 12.618125 -3.4225 11.23625 -3.125 9.8125 C-2.36695066 6.3796194 -1.45231137 3.21583233 0 0 Z " fill="#F5C605" transform="translate(2187,229)"/>
<path d="M0 0 C2.18614424 2.18614424 2.68256535 3.53879949 3.625 6.4375 C4.01558594 7.61119141 4.01558594 7.61119141 4.4140625 8.80859375 C5 11 5 11 5 14 C9.95 14 14.9 14 20 14 C16.12038353 17.87961647 13.43416733 20.2157554 9 23 C9.2165625 23.67546875 9.433125 24.3509375 9.65625 25.046875 C9.9346875 25.93890625 10.213125 26.8309375 10.5 27.75 C10.7784375 28.63171875 11.056875 29.5134375 11.34375 30.421875 C12 33 12 33 12 37 C7.79028725 34.97099431 3.94567303 32.49892625 0 30 C-5.445 33.96 -5.445 33.96 -11 38 C-12.57159226 34.85681547 -11.04018399 32.07066611 -10.0625 28.875 C-9.86720703 28.21628906 -9.67191406 27.55757812 -9.47070312 26.87890625 C-8.98695014 25.25066448 -8.49430925 23.62506818 -8 22 C-8.87398437 21.58427734 -8.87398437 21.58427734 -9.765625 21.16015625 C-11.90110897 20.05134726 -13.79545138 18.83658929 -15.75 17.4375 C-16.36359375 17.00308594 -16.9771875 16.56867188 -17.609375 16.12109375 C-18.06828125 15.75113281 -18.5271875 15.38117188 -19 15 C-19 14.67 -19 14.34 -19 14 C-14.05 14 -9.1 14 -4 14 C-3.525625 11.875625 -3.05125 9.75125 -2.5625 7.5625 C-1.125 1.125 -1.125 1.125 0 0 Z " fill="#F6C605" transform="translate(2048,192)"/>
<path d="M0 0 C0.66 0 1.32 0 2 0 C3.32 4.29 4.64 8.58 6 13 C12.93 13.495 12.93 13.495 20 14 C16.83047153 17.26008643 13.60062011 20.22237877 10 23 C10.22816406 23.83144531 10.45632812 24.66289063 10.69140625 25.51953125 C10.97886719 26.60621094 11.26632813 27.69289063 11.5625 28.8125 C11.85253906 29.89144531 12.14257812 30.97039062 12.44140625 32.08203125 C13 35 13 35 12 38 C8.7 35.36 5.4 32.72 2 30 C-1.13782964 31.56891482 -3.50839252 33.02310093 -6.25 35.125 C-6.95640625 35.66382813 -7.6628125 36.20265625 -8.390625 36.7578125 C-8.92171875 37.16773438 -9.4528125 37.57765625 -10 38 C-10.66 37.67 -11.32 37.34 -12 37 C-11.68804688 36.18015625 -11.37609375 35.3603125 -11.0546875 34.515625 C-10.66539062 33.43796875 -10.27609375 32.3603125 -9.875 31.25 C-9.28332031 29.64898437 -9.28332031 29.64898437 -8.6796875 28.015625 C-7.77518621 25.12495126 -7.77518621 25.12495126 -8.625 22.80859375 C-10.24378636 20.67933782 -11.9327446 19.34079274 -14.125 17.8125 C-15.43076917 16.89474409 -16.72673876 15.96234861 -18 15 C-18 14.67 -18 14.34 -18 14 C-13.38 14 -8.76 14 -4 14 C-3.525625 12.246875 -3.05125 10.49375 -2.5625 8.6875 C-1.77029018 5.75976807 -0.95928532 2.87785595 0 0 Z " fill="#F5C605" transform="translate(2084,51)"/>
<path d="M0 0 C0.66 0 1.32 0 2 0 C2.50961846 1.39235043 3.00724909 2.78909118 3.5 4.1875 C3.7784375 4.96480469 4.056875 5.74210938 4.34375 6.54296875 C5 9 5 9 5 14 C9.95 14 14.9 14 20 14 C16.68908998 17.31091002 13.65992062 20.17663266 10 23 C10.2165625 23.75925781 10.433125 24.51851562 10.65625 25.30078125 C10.9346875 26.29464844 11.213125 27.28851563 11.5 28.3125 C11.7784375 29.29863281 12.056875 30.28476563 12.34375 31.30078125 C13 34 13 34 13 37 C8.40693504 35.5140084 5.56430755 33.14985318 2 30 C-1.10742423 31.46818668 -3.90471739 33.20025 -6.75 35.125 C-7.54921875 35.66382813 -8.3484375 36.20265625 -9.171875 36.7578125 C-9.77515625 37.16773438 -10.3784375 37.57765625 -11 38 C-10.86722656 37.41992188 -10.73445313 36.83984375 -10.59765625 36.2421875 C-10.33275391 35.07042969 -10.33275391 35.07042969 -10.0625 33.875 C-9.88847656 33.10929687 -9.71445313 32.34359375 -9.53515625 31.5546875 C-8.94019145 28.71449055 -8.46084848 25.86473381 -8 23 C-8.721875 22.43410156 -9.44375 21.86820313 -10.1875 21.28515625 C-11.115625 20.55167969 -12.04375 19.81820312 -13 19.0625 C-13.928125 18.33160156 -14.85625 17.60070312 -15.8125 16.84765625 C-16.534375 16.23792969 -17.25625 15.62820312 -18 15 C-18 14.67 -18 14.34 -18 14 C-13.38 13.67 -8.76 13.34 -4 13 C-2.68 8.71 -1.36 4.42 0 0 Z " fill="#F6C605" transform="translate(2224,192)"/>
</svg>
</div>
</div>

<div id="white_overlay" style="background-color: white; opacity: 0; transition: opacity 1s; position: absolute; left: 0; right: 0; bottom: 0; top: 0; z-index: 1;">
</div>
<div id="black_overlay" style="background-color: black; opacity: 0; transition: opacity 1s; position: absolute; left: 0; right: 0; bottom: 0; top: 0; z-index: 1;">
</div>

</div>
<div id="blue_strip" style="background-color: var(--eurostat-blue); transition: left 1s, right 1s; margin: 0; padding: 0; border-radius: 20vw 0 0 0; z-index: 2; position: absolute; right: -100vw; bottom: 0;">
  <div id="footer" style="text-align: right; line-height: 130%; padding: 0; margin: 1vw 1vw 1vw 3vw; bottom: 0; right: 0;">
  </div>
</div>

<div id="yellow_strip" style="background-color: var(--eurostat-yellow); transition: left 1s, right 1s; margin: 0; padding: 0; z-index: 2; position: absolute; left: 0; top: 20vh; width: 9vw; height: 1vh;">
  </div>
</div>
`;

function insertCss(css) {
  const style = document.createElement('style');
  style.type = 'text/css';
  style.innerHTML = css;
  document.head.appendChild(style);
}

function insertDecoration() {
  if ( window.location.search.match( /print-pdf/gi ) ) {
    const backgrounds = document.getElementsByClassName('slide-background');
    for (let i = 0; i < backgrounds.length; i++) {
      backgrounds[i].insertAdjacentHTML("afterbegin", decoration_elements);
    };
  } else {
    // for viewing slides
    const reveal_div = document.querySelectorAll('div.reveal');
    // TODO better do this loop with "forEach"
    for (let i = 0; i < reveal_div.length; i++) {
      reveal_div[i].insertAdjacentHTML("afterbegin", decoration_elements);
    };
    //$('#decoration').remove(); // without this the fadeIn/fadeOut below does not work. why is this necessary?
  };
  addDecorations();
}

Reveal.on( 'ready', event => {
  insertCss(black_css);
  insertCss(monokai_css);
  insertCss(eurostat_css);
  insertDecoration();

  /* set events only after reveal is ready */
  Reveal.on( 'slidechanged', event => {
    if (overview_shown == false)
    {
      log("slide changed");
      addDecorations();
    }
  });
  Reveal.on( 'overviewshown', event => {
    overview_shown = true;
    removeDecorations();
  });
  Reveal.on( 'overviewhidden', event => {
    overview_shown = false;
    addDecorations();
  });
} );


var overview_shown = false;
function getOpacity(data_state) {
  var opacity = 0.8;
  for (let i = 0; i < 11; i++) {
    if (data_state.includes(i)) { opacity = i/10; log("opacity set to " + opacity)}
  };
  return opacity
};
function addDecorations() {
  log("set decorations")
  let root = document.documentElement;


  var currentSlide = Reveal.getCurrentSlide();
  if (currentSlide.contains(currentSlide.querySelector('footer')))
  {
    document.getElementById("footer").innerHTML = currentSlide.querySelector('footer').innerHTML;
    document.getElementById("blue_strip").style.right = 0;
    log("footer (and blue_strip)");
  } else {
    document.getElementById("blue_strip").style.right = "-" + document.getElementById("blue_strip").offsetWidth + "px";
    log("no footer");
  };
  if ( currentSlide.getAttribute('data-state') )
  {
    var data_state = currentSlide.getAttribute('data-state')
    var opacity = getOpacity(data_state);
    log("DS: " + data_state)
    // pre-set slide designs

    // standard
    if ( data_state.includes("standard"))
    {
      data_state += " logo white_overlay yellow_strip";
    };

    // about
    if ( data_state.includes("about"))
    {
      data_state += " logo white_overlay";
    };

    // title
    if ( data_state.includes("title"))
    {
      data_state += "  blue_overlay";
    };

    // individual elements

    // white overlay
    if ( data_state.includes("white_overlay"))
    {
      document.getElementById("white_overlay").style.opacity = opacity;
      document.getElementById("white_overlay").style.transform = "translateY(0)";
      currentSlide.classList.add("has-light-background");
      root.style.setProperty("--link-color", "var(--eurostat-blue)");
      root.style.setProperty("--link-color-hover", "var(--eurostat-yellow)");
      log("white overlay");
    } else {
      document.getElementById("white_overlay").style.opacity = 0;
      log("no white overlay");
    };

    // black overlay
    if ( data_state.includes("black_overlay"))
    {
      document.getElementById("black_overlay").style.opacity = opacity;
      document.getElementById("black_overlay").style.transform = "translateY(0)";
      currentSlide.classList.remove("has-light-background");
      root.style.setProperty("--link-color", "var(--eurostat-yellow)");
      root.style.setProperty("--link-color-hover", "var(--eurostat-blue)");
      log("black overlay");
    } else {
      document.getElementById("black_overlay").style.opacity = 0;
      log("no black overlay");
    };

    // yellow strip
    if ( data_state.includes("yellow_strip"))
    {
      document.getElementById("yellow_strip").style.left = "0";
      log("yellew strip");
    } else {
      document.getElementById("yellow_strip").style.left = "-9vw";
      log("no yellow strip");
    };

    // logo
    if ( data_state.includes("logo"))
    {
      document.getElementById("logo_color").style.left = 2 + "vw";
      log("logo");
    } else {
      document.getElementById("logo_color").style.left = -12 + "vw";
      log("no logo");
    };

    // clear the background so that the overlays don't interfere
    // with underlying iframe
    if ( data_state.includes("clear_background"))
    {
      document.getElementById("white_overlay").style.transform = "translateY(100vh)";
      document.getElementById("black_overlay").style.transform = "translateY(100vh)";
    };
  }
  else
  {
    log("nothing special")
  };
};

function removeDecorations() {
  log("removeDecorations")
  document.getElementById("white_overlay").style.opacity = 0;
  document.getElementById("black_overlay").style.opacity = 0;
  document.getElementById("logo_color").style.left = -12 + "vw";
  document.getElementById("blue_strip").style.right = "-" + document.getElementById("blue_strip").offsetWidth + "px";
};

}
