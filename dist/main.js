/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css":
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `* {
  box-sizing: border-box;
}
:root {
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
  color: #263630;
  background: #f5f5f1;
}
body {
  margin: 0;
}
button,
input,
select {
  font: inherit;
}
button {
  cursor: pointer;
}
button:focus-visible,
input:focus-visible,
select:focus-visible,
[tabindex]:focus-visible {
  outline: 3px solid #d5a34c;
  outline-offset: 2px;
}
.container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.content {
  flex: 1;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  grid-template-rows: auto 1fr;
}
.menu-items {
  grid-row: 1 / 3;
  background: #e9eee9;
  padding: 32px 22px;
  border-right: 1px solid #d7e0d8;
}
.menu-items > h3 {
  margin: 0 0 32px;
  font-size: 1.35rem;
  letter-spacing: -0.03em;
}
.all-projects,
.today-projects,
.project-list > div {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 5px 0;
}
.menu-items input[type="color"] {
  flex: none;
  width: 26px;
  height: 26px;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
}
.menu-items p,
.project-list span {
  margin: 0;
  padding: 9px 12px;
  border-radius: 7px;
  flex: 1;
  cursor: pointer;
  overflow-wrap: anywhere;
}
.menu-items p:hover,
.project-list span:hover {
  background: #dce6dd;
}
.menu-items p[style*="background"],
.project-list span[style*="background"] {
  color: white;
}
.projects {
  margin-top: 36px;
}
.projects h3 {
  margin: 0 0 12px;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #61746a;
}
.add-icon-small,
.reset-projects button {
  background: transparent;
  border: 0;
  color: #405f50;
  padding: 9px 0;
  font-weight: 600;
}
.reset-projects {
  margin-top: 24px;
  border-top: 1px solid #ccd9ce;
  padding-top: 12px;
}
.reset-projects button {
  color: #7a514d;
  font-size: 0.85rem;
}
.project-view {
  padding: 34px clamp(24px, 5vw, 68px);
  min-height: 145px;
  display: flex;
  align-items: end;
}
.project-view h1 {
  margin: 0;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  color: #fff;
  text-shadow: 0 1px 4px #0009;
  overflow-wrap: anywhere;
}
.todo-list {
  padding: 32px clamp(24px, 5vw, 68px) 48px;
  min-width: 0;
}
.nav-title,
.Todo-list > div {
  display: grid;
  grid-template-columns: 25px minmax(130px, 2fr) minmax(90px, 1fr) minmax(
      85px,
      0.8fr
    ) minmax(100px, 1fr) 32px 32px;
  align-items: center;
  gap: 10px;
}
.nav-title {
  padding: 0 16px 12px;
  color: #6e7f74;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
}
.nav-title span:first-child {
  grid-column: 2;
}
.Todo-list {
  display: grid;
  gap: 8px;
}
.Todo-list > div {
  background: white;
  border: 1px solid #e0e7e0;
  border-radius: 10px;
  padding: 14px 16px;
  min-height: 60px;
}
.Todo-list > div > label {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.Todo-list > div > span {
  font-size: 0.86rem;
  overflow-wrap: anywhere;
}
.Todo-list > div > span:nth-child(4),
.Todo-list > div > span:nth-child(5) {
  border-radius: 5px;
  padding: 5px 7px;
  width: fit-content;
}
.Todo-list > div > span[style*="background"] {
  color: white;
}
.Todo-list img {
  width: 22px;
  height: 22px;
  object-fit: contain;
  cursor: pointer;
}
.myCheckbox {
  width: 18px;
  height: 18px;
  accent-color: #405f50;
  cursor: pointer;
}
.add-icon-large,
dialog button {
  border: 0;
  border-radius: 8px;
  background: #405f50;
  color: white;
  padding: 11px 17px;
  font-weight: 650;
}
.add-icon-large {
  margin-top: 22px;
}
.add-icon-large:hover,
dialog button:hover {
  background: #2f4b3e;
}
dialog {
  position: fixed;
  margin: auto;
  width: min(420px, calc(100% - 32px));
  border: 1px solid #dce5dd;
  border-radius: 14px;
  box-shadow: 0 16px 60px #26363033;
  padding: 28px;
  color: #263630;
}
dialog form {
  display: grid;
  gap: 15px;
}
dialog legend {
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 6px;
}
dialog form > div:not(.button) {
  display: grid;
  gap: 6px;
}
dialog label {
  font-size: 0.85rem;
  font-weight: 600;
}
dialog input,
dialog select {
  width: 100%;
  border: 1px solid #cbd8ce;
  border-radius: 7px;
  padding: 10px;
  background: white;
  color: inherit;
}
dialog .button {
  margin-top: 5px;
}
footer {
  background: #e9eee9;
  color: #61746a;
  padding: 16px 24px;
  font-size: 0.8rem;
  text-align: center;
  border-top: 1px solid #d7e0d8;
}
@media (max-width: 700px) {
  .content {
    display: block;
  }
  .menu-items {
    padding: 20px;
    border-right: 0;
  }
  .menu-items > h3 {
    margin-bottom: 16px;
  }
  .projects {
    margin-top: 20px;
  }
  .project-view {
    min-height: 100px;
    padding: 24px;
  }
  .todo-list {
    padding: 24px 16px 36px;
  }
  .nav-title {
    display: none;
  }
  .Todo-list > div {
    grid-template-columns: 24px minmax(0, 1fr) 32px 32px;
    gap: 8px;
  }
  .Todo-list > div > label {
    grid-column: 2;
  }
  .Todo-list > div > span {
    grid-row: 2;
  }
  .Todo-list > div > span:nth-child(3) {
    grid-column: 2;
  }
  .Todo-list > div > span:nth-child(4) {
    grid-column: 3;
    grid-row: 3;
  }
  .Todo-list > div > span:nth-child(5) {
    grid-column: 2;
    grid-row: 3;
  }
  .Todo-list > div > div:nth-child(6) {
    grid-column: 3;
    grid-row: 1;
  }
  .Todo-list > div > div:nth-child(7) {
    grid-column: 4;
    grid-row: 1;
  }
}
`, "",{"version":3,"sources":["webpack://./src/style.css"],"names":[],"mappings":"AAAA;EACE,sBAAsB;AACxB;AACA;EACE;;;cAGY;EACZ,cAAc;EACd,mBAAmB;AACrB;AACA;EACE,SAAS;AACX;AACA;;;EAGE,aAAa;AACf;AACA;EACE,eAAe;AACjB;AACA;;;;EAIE,0BAA0B;EAC1B,mBAAmB;AACrB;AACA;EACE,iBAAiB;EACjB,aAAa;EACb,sBAAsB;AACxB;AACA;EACE,OAAO;EACP,aAAa;EACb,2CAA2C;EAC3C,4BAA4B;AAC9B;AACA;EACE,eAAe;EACf,mBAAmB;EACnB,kBAAkB;EAClB,+BAA+B;AACjC;AACA;EACE,gBAAgB;EAChB,kBAAkB;EAClB,uBAAuB;AACzB;AACA;;;EAGE,aAAa;EACb,mBAAmB;EACnB,SAAS;EACT,aAAa;AACf;AACA;EACE,UAAU;EACV,WAAW;EACX,YAAY;EACZ,SAAS;EACT,UAAU;EACV,uBAAuB;EACvB,eAAe;AACjB;AACA;;EAEE,SAAS;EACT,iBAAiB;EACjB,kBAAkB;EAClB,OAAO;EACP,eAAe;EACf,uBAAuB;AACzB;AACA;;EAEE,mBAAmB;AACrB;AACA;;EAEE,YAAY;AACd;AACA;EACE,gBAAgB;AAClB;AACA;EACE,gBAAgB;EAChB,kBAAkB;EAClB,yBAAyB;EACzB,qBAAqB;EACrB,cAAc;AAChB;AACA;;EAEE,uBAAuB;EACvB,SAAS;EACT,cAAc;EACd,cAAc;EACd,gBAAgB;AAClB;AACA;EACE,gBAAgB;EAChB,6BAA6B;EAC7B,iBAAiB;AACnB;AACA;EACE,cAAc;EACd,kBAAkB;AACpB;AACA;EACE,oCAAoC;EACpC,iBAAiB;EACjB,aAAa;EACb,gBAAgB;AAClB;AACA;EACE,SAAS;EACT,qCAAqC;EACrC,WAAW;EACX,4BAA4B;EAC5B,uBAAuB;AACzB;AACA;EACE,yCAAyC;EACzC,YAAY;AACd;AACA;;EAEE,aAAa;EACb;;;kCAGgC;EAChC,mBAAmB;EACnB,SAAS;AACX;AACA;EACE,oBAAoB;EACpB,cAAc;EACd,kBAAkB;EAClB,yBAAyB;EACzB,sBAAsB;EACtB,gBAAgB;AAClB;AACA;EACE,cAAc;AAChB;AACA;EACE,aAAa;EACb,QAAQ;AACV;AACA;EACE,iBAAiB;EACjB,yBAAyB;EACzB,mBAAmB;EACnB,kBAAkB;EAClB,gBAAgB;AAClB;AACA;EACE,gBAAgB;EAChB,uBAAuB;AACzB;AACA;EACE,kBAAkB;EAClB,uBAAuB;AACzB;AACA;;EAEE,kBAAkB;EAClB,gBAAgB;EAChB,kBAAkB;AACpB;AACA;EACE,YAAY;AACd;AACA;EACE,WAAW;EACX,YAAY;EACZ,mBAAmB;EACnB,eAAe;AACjB;AACA;EACE,WAAW;EACX,YAAY;EACZ,qBAAqB;EACrB,eAAe;AACjB;AACA;;EAEE,SAAS;EACT,kBAAkB;EAClB,mBAAmB;EACnB,YAAY;EACZ,kBAAkB;EAClB,gBAAgB;AAClB;AACA;EACE,gBAAgB;AAClB;AACA;;EAEE,mBAAmB;AACrB;AACA;EACE,eAAe;EACf,YAAY;EACZ,oCAAoC;EACpC,yBAAyB;EACzB,mBAAmB;EACnB,iCAAiC;EACjC,aAAa;EACb,cAAc;AAChB;AACA;EACE,aAAa;EACb,SAAS;AACX;AACA;EACE,iBAAiB;EACjB,gBAAgB;EAChB,kBAAkB;AACpB;AACA;EACE,aAAa;EACb,QAAQ;AACV;AACA;EACE,kBAAkB;EAClB,gBAAgB;AAClB;AACA;;EAEE,WAAW;EACX,yBAAyB;EACzB,kBAAkB;EAClB,aAAa;EACb,iBAAiB;EACjB,cAAc;AAChB;AACA;EACE,eAAe;AACjB;AACA;EACE,mBAAmB;EACnB,cAAc;EACd,kBAAkB;EAClB,iBAAiB;EACjB,kBAAkB;EAClB,6BAA6B;AAC/B;AACA;EACE;IACE,cAAc;EAChB;EACA;IACE,aAAa;IACb,eAAe;EACjB;EACA;IACE,mBAAmB;EACrB;EACA;IACE,gBAAgB;EAClB;EACA;IACE,iBAAiB;IACjB,aAAa;EACf;EACA;IACE,uBAAuB;EACzB;EACA;IACE,aAAa;EACf;EACA;IACE,oDAAoD;IACpD,QAAQ;EACV;EACA;IACE,cAAc;EAChB;EACA;IACE,WAAW;EACb;EACA;IACE,cAAc;EAChB;EACA;IACE,cAAc;IACd,WAAW;EACb;EACA;IACE,cAAc;IACd,WAAW;EACb;EACA;IACE,cAAc;IACd,WAAW;EACb;EACA;IACE,cAAc;IACd,WAAW;EACb;AACF","sourcesContent":["* {\n  box-sizing: border-box;\n}\n:root {\n  font-family:\n    system-ui,\n    -apple-system,\n    sans-serif;\n  color: #263630;\n  background: #f5f5f1;\n}\nbody {\n  margin: 0;\n}\nbutton,\ninput,\nselect {\n  font: inherit;\n}\nbutton {\n  cursor: pointer;\n}\nbutton:focus-visible,\ninput:focus-visible,\nselect:focus-visible,\n[tabindex]:focus-visible {\n  outline: 3px solid #d5a34c;\n  outline-offset: 2px;\n}\n.container {\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n}\n.content {\n  flex: 1;\n  display: grid;\n  grid-template-columns: 260px minmax(0, 1fr);\n  grid-template-rows: auto 1fr;\n}\n.menu-items {\n  grid-row: 1 / 3;\n  background: #e9eee9;\n  padding: 32px 22px;\n  border-right: 1px solid #d7e0d8;\n}\n.menu-items > h3 {\n  margin: 0 0 32px;\n  font-size: 1.35rem;\n  letter-spacing: -0.03em;\n}\n.all-projects,\n.today-projects,\n.project-list > div {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 5px 0;\n}\n.menu-items input[type=\"color\"] {\n  flex: none;\n  width: 26px;\n  height: 26px;\n  border: 0;\n  padding: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.menu-items p,\n.project-list span {\n  margin: 0;\n  padding: 9px 12px;\n  border-radius: 7px;\n  flex: 1;\n  cursor: pointer;\n  overflow-wrap: anywhere;\n}\n.menu-items p:hover,\n.project-list span:hover {\n  background: #dce6dd;\n}\n.menu-items p[style*=\"background\"],\n.project-list span[style*=\"background\"] {\n  color: white;\n}\n.projects {\n  margin-top: 36px;\n}\n.projects h3 {\n  margin: 0 0 12px;\n  font-size: 0.78rem;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: #61746a;\n}\n.add-icon-small,\n.reset-projects button {\n  background: transparent;\n  border: 0;\n  color: #405f50;\n  padding: 9px 0;\n  font-weight: 600;\n}\n.reset-projects {\n  margin-top: 24px;\n  border-top: 1px solid #ccd9ce;\n  padding-top: 12px;\n}\n.reset-projects button {\n  color: #7a514d;\n  font-size: 0.85rem;\n}\n.project-view {\n  padding: 34px clamp(24px, 5vw, 68px);\n  min-height: 145px;\n  display: flex;\n  align-items: end;\n}\n.project-view h1 {\n  margin: 0;\n  font-size: clamp(1.8rem, 4vw, 2.6rem);\n  color: #fff;\n  text-shadow: 0 1px 4px #0009;\n  overflow-wrap: anywhere;\n}\n.todo-list {\n  padding: 32px clamp(24px, 5vw, 68px) 48px;\n  min-width: 0;\n}\n.nav-title,\n.Todo-list > div {\n  display: grid;\n  grid-template-columns: 25px minmax(130px, 2fr) minmax(90px, 1fr) minmax(\n      85px,\n      0.8fr\n    ) minmax(100px, 1fr) 32px 32px;\n  align-items: center;\n  gap: 10px;\n}\n.nav-title {\n  padding: 0 16px 12px;\n  color: #6e7f74;\n  font-size: 0.75rem;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  font-weight: 700;\n}\n.nav-title span:first-child {\n  grid-column: 2;\n}\n.Todo-list {\n  display: grid;\n  gap: 8px;\n}\n.Todo-list > div {\n  background: white;\n  border: 1px solid #e0e7e0;\n  border-radius: 10px;\n  padding: 14px 16px;\n  min-height: 60px;\n}\n.Todo-list > div > label {\n  font-weight: 600;\n  overflow-wrap: anywhere;\n}\n.Todo-list > div > span {\n  font-size: 0.86rem;\n  overflow-wrap: anywhere;\n}\n.Todo-list > div > span:nth-child(4),\n.Todo-list > div > span:nth-child(5) {\n  border-radius: 5px;\n  padding: 5px 7px;\n  width: fit-content;\n}\n.Todo-list > div > span[style*=\"background\"] {\n  color: white;\n}\n.Todo-list img {\n  width: 22px;\n  height: 22px;\n  object-fit: contain;\n  cursor: pointer;\n}\n.myCheckbox {\n  width: 18px;\n  height: 18px;\n  accent-color: #405f50;\n  cursor: pointer;\n}\n.add-icon-large,\ndialog button {\n  border: 0;\n  border-radius: 8px;\n  background: #405f50;\n  color: white;\n  padding: 11px 17px;\n  font-weight: 650;\n}\n.add-icon-large {\n  margin-top: 22px;\n}\n.add-icon-large:hover,\ndialog button:hover {\n  background: #2f4b3e;\n}\ndialog {\n  position: fixed;\n  margin: auto;\n  width: min(420px, calc(100% - 32px));\n  border: 1px solid #dce5dd;\n  border-radius: 14px;\n  box-shadow: 0 16px 60px #26363033;\n  padding: 28px;\n  color: #263630;\n}\ndialog form {\n  display: grid;\n  gap: 15px;\n}\ndialog legend {\n  font-size: 1.4rem;\n  font-weight: 700;\n  margin-bottom: 6px;\n}\ndialog form > div:not(.button) {\n  display: grid;\n  gap: 6px;\n}\ndialog label {\n  font-size: 0.85rem;\n  font-weight: 600;\n}\ndialog input,\ndialog select {\n  width: 100%;\n  border: 1px solid #cbd8ce;\n  border-radius: 7px;\n  padding: 10px;\n  background: white;\n  color: inherit;\n}\ndialog .button {\n  margin-top: 5px;\n}\nfooter {\n  background: #e9eee9;\n  color: #61746a;\n  padding: 16px 24px;\n  font-size: 0.8rem;\n  text-align: center;\n  border-top: 1px solid #d7e0d8;\n}\n@media (max-width: 700px) {\n  .content {\n    display: block;\n  }\n  .menu-items {\n    padding: 20px;\n    border-right: 0;\n  }\n  .menu-items > h3 {\n    margin-bottom: 16px;\n  }\n  .projects {\n    margin-top: 20px;\n  }\n  .project-view {\n    min-height: 100px;\n    padding: 24px;\n  }\n  .todo-list {\n    padding: 24px 16px 36px;\n  }\n  .nav-title {\n    display: none;\n  }\n  .Todo-list > div {\n    grid-template-columns: 24px minmax(0, 1fr) 32px 32px;\n    gap: 8px;\n  }\n  .Todo-list > div > label {\n    grid-column: 2;\n  }\n  .Todo-list > div > span {\n    grid-row: 2;\n  }\n  .Todo-list > div > span:nth-child(3) {\n    grid-column: 2;\n  }\n  .Todo-list > div > span:nth-child(4) {\n    grid-column: 3;\n    grid-row: 3;\n  }\n  .Todo-list > div > span:nth-child(5) {\n    grid-column: 2;\n    grid-row: 3;\n  }\n  .Todo-list > div > div:nth-child(6) {\n    grid-column: 3;\n    grid-row: 1;\n  }\n  .Todo-list > div > div:nth-child(7) {\n    grid-column: 4;\n    grid-row: 1;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js":
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
/***/ ((module) => {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ }),

/***/ "./src/style.css":
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ "./node_modules/css-loader/dist/cjs.js!./src/style.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }),

/***/ "./src/DOM.js":
/*!********************!*\
  !*** ./src/DOM.js ***!
  \********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addProListToSelBox: () => (/* binding */ addProListToSelBox),
/* harmony export */   addProListToSelBox2: () => (/* binding */ addProListToSelBox2),
/* harmony export */   addProjectDom: () => (/* binding */ addProjectDom),
/* harmony export */   addTodoDom: () => (/* binding */ addTodoDom),
/* harmony export */   changeColorForAllAndTodayProject: () => (/* binding */ changeColorForAllAndTodayProject),
/* harmony export */   changeHeaderTextToAll: () => (/* binding */ changeHeaderTextToAll),
/* harmony export */   changeProjectBackground: () => (/* binding */ changeProjectBackground),
/* harmony export */   changeProjectViewColor: () => (/* binding */ changeProjectViewColor),
/* harmony export */   checkClickedInputAndProjectView: () => (/* binding */ checkClickedInputAndProjectView),
/* harmony export */   checkDialogOpenOrClose: () => (/* binding */ checkDialogOpenOrClose),
/* harmony export */   checkProjectMatches: () => (/* binding */ checkProjectMatches),
/* harmony export */   checkProjectMatches2: () => (/* binding */ checkProjectMatches2),
/* harmony export */   closeProjectDialog: () => (/* binding */ closeProjectDialog),
/* harmony export */   closeTodoDialog: () => (/* binding */ closeTodoDialog),
/* harmony export */   getAllRelatedProjectIndex: () => (/* binding */ getAllRelatedProjectIndex),
/* harmony export */   getClickedCheckbox: () => (/* binding */ getClickedCheckbox),
/* harmony export */   getClickedProjectIndex: () => (/* binding */ getClickedProjectIndex),
/* harmony export */   getDialogValues: () => (/* binding */ getDialogValues),
/* harmony export */   getProjectColor: () => (/* binding */ getProjectColor),
/* harmony export */   getProjectName: () => (/* binding */ getProjectName),
/* harmony export */   getRemovedTodo: () => (/* binding */ getRemovedTodo),
/* harmony export */   getTodayProjectIndex: () => (/* binding */ getTodayProjectIndex),
/* harmony export */   makeAction: () => (/* binding */ makeAction),
/* harmony export */   openTodoDialogForEditing: () => (/* binding */ openTodoDialogForEditing),
/* harmony export */   putAllProjectsToDOM: () => (/* binding */ putAllProjectsToDOM),
/* harmony export */   removeAllProjectsAndTodoFromDOM: () => (/* binding */ removeAllProjectsAndTodoFromDOM),
/* harmony export */   removeTodoFromDOM: () => (/* binding */ removeTodoFromDOM),
/* harmony export */   setNewIndex: () => (/* binding */ setNewIndex),
/* harmony export */   setNewIndexTodo: () => (/* binding */ setNewIndexTodo),
/* harmony export */   setProjectViewColor: () => (/* binding */ setProjectViewColor),
/* harmony export */   updateArrayData: () => (/* binding */ updateArrayData),
/* harmony export */   updateDOM: () => (/* binding */ updateDOM)
/* harmony export */ });
/* harmony import */ var _projects_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./projects.js */ "./src/projects.js");
/* harmony import */ var _images_edit_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/edit.png */ "./src/images/edit.png");
/* harmony import */ var _images_remove_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/remove.png */ "./src/images/remove.png");
/* harmony import */ var _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Todo-list.js */ "./src/Todo-list.js");
/* harmony import */ var _local_storage_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./local-storage.js */ "./src/local-storage.js");






// DOM indexes link rendered project and task rows to their data arrays.
let projectCounter = 0;
let projectClicked = false;
let todoCounter = 0;
let previousProjSelected = "";
let todayDate;
//Retrieves the project name given while creating a new project
function getProjectName() {
  const projectInput = document.querySelector("#project-name");
  return projectInput;
}
//It gets the index of the todo item where the delete button is clicked
function getRemovedProject(e) {
  let clickedParentContainer = e.target.parentNode;
  let clickedParentContainerIndex =
    clickedParentContainer.parentNode.getAttribute("data-index");
  return clickedParentContainerIndex;
}

// function removeProjectFromDOM(index){
//     let selector= `.project-list>[data-index="${index}"]`;
//     let itemToRemove=document.querySelector(selector);
//     document.querySelector('.project-list').removeChild(itemToRemove);
// }

function setNewIndex() {
  projectCounter = 0;
  let myNodeList = document.querySelectorAll(".project-list>div");
  myNodeList.forEach((item) => {
    item.setAttribute("data-index", projectCounter);
    projectCounter += 1;
  });
}

function closeProjectDialog() {
  const projectDialog = document.querySelector("#my-dialog");
  document.querySelector("#my-form").reset();
  projectDialog.close();
}

function addProjectDom(color, projectName) {
  const projectContainer = document.querySelector(".project-list");
  const newProjectContainer = document.createElement("div");

  const newColorInput = document.createElement("INPUT");
  const newProjectName = document.createElement("span");

  newProjectContainer.setAttribute("data-index", `${projectCounter}`);
  newColorInput.setAttribute("type", "color");
  newColorInput.setAttribute("value", color);
  newColorInput.setAttribute("id", `color-input${projectCounter}`);
  newColorInput.setAttribute("class", "myColorInput");

  if (!_local_storage_js__WEBPACK_IMPORTED_MODULE_4__.loadingFromLS) {
    newProjectName.textContent = `${_projects_js__WEBPACK_IMPORTED_MODULE_0__.projectList[_projects_js__WEBPACK_IMPORTED_MODULE_0__.projectList.length - 1]}`;
  } else {
    newProjectName.textContent = `${projectName}`;
  }

  newProjectContainer.appendChild(newColorInput);
  newProjectContainer.appendChild(newProjectName);
  projectContainer.appendChild(newProjectContainer);

  projectCounter += 1;
}
//Finds the index of all todo items with the same project name
function getAllRelatedProjectIndex(e) {
  let relatedProjectList = [];
  let clickedProjectIndex = e.target.parentNode.getAttribute("data-index");
  let clickedProjectName = document.querySelector(
    `.project-list>[data-index="${clickedProjectIndex}"]>span`,
  ).textContent;
  document.querySelector(".project-view>h1").textContent = clickedProjectName;
  _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems.map((item, index) => {
    if (item.project === clickedProjectName) {
      relatedProjectList.push(index);
    }
  });
  return relatedProjectList;
}
//Adds all todo items into the DOM when all projects is clicked
// Render only the task indexes belonging to the selected view.
function putAllProjectsToDOM(myArray) {
  todoCounter = 0;
  projectClicked = true;
  document.querySelector(".Todo-list").innerHTML = "";
  myArray.forEach((item) => {
    addTodoDom(item);
  });
  projectClicked = false;
}
//Retrieves the index of all projects with the same date
function getTodayProjectIndex() {
  document.querySelector(".project-view>h1").textContent = "Today";

  let todayArrayIndex = [];
  var today = new Date();
  var dd = String(today.getDate()).padStart(2, "0");
  var mm = String(today.getMonth() + 1).padStart(2, "0");
  var yyyy = today.getFullYear();
  today = yyyy + "-" + mm + "-" + dd;
  todayDate = today;
  _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems.map((item, index) => {
    if (item.date === today) {
      todayArrayIndex.push(index);
    }
  });
  return todayArrayIndex;
}
//Clears all projects from the DOM
function removeAllProjectsAndTodoFromDOM() {
  document.querySelector(".Todo-list").innerHTML = "";
  document.querySelector(".project-list").innerHTML = "";
}

function changeHeaderTextToAll() {
  document.querySelector(".project-view>h1").textContent = "All";
}

function changeProjectBackground(e) {
  document
    .querySelectorAll(
      ".all-projects>p, .today-projects>p, .project-list>div>span",
    )
    .forEach((item) => (item.style.background = ""));
  const selected = e?.target || document.querySelector(".all-projects>p");
  selected.style.background = "#40534C";
}

function getClickedProjectIndex(e) {
  previousProjSelected = e.target.parentNode.getAttribute("data-index");
}
//Checks whether the input of the project name is the same as the currently opened project
function checkClickedInputAndProjectView(e) {
  if (
    e.target.parentNode.children[1].textContent ===
    document.querySelector(".project-view>h1").textContent
  ) {
    return true;
  }
}
//Used for changing the color of the project view same as the color selected by the currently selected project list color input
function changeProjectViewColor(e) {
  document.querySelector(".project-view").style.background = e.target.value;
}
//For loading the previously selected color from the local storage
function changeColorForAllAndTodayProject() {
  let colorArray = JSON.parse(localStorage.getItem("colorList"));
  document.querySelector("#all").value = colorArray[0];
  document.querySelector("#today").value = colorArray[1];
}

//Todo-list module DOM
//Adds the list of projects into the select box of the dialog used for creating a new project
function addProListToSelBox(projectList) {
  let select = document.querySelector("#todo-project");
  select.innerHTML = "";
  projectList.forEach((item) => {
    let option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });
}
//Retrieves the input given by the user from the dialog box
function getDialogValues() {
  let TodoObject = {};
  TodoObject.todoName = document.querySelector("#todo-name").value;
  TodoObject.date = document.querySelector("#todo-date").value;
  TodoObject.priority = document.querySelector("#todo-priority").value;
  TodoObject.status = document.querySelector("#todo-status").value;
  TodoObject.project = document.querySelector("#todo-project").value;
  return TodoObject;
}
//Closes the dialog for creating a new todo after the user fill and submit the add dialog box
function closeTodoDialog() {
  const TodoDialog = document.querySelector("#my-dialog2");
  document.querySelector("#my-form2").reset();
  TodoDialog.close();
}
//Adds new todo item and its components into the DOM
function addTodoDom(index) {
  const TodoContainer = document.querySelector(".Todo-list");
  const newTodoContainer = document.createElement("div");

  const TodoCheck = document.createElement("input");
  TodoCheck.type = "checkbox";
  TodoCheck.setAttribute("class", `myCheckbox`);
  TodoCheck.setAttribute(
    "aria-label",
    `Mark ${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].todoName} complete`,
  );

  if (!projectClicked) {
    newTodoContainer.setAttribute("data-index", `${todoCounter}`);
    TodoCheck.setAttribute("data-index", `${todoCounter}`);
  } else {
    newTodoContainer.setAttribute("data-index", `${index}`);
    TodoCheck.setAttribute("data-index", `${index}`);
  }

  const TodoName = document.createElement("label");
  TodoName.for = todoCounter;

  const TodoDate = document.createElement("span");
  const TodoPriority = document.createElement("span");
  const TodoStatus = document.createElement("span");
  const newEditIcon = document.createElement("div");
  const newRemoveIcon = document.createElement("div");
  //Used for strick through the label and date when the status is complete and vise versal
  if (_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].status === "Completed") {
    TodoName.textContent = `${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].todoName
      .split("")
      .map((char) => char + "\u0336")
      .join("")}`;
    TodoDate.textContent = `${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].date
      .split("")
      .map((char) => char + "\u0336")
      .join("")}`;
    TodoPriority.textContent = `${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].priority}`;
    TodoStatus.textContent = `${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].status}`;
    TodoCheck.checked = true;
    TodoStatus.style.background = "green";
  } else {
    TodoName.textContent = `${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].todoName}`;
    TodoDate.textContent = `${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].date}`;
    TodoPriority.textContent = `${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].priority}`;
    TodoStatus.textContent = `${_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].status}`;
  }
  //Applies background color to the priority
  if (_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].priority === "Medium") {
    TodoPriority.style.background = "#FF9A00";
  } else if (_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[index].priority === "High") {
    TodoPriority.style.background = "red";
  }

  const editIcon = new Image();
  editIcon.src = _images_edit_png__WEBPACK_IMPORTED_MODULE_1__;
  editIcon.alt = "Edit task";
  editIcon.title = "Edit task";
  newEditIcon.setAttribute("id", "edit-icon");
  newEditIcon.appendChild(editIcon);

  const removeIcon = new Image();
  removeIcon.src = _images_remove_png__WEBPACK_IMPORTED_MODULE_2__;
  removeIcon.alt = "Delete task";
  removeIcon.title = "Delete task";
  newRemoveIcon.setAttribute("id", "remove-icon2");
  newRemoveIcon.appendChild(removeIcon);

  newTodoContainer.appendChild(TodoCheck);
  newTodoContainer.appendChild(TodoName);
  newTodoContainer.appendChild(TodoDate);
  newTodoContainer.appendChild(TodoPriority);
  newTodoContainer.appendChild(TodoStatus);
  newTodoContainer.appendChild(newEditIcon);
  newTodoContainer.appendChild(newRemoveIcon);

  TodoContainer.appendChild(newTodoContainer);

  todoCounter += 1;
}
//gets the specific index of the  todo item div after the delete icon is clicked
function getRemovedTodo(e) {
  return getRemovedProject(e);
}

function removeTodoFromDOM(index) {
  let selector = `.Todo-list>[data-index="${index}"]`;
  let itemToRemove = document.querySelector(selector);
  document.querySelector(".Todo-list").removeChild(itemToRemove);
}

// Keep remaining rendered rows aligned with the task array after deletion.
function setNewIndexTodo(removedIndex) {
  document.querySelectorAll(".Todo-list>div").forEach((item) => {
    const index = Number(item.getAttribute("data-index"));
    if (index > removedIndex) item.setAttribute("data-index", index - 1);
  });
  todoCounter = _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems.length;
}

function getClickedCheckbox(e) {
  let clickedCheckBox = e.target;
  return clickedCheckBox;
}
//Used when a check box is checked or unchecked
function makeAction(checkboxClicked) {
  let parentContainerIndex =
    checkboxClicked.parentNode.getAttribute("data-index");
  let myLabel = document.querySelector(
    `.Todo-list>[data-index="${parentContainerIndex}"]`,
  ).children[1].textContent;
  let myDate = document.querySelector(
    `.Todo-list>[data-index="${parentContainerIndex}"]`,
  ).children[2].textContent;

  if (checkboxClicked.checked) {
    let strikethroughLabel = myLabel
      .split("")
      .map((char) => char + "\u0336")
      .join("");
    let strikethroughDate = myDate
      .split("")
      .map((char) => char + "\u0336")
      .join("");
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[1].textContent = strikethroughLabel;
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[2].textContent = strikethroughDate;
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[4].textContent = "Completed";
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].status = "Completed";
    checkboxClicked.parentNode.children[4].style.background = "green";
  } else {
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[1].textContent = myLabel.replace(/[\u0336]/g, "");
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[2].textContent = myDate.replace(/[\u0336]/g, "");
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[4].textContent = "Not started";
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].status = "Not started";
    checkboxClicked.parentNode.children[4].style.background = "";
  }
}
//Checks whether all the dialogues are open or closed
function checkDialogOpenOrClose() {
  if (
    !document.querySelector("#my-dialog").open &&
    !document.querySelector("#my-dialog2").open
  ) {
    return true;
  }
}
//Opens the edit dialog and it adds the previous values to it
function openTodoDialogForEditing(e) {
  let TodoDialog = document.querySelector("#my-dialog3");
  TodoDialog.show();

  let parentContainerIndex =
    e.target.parentNode.parentNode.getAttribute("data-index");

  document.querySelector("#todo-name-update").value =
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].todoName;
  document.querySelector("#todo-date-update").value =
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].date;
  document.querySelector("#todo-priority-update").value =
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].priority;
  document.querySelector("#todo-status-update").value =
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].status;
  document.querySelector("#todo-project-update").value =
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].project;
}
//Updates the todo items data from the edited dialogue
function updateArrayData(e) {
  let parentContainerIndex =
    e.target.parentNode.parentNode.getAttribute("data-index");
  _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].todoName =
    document.querySelector("#todo-name-update").value;
  _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].date =
    document.querySelector("#todo-date-update").value;
  _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].priority = document.querySelector(
    "#todo-priority-update",
  ).value;
  _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].status = document.querySelector(
    "#todo-status-update",
  ).value;
  _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].project = document.querySelector(
    "#todo-project-update",
  ).value;
}

function updateDOM(e) {
  const parentContainerIndex =
    e.target.parentNode.parentNode.getAttribute("data-index");
  let todoName = _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].todoName;
  let todoDate = _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].date;
  let todoPriority = _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].priority;
  let todoStatus = _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].status;
  //Used for strick through the label and date when the status is complete and vise versal
  if (todoStatus === "Completed") {
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[1].textContent = todoName
      .split("")
      .map((char) => char + "\u0336")
      .join("");
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[2].textContent = todoDate
      .split("")
      .map((char) => char + "\u0336")
      .join("");
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[3].textContent = todoPriority;
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[4].textContent = todoStatus;
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[0].checked = true;
    e.target.parentNode.parentNode.children[4].style.background = "green";
  } else {
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[1].textContent = todoName;
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[2].textContent = todoDate;
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[3].textContent = todoPriority;
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[4].textContent = todoStatus;
    document.querySelector(
      `.Todo-list>[data-index="${parentContainerIndex}"]`,
    ).children[0].checked = false;
    e.target.parentNode.parentNode.children[4].style.background = "";
  }
  //Applies background color to the priority
  if (todoPriority === "Medium") {
    e.target.parentNode.parentNode.children[3].style.background = "#FF9A00";
  } else if (todoPriority === "High") {
    e.target.parentNode.parentNode.children[3].style.background = "red";
  } else {
    e.target.parentNode.parentNode.children[3].style.background = "";
  }

  const editDialog = document.querySelector("#my-dialog3");
  editDialog.close();
}
//Adds the project list to the select box of the edit dialogue
function addProListToSelBox2(projectList) {
  let select = document.querySelector("#todo-project-update");
  select.innerHTML = "";
  projectList.forEach((item) => {
    let option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });
}
//used for checking the input project given match's with the actual project selected while adding new todo item
function checkProjectMatches() {
  if (
    document.querySelector(".project-view>h1").textContent ===
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[_Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems.length - 1].project
  ) {
    return true;
  } else if (document.querySelector(".project-view>h1").textContent === "All") {
    return "All";
  } else if (
    document.querySelector(".project-view>h1").textContent === "Today"
  ) {
    return "Today";
  }
}
//used for checking the input project given match's with the actual project selected while editing todo item
function checkProjectMatches2(e) {
  let parentContainerIndex =
    e.target.parentNode.parentNode.getAttribute("data-index");
  if (
    document.querySelector(".project-view>h1").textContent ===
    _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].project
  ) {
    return true;
  } else if (
    document.querySelector(".project-view>h1").textContent ===
      previousProjSelected &&
    previousProjSelected != "Today"
  ) {
    return true;
  } else if (
    previousProjSelected === "Today" &&
    todayDate === _Todo_list_js__WEBPACK_IMPORTED_MODULE_3__.TodoItems[parentContainerIndex].date
  ) {
    return true;
  } else {
    document
      .querySelector(".Todo-list")
      .removeChild(e.target.parentNode.parentNode);
  }
  document.querySelector("#my-dialog3").close();
}

//Setting the project view color

function setProjectViewColor(e) {
  let myProjectView = document.querySelector(".project-view");
  if (e === "All") {
    myProjectView.style.background = document.querySelector("#all").value;
    previousProjSelected = "All";
  } else if (e === "Today") {
    myProjectView.style.background = document.querySelector("#today").value;
    previousProjSelected = "Today";
  } else {
    let myColor = e.target.parentNode.children[0].value;
    myProjectView.style.background = myColor;
  }
}

//For getting all the project colors

function getProjectColor() {
  let myColorArray = [];
  let allProjectColor = document.querySelector("#all").value;
  let todayProjectColor = document.querySelector("#today").value;
  myColorArray.push(allProjectColor);
  myColorArray.push(todayProjectColor);
  let projectNodeList = document.querySelectorAll(".project-list>div");
  projectNodeList.forEach((item) => {
    myColorArray.push(item.children[0].value);
  });
  return myColorArray;
}




/***/ }),

/***/ "./src/Todo-list.js":
/*!**************************!*\
  !*** ./src/Todo-list.js ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TodoEditAction: () => (/* binding */ TodoEditAction),
/* harmony export */   TodoItems: () => (/* binding */ TodoItems),
/* harmony export */   addProjectsToSelectBox: () => (/* binding */ addProjectsToSelectBox),
/* harmony export */   addProjectsToSelectBox2: () => (/* binding */ addProjectsToSelectBox2),
/* harmony export */   addTodoList: () => (/* binding */ addTodoList),
/* harmony export */   checkboxAction: () => (/* binding */ checkboxAction),
/* harmony export */   removeTodoItem: () => (/* binding */ removeTodoItem),
/* harmony export */   updateTodoInfo: () => (/* binding */ updateTodoInfo)
/* harmony export */ });
/* harmony import */ var _projects_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./projects.js */ "./src/projects.js");
/* harmony import */ var _DOM_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DOM.js */ "./src/DOM.js");
/* harmony import */ var _local_storage_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./local-storage.js */ "./src/local-storage.js");




// Tasks are kept in memory and persisted after each change.
let TodoItems = [];
//For adding the project list into the select box
function addProjectsToSelectBox() {
  console.log(_projects_js__WEBPACK_IMPORTED_MODULE_0__.projectList);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.addProListToSelBox)(_projects_js__WEBPACK_IMPORTED_MODULE_0__.projectList);
}
//For adding todo list to the todo list box
// Refresh the active view when a new task belongs to a filtered list.
function addTodoList() {
  let todoInputs = (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.getDialogValues)();
  TodoItems.push(todoInputs);
  let myIndex = TodoItems.length - 1;
  if ((0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.checkProjectMatches)() === true) {
    //used for checking the input project given match's with the actual project selected while adding new todo item
    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.addTodoDom)(myIndex);
  } else if ((0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.checkProjectMatches)() === "All") {
    (0,_projects_js__WEBPACK_IMPORTED_MODULE_0__.addAllProjectsToTodoList)();
  } else if ((0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.checkProjectMatches)() === "Today") {
    (0,_projects_js__WEBPACK_IMPORTED_MODULE_0__.addTodayProjectsToTodoList)();
  }
  console.log(TodoItems); //Just for viewing todoItems array in the console
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.closeTodoDialog)();
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjectColorAndTodo)().saveTodo(TodoItems); //For saving the TodoItems array in the local storage
}
//This function removes removes todo item from the todo list box
function removeTodoItem(e) {
  let todoIndex = (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.getRemovedTodo)(e);
  TodoItems.splice(todoIndex, 1);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.removeTodoFromDOM)(todoIndex);
  console.log(TodoItems); //Just for viewing todoItems array in the console
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.setNewIndexTodo)(Number(todoIndex));
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjectColorAndTodo)().saveTodo(TodoItems); //For saving the TodoItems array in the local storage
}
//Action taken when check box is checked or unchecked
function checkboxAction(e) {
  let checkboxClicked = (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.getClickedCheckbox)(e);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.makeAction)(checkboxClicked);
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjectColorAndTodo)().saveTodo(TodoItems); //For saving the TodoItems array in the local storage
}
//For showing the edit dialog after the edit todo list is clicked
function TodoEditAction(e) {
  if (_DOM_js__WEBPACK_IMPORTED_MODULE_1__.checkDialogOpenOrClose) {
    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.openTodoDialogForEditing)(e);
  }
}
//For updating the edited todo list
function updateTodoInfo(e) {
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.updateArrayData)(e);
  console.log(TodoItems);
  if ((0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.checkProjectMatches2)(e)) {
    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.updateDOM)(e);
  }
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjectColorAndTodo)().saveTodo(TodoItems); //For saving the TodoItems array in the local storage
}
//Used for adding the projects to the project select box of the edit dialog
function addProjectsToSelectBox2() {
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.addProListToSelBox2)(_projects_js__WEBPACK_IMPORTED_MODULE_0__.projectList);
}




/***/ }),

/***/ "./src/color-view.js":
/*!***************************!*\
  !*** ./src/color-view.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   changeSelectedProjectViewColor: () => (/* binding */ changeSelectedProjectViewColor),
/* harmony export */   generateRandomColor: () => (/* binding */ generateRandomColor)
/* harmony export */ });
/* harmony import */ var _DOM_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DOM.js */ "./src/DOM.js");
/* harmony import */ var _local_storage_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./local-storage.js */ "./src/local-storage.js");


//This function generates a random color for the newly created projects
function generateRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  if (color === "#000000") {
    generateRandomColor();
  }
  return color;
}
//Changes the color of the selected project after the color is edited
// Update the visible header only when its own color changes, then save all colors.
function changeSelectedProjectViewColor(e) {
  if ((0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.checkClickedInputAndProjectView)(e)) {
    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.changeProjectViewColor)(e);
  }
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_1__.saveProjectColorAndTodo)().saveColor();
}




/***/ }),

/***/ "./src/local-storage.js":
/*!******************************!*\
  !*** ./src/local-storage.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadProjectColorAndTodo: () => (/* binding */ loadProjectColorAndTodo),
/* harmony export */   loadingFromLS: () => (/* binding */ loadingFromLS),
/* harmony export */   saveProjectColorAndTodo: () => (/* binding */ saveProjectColorAndTodo)
/* harmony export */ });
/* harmony import */ var _DOM_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DOM.js */ "./src/DOM.js");
/* harmony import */ var _projects_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./projects.js */ "./src/projects.js");
/* harmony import */ var _Todo_list_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Todo-list.js */ "./src/Todo-list.js");




// The DOM uses this flag to distinguish restored projects from newly added ones.
let loadingFromLS = false;
//Used for saving the project list,todo list and colors after every update is made on either one of them
function saveProjectColorAndTodo() {
  let saveProject = (projectData) => {
    localStorage.setItem("projectList", JSON.stringify(projectData));
    saveColor();
  };

  let saveTodo = (todoData) => {
    localStorage.setItem("todoList", JSON.stringify(todoData));
    saveColor();
  };

  let saveColor = () => {
    let colorArray = [];
    colorArray = (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.getProjectColor)();
    localStorage.setItem("colorList", JSON.stringify(colorArray));
  };

  return { saveProject, saveTodo, saveColor };
}
//For loading the project list, todo list and colors when the website is closed or restarted
function loadProjectColorAndTodo() {
  let loadProjects = () => {
    _projects_js__WEBPACK_IMPORTED_MODULE_1__.projectList.length = 0;
    let myArray = JSON.parse(localStorage.getItem("projectList"));
    myArray.forEach((item) => {
      _projects_js__WEBPACK_IMPORTED_MODULE_1__.projectList.push(item);
    });
    let myColorList = JSON.parse(localStorage.getItem("colorList"));
    // The first two saved colors belong to the All and Today views.
    let colorCounter = 2;
    //Loading project list items and placing them to the DOM
    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.changeColorForAllAndTodayProject)();
    _projects_js__WEBPACK_IMPORTED_MODULE_1__.projectList.forEach((item) => {
      loadingFromLS = true;
      (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.addProjectDom)(myColorList[colorCounter], item);
      colorCounter += 1;
    });
    loadingFromLS = false;
  };
  //Loading TodoItems array with the previously filled todoItems from local storage
  let loadTodoList = () => {
    let myArray = JSON.parse(localStorage.getItem("todoList"));
    myArray.forEach((item) => {
      _Todo_list_js__WEBPACK_IMPORTED_MODULE_2__.TodoItems.push(item);
    });
  };

  return { loadProjects, loadTodoList };
}




/***/ }),

/***/ "./src/projects.js":
/*!*************************!*\
  !*** ./src/projects.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addAllProjectsToTodoList: () => (/* binding */ addAllProjectsToTodoList),
/* harmony export */   addProjects: () => (/* binding */ addProjects),
/* harmony export */   addProjectsToTodoList: () => (/* binding */ addProjectsToTodoList),
/* harmony export */   addTodayProjectsToTodoList: () => (/* binding */ addTodayProjectsToTodoList),
/* harmony export */   projectList: () => (/* binding */ projectList),
/* harmony export */   removeAllProjects: () => (/* binding */ removeAllProjects)
/* harmony export */ });
/* harmony import */ var _DOM_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DOM.js */ "./src/DOM.js");
/* harmony import */ var _Todo_list_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Todo-list.js */ "./src/Todo-list.js");
/* harmony import */ var _color_view_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./color-view.js */ "./src/color-view.js");
/* harmony import */ var _local_storage_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./local-storage.js */ "./src/local-storage.js");





// Personal is the default project retained when the list is reset.
let projectList = ["Personal"];
//For adding a project to the project list
function addProjects() {
  const projectInput = (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.getProjectName)();
  projectList.push(projectInput.value);
  let myColor = (0,_color_view_js__WEBPACK_IMPORTED_MODULE_2__.generateRandomColor)();
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.addProjectDom)(myColor);
  console.log(projectList); //Just for viewing the project list array in the console
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.closeProjectDialog)();
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_3__.saveProjectColorAndTodo)().saveProject(projectList); //For saving the projectList array in the local storage
}

// function removeProjects(e){
//     const projectIndex=getRemovedProject(e);
//     projectList.splice(projectIndex,1);
//     removeProjectFromDOM(projectIndex);
//     console.log(projectList);//Just for viewing the project list array in the console
//     setNewIndex();
// }
//Functions when one of the project list div is clicked and it previews all the todo lists related to the same project in the todo list
// Project filters render matching tasks and update the selected view.
function addProjectsToTodoList(e) {
  let relatedProjectsIndex = (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.getAllRelatedProjectIndex)(e);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.putAllProjectsToDOM)(relatedProjectsIndex);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.setProjectViewColor)(e);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.changeProjectBackground)(e);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.getClickedProjectIndex)(e);
}
//Functions when all div is clicked and it displays all projects at the same time in the todo list
function addAllProjectsToTodoList(e) {
  let allProjectsList = [];
  for (let i = 0; i < _Todo_list_js__WEBPACK_IMPORTED_MODULE_1__.TodoItems.length; i++) {
    allProjectsList.push(i);
  }
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.changeHeaderTextToAll)();
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.putAllProjectsToDOM)(allProjectsList);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.changeProjectBackground)(e);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.setProjectViewColor)("All");
}
//Functions when today div is clicked and it displays projects that are for today
function addTodayProjectsToTodoList(e) {
  let todayProjectsIndex = (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.getTodayProjectIndex)();
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.putAllProjectsToDOM)(todayProjectsIndex);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.changeProjectBackground)(e);
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.setProjectViewColor)("Today");
}

//For removing all the projects
function removeAllProjects() {
  projectList.length = 1;
  _Todo_list_js__WEBPACK_IMPORTED_MODULE_1__.TodoItems.length = 0;
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.removeAllProjectsAndTodoFromDOM)();
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_0__.addProjectDom)("#DEAC80");
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_3__.saveProjectColorAndTodo)().saveProject(projectList); //For saving the projectList array in the local storage
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_3__.saveProjectColorAndTodo)().saveTodo(_Todo_list_js__WEBPACK_IMPORTED_MODULE_1__.TodoItems);
}




/***/ }),

/***/ "./src/images/add-large.png":
/*!**********************************!*\
  !*** ./src/images/add-large.png ***!
  \**********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "edb755c23d1ebcf9c7a4.png";

/***/ }),

/***/ "./src/images/add-small.png":
/*!**********************************!*\
  !*** ./src/images/add-small.png ***!
  \**********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "f9cd32fdb85c8223c2f1.png";

/***/ }),

/***/ "./src/images/edit.png":
/*!*****************************!*\
  !*** ./src/images/edit.png ***!
  \*****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "39cc05457bde16865c61.png";

/***/ }),

/***/ "./src/images/remove.png":
/*!*******************************!*\
  !*** ./src/images/remove.png ***!
  \*******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "5d0680bbf42a454f2041.png";

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript)
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ "./src/style.css");
/* harmony import */ var _images_add_small_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/add-small.png */ "./src/images/add-small.png");
/* harmony import */ var _images_add_large_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/add-large.png */ "./src/images/add-large.png");
/* harmony import */ var _projects_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./projects.js */ "./src/projects.js");
/* harmony import */ var _Todo_list_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Todo-list.js */ "./src/Todo-list.js");
/* harmony import */ var _DOM_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./DOM.js */ "./src/DOM.js");
/* harmony import */ var _color_view_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./color-view.js */ "./src/color-view.js");
/* harmony import */ var _local_storage_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./local-storage.js */ "./src/local-storage.js");









// Track when the project dropdowns need to be rebuilt after project changes.
let addProjToSelBoxContr = true;
let addProjToSelBoxContr2 = true;

const addIconSmallImage = document.querySelector(".add-icon-small");
const addIconLargeImage = document.querySelector(".add-icon-large");
//This if statement is used for loading the page when the local storage is empty
// Restore saved data or create the initial Personal project.
if (localStorage.getItem("projectList") === null) {
  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_5__.addProjectDom)("#DEAC80"); //Used for initially putting the Personal project in the project list
  (0,_projects_js__WEBPACK_IMPORTED_MODULE_3__.addAllProjectsToTodoList)(); //Used for initially selection the all projects
}
//This else statement is used for loading the page from the local storage when the local storage is not empty
else {
  (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_7__.loadProjectColorAndTodo)().loadProjects();
  if (localStorage.getItem("todoList") !== null) {
    (0,_local_storage_js__WEBPACK_IMPORTED_MODULE_7__.loadProjectColorAndTodo)().loadTodoList();
  }
  (0,_projects_js__WEBPACK_IMPORTED_MODULE_3__.addAllProjectsToTodoList)();
}

addIconSmallImage.addEventListener("click", () => {
  document.querySelector("#my-dialog").show();
});

//Used for hiding dialogs when user clicks outside of the dialog boxes

let myDialog = document.querySelector("#my-dialog");
let myDialog2 = document.querySelector("#my-dialog2");
let myDialog3 = document.querySelector("#my-dialog3");
// Close open dialogs when the user clicks outside them.
document.addEventListener("click", (e) => {
  if (
    !myDialog.contains(e.target) &&
    myDialog.open &&
    !addIconSmallImage.contains(e.target)
  ) {
    document.querySelector("#my-form").reset();
    myDialog.close();
  } else if (
    !myDialog2.contains(e.target) &&
    myDialog2.open &&
    !addIconLargeImage.contains(e.target)
  ) {
    document.querySelector("#my-form2").reset();
    myDialog2.close();
  } else if (!myDialog3.contains(e.target) && myDialog3.open) {
    myDialog3.close();
  }
});

//Used for adding the project from the dialog submitted to the project list

document.querySelector("#my-form").addEventListener("submit", (e) => {
  e.preventDefault();
  (0,_projects_js__WEBPACK_IMPORTED_MODULE_3__.addProjects)();
  addProjToSelBoxContr = true;
  addProjToSelBoxContr2 = true;
});

document.addEventListener("click", function (e) {
  // const target=e.target.closest("#remove-icon>img");//For removing items from the list of projects
  const target2 = e.target.closest("#remove-icon2>img"); //For removing items in the todo list
  const target3 = e.target.closest(".project-list>div>span"); //After one of the project list div is clicked

  // if((target)){
  //     removeProjects(e);
  // }
  if (target2) {
    (0,_Todo_list_js__WEBPACK_IMPORTED_MODULE_4__.removeTodoItem)(e);
  } else if (target3) {
    (0,_projects_js__WEBPACK_IMPORTED_MODULE_3__.addProjectsToTodoList)(e);
  }
});
//Used when all projects is clicked for showing the all todo lists
document.querySelector(".all-projects>.all").addEventListener("click", (e) => {
  (0,_projects_js__WEBPACK_IMPORTED_MODULE_3__.addAllProjectsToTodoList)(e);
});
//Used when today projects is clicked for showing the all todo lists that are for today
document
  .querySelector(".today-projects>.today")
  .addEventListener("click", (e) => {
    (0,_projects_js__WEBPACK_IMPORTED_MODULE_3__.addTodayProjectsToTodoList)(e);
  });
//Used when reset projects button is clicked
document
  .querySelector(".reset-projects>button")
  .addEventListener("click", () => {
    if (!window.confirm("Reset all projects and tasks? This cannot be undone."))
      return;
    (0,_projects_js__WEBPACK_IMPORTED_MODULE_3__.removeAllProjects)();
    addProjToSelBoxContr = true;
    addProjToSelBoxContr2 = true;
    (0,_projects_js__WEBPACK_IMPORTED_MODULE_3__.addAllProjectsToTodoList)();
  });
//For adding action listener when a color input is changed by the projects
document.querySelector("#all").addEventListener("input", (e) => {
  (0,_color_view_js__WEBPACK_IMPORTED_MODULE_6__.changeSelectedProjectViewColor)(e);
});

document.querySelector("#today").addEventListener("input", (e) => {
  (0,_color_view_js__WEBPACK_IMPORTED_MODULE_6__.changeSelectedProjectViewColor)(e);
});

document.querySelector(".project-list").addEventListener("input", (e) => {
  (0,_color_view_js__WEBPACK_IMPORTED_MODULE_6__.changeSelectedProjectViewColor)(e);
});

//Todo-list module

//After clicking the add item the dialog box will show
addIconLargeImage.addEventListener("click", () => {
  document.querySelector("#my-dialog2").show();
  if (addProjToSelBoxContr) {
    (0,_Todo_list_js__WEBPACK_IMPORTED_MODULE_4__.addProjectsToSelectBox)();
    addProjToSelBoxContr = false;
  }
});
//For submitting the newly added todo item
document.querySelector("#my-form2").addEventListener("submit", (e) => {
  e.preventDefault();
  (0,_Todo_list_js__WEBPACK_IMPORTED_MODULE_4__.addTodoList)();
});
//
document.addEventListener("click", function (e) {
  const checkboxClick = e.target.closest(".myCheckbox");
  const TodoEdit = e.target.closest("#edit-icon>img");
  let todoEditClicked = false;

  if (checkboxClick) {
    (0,_Todo_list_js__WEBPACK_IMPORTED_MODULE_4__.checkboxAction)(e);
  } else if (TodoEdit) {
    //After one of the todo list edit image is clicked
    (0,_Todo_list_js__WEBPACK_IMPORTED_MODULE_4__.TodoEditAction)(e);
    if (addProjToSelBoxContr2) {
      (0,_Todo_list_js__WEBPACK_IMPORTED_MODULE_4__.addProjectsToSelectBox2)();
      addProjToSelBoxContr2 = false;
    }
    todoEditClicked = true;
  }
  document.querySelector("#my-form3").addEventListener("submit", () => {
    e.preventDefault();
    if (todoEditClicked) {
      (0,_Todo_list_js__WEBPACK_IMPORTED_MODULE_4__.updateTodoInfo)(e);
      todoEditClicked = false;
    }
  });
});

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUMwRztBQUNqQjtBQUN6Riw4QkFBOEIsbUZBQTJCLENBQUMsNEZBQXFDO0FBQy9GO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxPQUFPLGdGQUFnRixZQUFZLE1BQU0sS0FBSyxPQUFPLEtBQUssVUFBVSxZQUFZLE1BQU0sS0FBSyxVQUFVLEtBQUssT0FBTyxVQUFVLEtBQUssS0FBSyxVQUFVLE1BQU0sUUFBUSxZQUFZLGFBQWEsTUFBTSxLQUFLLFlBQVksV0FBVyxZQUFZLE1BQU0sS0FBSyxVQUFVLFVBQVUsWUFBWSxhQUFhLE1BQU0sS0FBSyxVQUFVLFlBQVksYUFBYSxhQUFhLE1BQU0sS0FBSyxZQUFZLGFBQWEsYUFBYSxNQUFNLE9BQU8sVUFBVSxZQUFZLFdBQVcsVUFBVSxLQUFLLEtBQUssVUFBVSxVQUFVLFVBQVUsVUFBVSxVQUFVLFlBQVksV0FBVyxNQUFNLE1BQU0sVUFBVSxZQUFZLGFBQWEsV0FBVyxVQUFVLFlBQVksTUFBTSxNQUFNLFlBQVksTUFBTSxNQUFNLFVBQVUsS0FBSyxLQUFLLFlBQVksTUFBTSxLQUFLLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxNQUFNLE1BQU0sWUFBWSxXQUFXLFVBQVUsVUFBVSxZQUFZLE1BQU0sS0FBSyxZQUFZLGFBQWEsYUFBYSxNQUFNLEtBQUssVUFBVSxZQUFZLE1BQU0sS0FBSyxZQUFZLGFBQWEsV0FBVyxZQUFZLE1BQU0sS0FBSyxVQUFVLFlBQVksV0FBVyxZQUFZLGFBQWEsTUFBTSxLQUFLLFlBQVksV0FBVyxLQUFLLE1BQU0sVUFBVSxPQUFPLE9BQU8sYUFBYSxXQUFXLEtBQUssS0FBSyxZQUFZLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxNQUFNLEtBQUssVUFBVSxNQUFNLEtBQUssVUFBVSxVQUFVLEtBQUssS0FBSyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsTUFBTSxLQUFLLFlBQVksYUFBYSxNQUFNLEtBQUssWUFBWSxhQUFhLE1BQU0sTUFBTSxZQUFZLGFBQWEsYUFBYSxNQUFNLEtBQUssVUFBVSxLQUFLLEtBQUssVUFBVSxVQUFVLFlBQVksV0FBVyxNQUFNLEtBQUssVUFBVSxVQUFVLFlBQVksV0FBVyxNQUFNLE1BQU0sVUFBVSxZQUFZLGFBQWEsV0FBVyxZQUFZLGFBQWEsTUFBTSxLQUFLLFlBQVksTUFBTSxNQUFNLFlBQVksTUFBTSxLQUFLLFVBQVUsVUFBVSxZQUFZLGFBQWEsYUFBYSxhQUFhLFdBQVcsVUFBVSxNQUFNLEtBQUssVUFBVSxVQUFVLEtBQUssS0FBSyxZQUFZLGFBQWEsYUFBYSxNQUFNLEtBQUssVUFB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QUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBLGlDQUFpQyxxQkFBcUI7QUFDdEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJLG9EQUFTLENBQUMsb0RBQVM7QUFDdkI7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBLElBQUk7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSSxvREFBUztBQUNiO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBLGtCQUFrQixvREFBUztBQUMzQjtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7O0FBbUNFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDL2lCcUI7QUFrQkw7QUFDMkM7O0FBRTdEO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYyxxREFBVztBQUN6QixFQUFFLDJEQUFrQixDQUFDLHFEQUFXO0FBQ2hDO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CLHdEQUFlO0FBQ2xDO0FBQ0E7QUFDQSxNQUFNLDREQUFtQjtBQUN6QjtBQUNBLElBQUksbURBQVU7QUFDZCxJQUFJLFNBQVMsNERBQW1CO0FBQ2hDLElBQUksc0VBQXdCO0FBQzVCLElBQUksU0FBUyw0REFBbUI7QUFDaEMsSUFBSSx3RUFBMEI7QUFDOUI7QUFDQSwwQkFBMEI7QUFDMUIsRUFBRSx3REFBZTtBQUNqQixFQUFFLDBFQUF1Qix3QkFBd0I7QUFDakQ7QUFDQTtBQUNBO0FBQ0Esa0JBQWtCLHVEQUFjO0FBQ2hDO0FBQ0EsRUFBRSwwREFBaUI7QUFDbkIsMEJBQTBCO0FBQzFCLEVBQUUsd0RBQWU7QUFDakIsRUFBRSwwRUFBdUIsd0JBQXdCO0FBQ2pEO0FBQ0E7QUFDQTtBQUNBLHdCQUF3QiwyREFBa0I7QUFDMUMsRUFBRSxtREFBVTtBQUNaLEVBQUUsMEVBQXVCLHdCQUF3QjtBQUNqRDtBQUNBO0FBQ0E7QUFDQSxNQUFNLDJEQUFzQjtBQUM1QixJQUFJLGlFQUF3QjtBQUM1QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsd0RBQWU7QUFDakI7QUFDQSxNQUFNLDZEQUFvQjtBQUMxQixJQUFJLGtEQUFTO0FBQ2I7QUFDQSxFQUFFLDBFQUF1Qix3QkFBd0I7QUFDakQ7QUFDQTtBQUNBO0FBQ0EsRUFBRSw0REFBbUIsQ0FBQyxxREFBVztBQUNqQzs7QUFXRTs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDM0ZnQjtBQUMyQztBQUM3RDtBQUNBO0FBQ0E7QUFDQTtBQUNBLGtCQUFrQixPQUFPO0FBQ3pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTSx3RUFBK0I7QUFDckMsSUFBSSwrREFBc0I7QUFDMUI7QUFDQSxFQUFFLDBFQUF1QjtBQUN6Qjs7QUFFK0Q7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDdEI3QztBQUMwQjtBQUNEOztBQUUzQztBQUNPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxpQkFBaUIsd0RBQWU7QUFDaEM7QUFDQTs7QUFFQSxXQUFXO0FBQ1g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJLHFEQUFXO0FBQ2Y7QUFDQTtBQUNBLE1BQU0scURBQVc7QUFDakIsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSSx5RUFBZ0M7QUFDcEMsSUFBSSxxREFBVztBQUNmO0FBQ0EsTUFBTSxzREFBYTtBQUNuQjtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNLG9EQUFTO0FBQ2YsS0FBSztBQUNMOztBQUVBLFdBQVc7QUFDWDs7QUFFNEQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2pEMUM7QUFDeUI7QUFDVztBQUNPOztBQUU3RDtBQUNBO0FBQ0E7QUFDQTtBQUNBLHVCQUF1Qix1REFBYztBQUNyQztBQUNBLGdCQUFnQixtRUFBbUI7QUFDbkMsRUFBRSxzREFBYTtBQUNmLDRCQUE0QjtBQUM1QixFQUFFLDJEQUFrQjtBQUNwQixFQUFFLDBFQUF1Qiw2QkFBNkI7QUFDdEQ7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQ0FBZ0M7QUFDaEM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDZCQUE2QixrRUFBeUI7QUFDdEQsRUFBRSw0REFBbUI7QUFDckIsRUFBRSw0REFBbUI7QUFDckIsRUFBRSxnRUFBdUI7QUFDekIsRUFBRSwrREFBc0I7QUFDeEI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxrQkFBa0IsSUFBSSxvREFBUyxTQUFTO0FBQ3hDO0FBQ0E7QUFDQSxFQUFFLDhEQUFxQjtBQUN2QixFQUFFLDREQUFtQjtBQUNyQixFQUFFLGdFQUF1QjtBQUN6QixFQUFFLDREQUFtQjtBQUNyQjtBQUNBO0FBQ0E7QUFDQSwyQkFBMkIsNkRBQW9CO0FBQy9DLEVBQUUsNERBQW1CO0FBQ3JCLEVBQUUsZ0VBQXVCO0FBQ3pCLEVBQUUsNERBQW1CO0FBQ3JCOztBQUVBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsb0RBQVM7QUFDWCxFQUFFLHdFQUErQjtBQUNqQyxFQUFFLHNEQUFhO0FBQ2YsRUFBRSwwRUFBdUIsNkJBQTZCO0FBQ3RELEVBQUUsMEVBQXVCLFlBQVksb0RBQVM7QUFDOUM7O0FBU0U7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1VDbEZGO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQSxpQ0FBaUMsV0FBVztXQUM1QztXQUNBOzs7OztXQ1BBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0E7Ozs7O1dDUEE7V0FDQTtXQUNBO1dBQ0E7V0FDQSxHQUFHO1dBQ0g7V0FDQTtXQUNBLENBQUM7Ozs7O1dDUEQ7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdEOzs7OztXQ05BO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBOzs7OztXQ2xCQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNBcUI7QUFDNkI7QUFDQTtBQU8zQjtBQVNDO0FBQ2lCO0FBQ3dCO0FBQ0o7O0FBRTdEO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsRUFBRSxzREFBYSxhQUFhO0FBQzVCLEVBQUUsc0VBQXdCLElBQUk7QUFDOUI7QUFDQTtBQUNBO0FBQ0EsRUFBRSwwRUFBdUI7QUFDekI7QUFDQSxJQUFJLDBFQUF1QjtBQUMzQjtBQUNBLEVBQUUsc0VBQXdCO0FBQzFCOztBQUVBO0FBQ0E7QUFDQSxDQUFDOztBQUVEOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQTtBQUNBLENBQUM7O0FBRUQ7O0FBRUE7QUFDQTtBQUNBLEVBQUUseURBQVc7QUFDYjtBQUNBO0FBQ0EsQ0FBQzs7QUFFRDtBQUNBLHVEQUF1RDtBQUN2RCx5REFBeUQ7QUFDekQsOERBQThEOztBQUU5RDtBQUNBO0FBQ0E7QUFDQTtBQUNBLElBQUksNkRBQWM7QUFDbEIsSUFBSTtBQUNKLElBQUksbUVBQXFCO0FBQ3pCO0FBQ0EsQ0FBQztBQUNEO0FBQ0E7QUFDQSxFQUFFLHNFQUF3QjtBQUMxQixDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJLHdFQUEwQjtBQUM5QixHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSSwrREFBaUI7QUFDckI7QUFDQTtBQUNBLElBQUksc0VBQXdCO0FBQzVCLEdBQUc7QUFDSDtBQUNBO0FBQ0EsRUFBRSw4RUFBOEI7QUFDaEMsQ0FBQzs7QUFFRDtBQUNBLEVBQUUsOEVBQThCO0FBQ2hDLENBQUM7O0FBRUQ7QUFDQSxFQUFFLDhFQUE4QjtBQUNoQyxDQUFDOztBQUVEOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSSxxRUFBc0I7QUFDMUI7QUFDQTtBQUNBLENBQUM7QUFDRDtBQUNBO0FBQ0E7QUFDQSxFQUFFLDBEQUFXO0FBQ2IsQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSxJQUFJLDZEQUFjO0FBQ2xCLElBQUk7QUFDSjtBQUNBLElBQUksNkRBQWM7QUFDbEI7QUFDQSxNQUFNLHNFQUF1QjtBQUM3QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLE1BQU0sNkRBQWM7QUFDcEI7QUFDQTtBQUNBLEdBQUc7QUFDSCxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL3N0eWxlLmNzcyIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzIiwid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9zb3VyY2VNYXBzLmpzIiwid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9zdHlsZS5jc3M/NzE2MyIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanMiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qcyIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRTdHlsZUVsZW1lbnQuanMiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzLmpzIiwid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlRG9tQVBJLmpzIiwid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlVGFnVHJhbnNmb3JtLmpzIiwid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9ET00uanMiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL1RvZG8tbGlzdC5qcyIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvY29sb3Itdmlldy5qcyIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvbG9jYWwtc3RvcmFnZS5qcyIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvcHJvamVjdHMuanMiLCJ3ZWJwYWNrOi8vdG9kby1saXN0L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL3RvZG8tbGlzdC93ZWJwYWNrL3J1bnRpbWUvY29tcGF0IGdldCBkZWZhdWx0IGV4cG9ydCIsIndlYnBhY2s6Ly90b2RvLWxpc3Qvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3RvZG8tbGlzdC93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL3RvZG8tbGlzdC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL3RvZG8tbGlzdC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL3RvZG8tbGlzdC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly90b2RvLWxpc3Qvd2VicGFjay9ydW50aW1lL25vbmNlIiwid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBJbXBvcnRzXG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyBmcm9tIFwiLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanNcIjtcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18gZnJvbSBcIi4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9hcGkuanNcIjtcbnZhciBfX19DU1NfTE9BREVSX0VYUE9SVF9fXyA9IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyhfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fKTtcbi8vIE1vZHVsZVxuX19fQ1NTX0xPQURFUl9FWFBPUlRfX18ucHVzaChbbW9kdWxlLmlkLCBgKiB7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG59XG46cm9vdCB7XG4gIGZvbnQtZmFtaWx5OlxuICAgIHN5c3RlbS11aSxcbiAgICAtYXBwbGUtc3lzdGVtLFxuICAgIHNhbnMtc2VyaWY7XG4gIGNvbG9yOiAjMjYzNjMwO1xuICBiYWNrZ3JvdW5kOiAjZjVmNWYxO1xufVxuYm9keSB7XG4gIG1hcmdpbjogMDtcbn1cbmJ1dHRvbixcbmlucHV0LFxuc2VsZWN0IHtcbiAgZm9udDogaW5oZXJpdDtcbn1cbmJ1dHRvbiB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cbmJ1dHRvbjpmb2N1cy12aXNpYmxlLFxuaW5wdXQ6Zm9jdXMtdmlzaWJsZSxcbnNlbGVjdDpmb2N1cy12aXNpYmxlLFxuW3RhYmluZGV4XTpmb2N1cy12aXNpYmxlIHtcbiAgb3V0bGluZTogM3B4IHNvbGlkICNkNWEzNGM7XG4gIG91dGxpbmUtb2Zmc2V0OiAycHg7XG59XG4uY29udGFpbmVyIHtcbiAgbWluLWhlaWdodDogMTAwdmg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG59XG4uY29udGVudCB7XG4gIGZsZXg6IDE7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMjYwcHggbWlubWF4KDAsIDFmcik7XG4gIGdyaWQtdGVtcGxhdGUtcm93czogYXV0byAxZnI7XG59XG4ubWVudS1pdGVtcyB7XG4gIGdyaWQtcm93OiAxIC8gMztcbiAgYmFja2dyb3VuZDogI2U5ZWVlOTtcbiAgcGFkZGluZzogMzJweCAyMnB4O1xuICBib3JkZXItcmlnaHQ6IDFweCBzb2xpZCAjZDdlMGQ4O1xufVxuLm1lbnUtaXRlbXMgPiBoMyB7XG4gIG1hcmdpbjogMCAwIDMycHg7XG4gIGZvbnQtc2l6ZTogMS4zNXJlbTtcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjAzZW07XG59XG4uYWxsLXByb2plY3RzLFxuLnRvZGF5LXByb2plY3RzLFxuLnByb2plY3QtbGlzdCA+IGRpdiB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMTBweDtcbiAgbWFyZ2luOiA1cHggMDtcbn1cbi5tZW51LWl0ZW1zIGlucHV0W3R5cGU9XCJjb2xvclwiXSB7XG4gIGZsZXg6IG5vbmU7XG4gIHdpZHRoOiAyNnB4O1xuICBoZWlnaHQ6IDI2cHg7XG4gIGJvcmRlcjogMDtcbiAgcGFkZGluZzogMDtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cbi5tZW51LWl0ZW1zIHAsXG4ucHJvamVjdC1saXN0IHNwYW4ge1xuICBtYXJnaW46IDA7XG4gIHBhZGRpbmc6IDlweCAxMnB4O1xuICBib3JkZXItcmFkaXVzOiA3cHg7XG4gIGZsZXg6IDE7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgb3ZlcmZsb3ctd3JhcDogYW55d2hlcmU7XG59XG4ubWVudS1pdGVtcyBwOmhvdmVyLFxuLnByb2plY3QtbGlzdCBzcGFuOmhvdmVyIHtcbiAgYmFja2dyb3VuZDogI2RjZTZkZDtcbn1cbi5tZW51LWl0ZW1zIHBbc3R5bGUqPVwiYmFja2dyb3VuZFwiXSxcbi5wcm9qZWN0LWxpc3Qgc3BhbltzdHlsZSo9XCJiYWNrZ3JvdW5kXCJdIHtcbiAgY29sb3I6IHdoaXRlO1xufVxuLnByb2plY3RzIHtcbiAgbWFyZ2luLXRvcDogMzZweDtcbn1cbi5wcm9qZWN0cyBoMyB7XG4gIG1hcmdpbjogMCAwIDEycHg7XG4gIGZvbnQtc2l6ZTogMC43OHJlbTtcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgbGV0dGVyLXNwYWNpbmc6IDAuMWVtO1xuICBjb2xvcjogIzYxNzQ2YTtcbn1cbi5hZGQtaWNvbi1zbWFsbCxcbi5yZXNldC1wcm9qZWN0cyBidXR0b24ge1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgYm9yZGVyOiAwO1xuICBjb2xvcjogIzQwNWY1MDtcbiAgcGFkZGluZzogOXB4IDA7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG59XG4ucmVzZXQtcHJvamVjdHMge1xuICBtYXJnaW4tdG9wOiAyNHB4O1xuICBib3JkZXItdG9wOiAxcHggc29saWQgI2NjZDljZTtcbiAgcGFkZGluZy10b3A6IDEycHg7XG59XG4ucmVzZXQtcHJvamVjdHMgYnV0dG9uIHtcbiAgY29sb3I6ICM3YTUxNGQ7XG4gIGZvbnQtc2l6ZTogMC44NXJlbTtcbn1cbi5wcm9qZWN0LXZpZXcge1xuICBwYWRkaW5nOiAzNHB4IGNsYW1wKDI0cHgsIDV2dywgNjhweCk7XG4gIG1pbi1oZWlnaHQ6IDE0NXB4O1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogZW5kO1xufVxuLnByb2plY3QtdmlldyBoMSB7XG4gIG1hcmdpbjogMDtcbiAgZm9udC1zaXplOiBjbGFtcCgxLjhyZW0sIDR2dywgMi42cmVtKTtcbiAgY29sb3I6ICNmZmY7XG4gIHRleHQtc2hhZG93OiAwIDFweCA0cHggIzAwMDk7XG4gIG92ZXJmbG93LXdyYXA6IGFueXdoZXJlO1xufVxuLnRvZG8tbGlzdCB7XG4gIHBhZGRpbmc6IDMycHggY2xhbXAoMjRweCwgNXZ3LCA2OHB4KSA0OHB4O1xuICBtaW4td2lkdGg6IDA7XG59XG4ubmF2LXRpdGxlLFxuLlRvZG8tbGlzdCA+IGRpdiB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMjVweCBtaW5tYXgoMTMwcHgsIDJmcikgbWlubWF4KDkwcHgsIDFmcikgbWlubWF4KFxuICAgICAgODVweCxcbiAgICAgIDAuOGZyXG4gICAgKSBtaW5tYXgoMTAwcHgsIDFmcikgMzJweCAzMnB4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDEwcHg7XG59XG4ubmF2LXRpdGxlIHtcbiAgcGFkZGluZzogMCAxNnB4IDEycHg7XG4gIGNvbG9yOiAjNmU3Zjc0O1xuICBmb250LXNpemU6IDAuNzVyZW07XG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gIGxldHRlci1zcGFjaW5nOiAwLjA4ZW07XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG59XG4ubmF2LXRpdGxlIHNwYW46Zmlyc3QtY2hpbGQge1xuICBncmlkLWNvbHVtbjogMjtcbn1cbi5Ub2RvLWxpc3Qge1xuICBkaXNwbGF5OiBncmlkO1xuICBnYXA6IDhweDtcbn1cbi5Ub2RvLWxpc3QgPiBkaXYge1xuICBiYWNrZ3JvdW5kOiB3aGl0ZTtcbiAgYm9yZGVyOiAxcHggc29saWQgI2UwZTdlMDtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgcGFkZGluZzogMTRweCAxNnB4O1xuICBtaW4taGVpZ2h0OiA2MHB4O1xufVxuLlRvZG8tbGlzdCA+IGRpdiA+IGxhYmVsIHtcbiAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgb3ZlcmZsb3ctd3JhcDogYW55d2hlcmU7XG59XG4uVG9kby1saXN0ID4gZGl2ID4gc3BhbiB7XG4gIGZvbnQtc2l6ZTogMC44NnJlbTtcbiAgb3ZlcmZsb3ctd3JhcDogYW55d2hlcmU7XG59XG4uVG9kby1saXN0ID4gZGl2ID4gc3BhbjpudGgtY2hpbGQoNCksXG4uVG9kby1saXN0ID4gZGl2ID4gc3BhbjpudGgtY2hpbGQoNSkge1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG4gIHBhZGRpbmc6IDVweCA3cHg7XG4gIHdpZHRoOiBmaXQtY29udGVudDtcbn1cbi5Ub2RvLWxpc3QgPiBkaXYgPiBzcGFuW3N0eWxlKj1cImJhY2tncm91bmRcIl0ge1xuICBjb2xvcjogd2hpdGU7XG59XG4uVG9kby1saXN0IGltZyB7XG4gIHdpZHRoOiAyMnB4O1xuICBoZWlnaHQ6IDIycHg7XG4gIG9iamVjdC1maXQ6IGNvbnRhaW47XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cbi5teUNoZWNrYm94IHtcbiAgd2lkdGg6IDE4cHg7XG4gIGhlaWdodDogMThweDtcbiAgYWNjZW50LWNvbG9yOiAjNDA1ZjUwO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG4uYWRkLWljb24tbGFyZ2UsXG5kaWFsb2cgYnV0dG9uIHtcbiAgYm9yZGVyOiAwO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGJhY2tncm91bmQ6ICM0MDVmNTA7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgcGFkZGluZzogMTFweCAxN3B4O1xuICBmb250LXdlaWdodDogNjUwO1xufVxuLmFkZC1pY29uLWxhcmdlIHtcbiAgbWFyZ2luLXRvcDogMjJweDtcbn1cbi5hZGQtaWNvbi1sYXJnZTpob3ZlcixcbmRpYWxvZyBidXR0b246aG92ZXIge1xuICBiYWNrZ3JvdW5kOiAjMmY0YjNlO1xufVxuZGlhbG9nIHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICBtYXJnaW46IGF1dG87XG4gIHdpZHRoOiBtaW4oNDIwcHgsIGNhbGMoMTAwJSAtIDMycHgpKTtcbiAgYm9yZGVyOiAxcHggc29saWQgI2RjZTVkZDtcbiAgYm9yZGVyLXJhZGl1czogMTRweDtcbiAgYm94LXNoYWRvdzogMCAxNnB4IDYwcHggIzI2MzYzMDMzO1xuICBwYWRkaW5nOiAyOHB4O1xuICBjb2xvcjogIzI2MzYzMDtcbn1cbmRpYWxvZyBmb3JtIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ2FwOiAxNXB4O1xufVxuZGlhbG9nIGxlZ2VuZCB7XG4gIGZvbnQtc2l6ZTogMS40cmVtO1xuICBmb250LXdlaWdodDogNzAwO1xuICBtYXJnaW4tYm90dG9tOiA2cHg7XG59XG5kaWFsb2cgZm9ybSA+IGRpdjpub3QoLmJ1dHRvbikge1xuICBkaXNwbGF5OiBncmlkO1xuICBnYXA6IDZweDtcbn1cbmRpYWxvZyBsYWJlbCB7XG4gIGZvbnQtc2l6ZTogMC44NXJlbTtcbiAgZm9udC13ZWlnaHQ6IDYwMDtcbn1cbmRpYWxvZyBpbnB1dCxcbmRpYWxvZyBzZWxlY3Qge1xuICB3aWR0aDogMTAwJTtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDhjZTtcbiAgYm9yZGVyLXJhZGl1czogN3B4O1xuICBwYWRkaW5nOiAxMHB4O1xuICBiYWNrZ3JvdW5kOiB3aGl0ZTtcbiAgY29sb3I6IGluaGVyaXQ7XG59XG5kaWFsb2cgLmJ1dHRvbiB7XG4gIG1hcmdpbi10b3A6IDVweDtcbn1cbmZvb3RlciB7XG4gIGJhY2tncm91bmQ6ICNlOWVlZTk7XG4gIGNvbG9yOiAjNjE3NDZhO1xuICBwYWRkaW5nOiAxNnB4IDI0cHg7XG4gIGZvbnQtc2l6ZTogMC44cmVtO1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCAjZDdlMGQ4O1xufVxuQG1lZGlhIChtYXgtd2lkdGg6IDcwMHB4KSB7XG4gIC5jb250ZW50IHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgfVxuICAubWVudS1pdGVtcyB7XG4gICAgcGFkZGluZzogMjBweDtcbiAgICBib3JkZXItcmlnaHQ6IDA7XG4gIH1cbiAgLm1lbnUtaXRlbXMgPiBoMyB7XG4gICAgbWFyZ2luLWJvdHRvbTogMTZweDtcbiAgfVxuICAucHJvamVjdHMge1xuICAgIG1hcmdpbi10b3A6IDIwcHg7XG4gIH1cbiAgLnByb2plY3QtdmlldyB7XG4gICAgbWluLWhlaWdodDogMTAwcHg7XG4gICAgcGFkZGluZzogMjRweDtcbiAgfVxuICAudG9kby1saXN0IHtcbiAgICBwYWRkaW5nOiAyNHB4IDE2cHggMzZweDtcbiAgfVxuICAubmF2LXRpdGxlIHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG4gIC5Ub2RvLWxpc3QgPiBkaXYge1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMjRweCBtaW5tYXgoMCwgMWZyKSAzMnB4IDMycHg7XG4gICAgZ2FwOiA4cHg7XG4gIH1cbiAgLlRvZG8tbGlzdCA+IGRpdiA+IGxhYmVsIHtcbiAgICBncmlkLWNvbHVtbjogMjtcbiAgfVxuICAuVG9kby1saXN0ID4gZGl2ID4gc3BhbiB7XG4gICAgZ3JpZC1yb3c6IDI7XG4gIH1cbiAgLlRvZG8tbGlzdCA+IGRpdiA+IHNwYW46bnRoLWNoaWxkKDMpIHtcbiAgICBncmlkLWNvbHVtbjogMjtcbiAgfVxuICAuVG9kby1saXN0ID4gZGl2ID4gc3BhbjpudGgtY2hpbGQoNCkge1xuICAgIGdyaWQtY29sdW1uOiAzO1xuICAgIGdyaWQtcm93OiAzO1xuICB9XG4gIC5Ub2RvLWxpc3QgPiBkaXYgPiBzcGFuOm50aC1jaGlsZCg1KSB7XG4gICAgZ3JpZC1jb2x1bW46IDI7XG4gICAgZ3JpZC1yb3c6IDM7XG4gIH1cbiAgLlRvZG8tbGlzdCA+IGRpdiA+IGRpdjpudGgtY2hpbGQoNikge1xuICAgIGdyaWQtY29sdW1uOiAzO1xuICAgIGdyaWQtcm93OiAxO1xuICB9XG4gIC5Ub2RvLWxpc3QgPiBkaXYgPiBkaXY6bnRoLWNoaWxkKDcpIHtcbiAgICBncmlkLWNvbHVtbjogNDtcbiAgICBncmlkLXJvdzogMTtcbiAgfVxufVxuYCwgXCJcIix7XCJ2ZXJzaW9uXCI6MyxcInNvdXJjZXNcIjpbXCJ3ZWJwYWNrOi8vLi9zcmMvc3R5bGUuY3NzXCJdLFwibmFtZXNcIjpbXSxcIm1hcHBpbmdzXCI6XCJBQUFBO0VBQ0Usc0JBQXNCO0FBQ3hCO0FBQ0E7RUFDRTs7O2NBR1k7RUFDWixjQUFjO0VBQ2QsbUJBQW1CO0FBQ3JCO0FBQ0E7RUFDRSxTQUFTO0FBQ1g7QUFDQTs7O0VBR0UsYUFBYTtBQUNmO0FBQ0E7RUFDRSxlQUFlO0FBQ2pCO0FBQ0E7Ozs7RUFJRSwwQkFBMEI7RUFDMUIsbUJBQW1CO0FBQ3JCO0FBQ0E7RUFDRSxpQkFBaUI7RUFDakIsYUFBYTtFQUNiLHNCQUFzQjtBQUN4QjtBQUNBO0VBQ0UsT0FBTztFQUNQLGFBQWE7RUFDYiwyQ0FBMkM7RUFDM0MsNEJBQTRCO0FBQzlCO0FBQ0E7RUFDRSxlQUFlO0VBQ2YsbUJBQW1CO0VBQ25CLGtCQUFrQjtFQUNsQiwrQkFBK0I7QUFDakM7QUFDQTtFQUNFLGdCQUFnQjtFQUNoQixrQkFBa0I7RUFDbEIsdUJBQXVCO0FBQ3pCO0FBQ0E7OztFQUdFLGFBQWE7RUFDYixtQkFBbUI7RUFDbkIsU0FBUztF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QUNFLGdCQUFnQjtFQUNsQjtFQUNBO0lBQ0UsaUJBQWlCO0lBQ2pCLGFBQWE7RUFDZjtFQUNBO0lBQ0UsdUJBQXVCO0VBQ3pCO0VBQ0E7SUFDRSxhQUFhO0VBQ2Y7RUFDQTtJQUNFLG9EQUFvRDtJQUNwRCxRQUFRO0VBQ1Y7RUFDQTtJQUNFLGNBQWM7RUFDaEI7RUFDQTtJQUNFLFdBQVc7RUFDYjtFQUNBO0lBQ0UsY0FBYztFQUNoQjtFQUNBO0lBQ0UsY0FBYztJQUNkLFdBQVc7RUFDYjtFQUNBO0lBQ0UsY0FBYztJQUNkLFdBQVc7RUFDYjtFQUNBO0lBQ0UsY0FBYztJQUNkLFdBQVc7RUFDYjtFQUNBO0lBQ0UsY0FBYztJQUNkLFdBQVc7RUFDYjtBQUNGXCIsXCJzb3VyY2VzQ29udGVudFwiOltcIioge1xcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcXG59XFxuOnJvb3Qge1xcbiAgZm9udC1mYW1pbHk6XFxuICAgIHN5c3RlbS11aSxcXG4gICAgLWFwcGxlLXN5c3RlbSxcXG4gICAgc2Fucy1zZXJpZjtcXG4gIGNvbG9yOiAjMjYzNjMwO1xcbiAgYmFja2dyb3VuZDogI2Y1ZjVmMTtcXG59XFxuYm9keSB7XFxuICBtYXJnaW46IDA7XFxufVxcbmJ1dHRvbixcXG5pbnB1dCxcXG5zZWxlY3Qge1xcbiAgZm9udDogaW5oZXJpdDtcXG59XFxuYnV0dG9uIHtcXG4gIGN1cnNvcjogcG9pbnRlcjtcXG59XFxuYnV0dG9uOmZvY3VzLXZpc2libGUsXFxuaW5wdXQ6Zm9jdXMtdmlzaWJsZSxcXG5zZWxlY3Q6Zm9jdXMtdmlzaWJsZSxcXG5bdGFiaW5kZXhdOmZvY3VzLXZpc2libGUge1xcbiAgb3V0bGluZTogM3B4IHNvbGlkICNkNWEzNGM7XFxuICBvdXRsaW5lLW9mZnNldDogMnB4O1xcbn1cXG4uY29udGFpbmVyIHtcXG4gIG1pbi1oZWlnaHQ6IDEwMHZoO1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XFxufVxcbi5jb250ZW50IHtcXG4gIGZsZXg6IDE7XFxuICBkaXNwbGF5OiBncmlkO1xcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAyNjBweCBtaW5tYXgoMCwgMWZyKTtcXG4gIGdyaWQtdGVtcGxhdGUtcm93czogYXV0byAxZnI7XFxufVxcbi5tZW51LWl0ZW1zIHtcXG4gIGdyaWQtcm93OiAxIC8gMztcXG4gIGJhY2tncm91bmQ6ICNlOWVlZTk7XFxuICBwYWRkaW5nOiAzMnB4IDIycHg7XFxuICBib3JkZXItcmlnaHQ6IDFweCBzb2xpZCAjZDdlMGQ4O1xcbn1cXG4ubWVudS1pdGVtcyA+IGgzIHtcXG4gIG1hcmdpbjogMCAwIDMycHg7XFxuICBmb250LXNpemU6IDEuMzVyZW07XFxuICBsZXR0ZXItc3BhY2luZzogLTAuMDNlbTtcXG59XFxuLmFsbC1wcm9qZWN0cyxcXG4udG9kYXktcHJvamVjdHMsXFxuLnByb2plY3QtbGlzdCA+IGRpdiB7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIGdhcDogMTBweDtcXG4gIG1hcmdpbjogNXB4IDA7XFxufVxcbi5tZW51LWl0ZW1zIGlucHV0W3R5cGU9XFxcImNvbG9yXFxcIl0ge1xcbiAgZmxleDogbm9uZTtcXG4gIHdpZHRoOiAyNnB4O1xcbiAgaGVpZ2h0OiAyNnB4O1xcbiAgYm9yZGVyOiAwO1xcbiAgcGFkZGluZzogMDtcXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xcbiAgY3Vyc29yOiBwb2ludGVyO1xcbn1cXG4ubWVudS1pdGVtcyBwLFxcbi5wcm9qZWN0LWxpc3Qgc3BhbiB7XFxuICBtYXJnaW46IDA7XFxuICBwYWRkaW5nOiA5cHggMTJweDtcXG4gIGJvcmRlci1yYWRpdXM6IDdweDtcXG4gIGZsZXg6IDE7XFxuICBjdXJzb3I6IHBvaW50ZXI7XFxuICBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTtcXG59XFxuLm1lbnUtaXRlbXMgcDpob3ZlcixcXG4ucHJvamVjdC1saXN0IHNwYW46aG92ZXIge1xcbiAgYmFja2dyb3VuZDogI2RjZTZkZDtcXG59XFxuLm1lbnUtaXRlbXMgcFtzdHlsZSo9XFxcImJhY2tncm91bmRcXFwiXSxcXG4ucHJvamVjdC1saXN0IHNwYW5bc3R5bGUqPVxcXCJiYWNrZ3JvdW5kXFxcIl0ge1xcbiAgY29sb3I6IHdoaXRlO1xcbn1cXG4ucHJvamVjdHMge1xcbiAgbWFyZ2luLXRvcDogMzZweDtcXG59XFxuLnByb2plY3RzIGgzIHtcXG4gIG1hcmdpbjogMCAwIDEycHg7XFxuICBmb250LXNpemU6IDAuNzhyZW07XFxuICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xcbiAgbGV0dGVyLXNwYWNpbmc6IDAuMWVtO1xcbiAgY29sb3I6ICM2MTc0NmE7XFxufVxcbi5hZGQtaWNvbi1zbWFsbCxcXG4ucmVzZXQtcHJvamVjdHMgYnV0dG9uIHtcXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyOiAwO1xcbiAgY29sb3I6ICM0MDVmNTA7XFxuICBwYWRkaW5nOiA5cHggMDtcXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XFxufVxcbi5yZXNldC1wcm9qZWN0cyB7XFxuICBtYXJnaW4tdG9wOiAyNHB4O1xcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNjY2Q5Y2U7XFxuICBwYWRkaW5nLXRvcDogMTJweDtcXG59XFxuLnJlc2V0LXByb2plY3RzIGJ1dHRvbiB7XFxuICBjb2xvcjogIzdhNTE0ZDtcXG4gIGZvbnQtc2l6ZTogMC44NXJlbTtcXG59XFxuLnByb2plY3QtdmlldyB7XFxuICBwYWRkaW5nOiAzNHB4IGNsYW1wKDI0cHgsIDV2dywgNjhweCk7XFxuICBtaW4taGVpZ2h0OiAxNDVweDtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBhbGlnbi1pdGVtczogZW5kO1xcbn1cXG4ucHJvamVjdC12aWV3IGgxIHtcXG4gIG1hcmdpbjogMDtcXG4gIGZvbnQtc2l6ZTogY2xhbXAoMS44cmVtLCA0dncsIDIuNnJlbSk7XFxuICBjb2xvcjogI2ZmZjtcXG4gIHRleHQtc2hhZG93OiAwIDFweCA0cHggIzAwMDk7XFxuICBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTtcXG59XFxuLnRvZG8tbGlzdCB7XFxuICBwYWRkaW5nOiAzMnB4IGNsYW1wKDI0cHgsIDV2dywgNjhweCkgNDhweDtcXG4gIG1pbi13aWR0aDogMDtcXG59XFxuLm5hdi10aXRsZSxcXG4uVG9kby1saXN0ID4gZGl2IHtcXG4gIGRpc3BsYXk6IGdyaWQ7XFxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDI1cHggbWlubWF4KDEzMHB4LCAyZnIpIG1pbm1heCg5MHB4LCAxZnIpIG1pbm1heChcXG4gICAgICA4NXB4LFxcbiAgICAgIDAuOGZyXFxuICAgICkgbWlubWF4KDEwMHB4LCAxZnIpIDMycHggMzJweDtcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxuICBnYXA6IDEwcHg7XFxufVxcbi5uYXYtdGl0bGUge1xcbiAgcGFkZGluZzogMCAxNnB4IDEycHg7XFxuICBjb2xvcjogIzZlN2Y3NDtcXG4gIGZvbnQtc2l6ZTogMC43NXJlbTtcXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XFxuICBsZXR0ZXItc3BhY2luZzogMC4wOGVtO1xcbiAgZm9udC13ZWlnaHQ6IDcwMDtcXG59XFxuLm5hdi10aXRsZSBzcGFuOmZpcnN0LWNoaWxkIHtcXG4gIGdyaWQtY29sdW1uOiAyO1xcbn1cXG4uVG9kby1saXN0IHtcXG4gIGRpc3BsYXk6IGdyaWQ7XFxuICBnYXA6IDhweDtcXG59XFxuLlRvZG8tbGlzdCA+IGRpdiB7XFxuICBiYWNrZ3JvdW5kOiB3aGl0ZTtcXG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMGU3ZTA7XFxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xcbiAgcGFkZGluZzogMTRweCAxNnB4O1xcbiAgbWluLWhlaWdodDogNjBweDtcXG59XFxuLlRvZG8tbGlzdCA+IGRpdiA+IGxhYmVsIHtcXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XFxuICBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTtcXG59XFxuLlRvZG8tbGlzdCA+IGRpdiA+IHNwYW4ge1xcbiAgZm9udC1zaXplOiAwLjg2cmVtO1xcbiAgb3ZlcmZsb3ctd3JhcDogYW55d2hlcmU7XFxufVxcbi5Ub2RvLWxpc3QgPiBkaXYgPiBzcGFuOm50aC1jaGlsZCg0KSxcXG4uVG9kby1saXN0ID4gZGl2ID4gc3BhbjpudGgtY2hpbGQoNSkge1xcbiAgYm9yZGVyLXJhZGl1czogNXB4O1xcbiAgcGFkZGluZzogNXB4IDdweDtcXG4gIHdpZHRoOiBmaXQtY29udGVudDtcXG59XFxuLlRvZG8tbGlzdCA+IGRpdiA+IHNwYW5bc3R5bGUqPVxcXCJiYWNrZ3JvdW5kXFxcIl0ge1xcbiAgY29sb3I6IHdoaXRlO1xcbn1cXG4uVG9kby1saXN0IGltZyB7XFxuICB3aWR0aDogMjJweDtcXG4gIGhlaWdodDogMjJweDtcXG4gIG9iamVjdC1maXQ6IGNvbnRhaW47XFxuICBjdXJzb3I6IHBvaW50ZXI7XFxufVxcbi5teUNoZWNrYm94IHtcXG4gIHdpZHRoOiAxOHB4O1xcbiAgaGVpZ2h0OiAxOHB4O1xcbiAgYWNjZW50LWNvbG9yOiAjNDA1ZjUwO1xcbiAgY3Vyc29yOiBwb2ludGVyO1xcbn1cXG4uYWRkLWljb24tbGFyZ2UsXFxuZGlhbG9nIGJ1dHRvbiB7XFxuICBib3JkZXI6IDA7XFxuICBib3JkZXItcmFkaXVzOiA4cHg7XFxuICBiYWNrZ3JvdW5kOiAjNDA1ZjUwO1xcbiAgY29sb3I6IHdoaXRlO1xcbiAgcGFkZGluZzogMTFweCAxN3B4O1xcbiAgZm9udC13ZWlnaHQ6IDY1MDtcXG59XFxuLmFkZC1pY29uLWxhcmdlIHtcXG4gIG1hcmdpbi10b3A6IDIycHg7XFxufVxcbi5hZGQtaWNvbi1sYXJnZTpob3ZlcixcXG5kaWFsb2cgYnV0dG9uOmhvdmVyIHtcXG4gIGJhY2tncm91bmQ6ICMyZjRiM2U7XFxufVxcbmRpYWxvZyB7XFxuICBwb3NpdGlvbjogZml4ZWQ7XFxuICBtYXJnaW46IGF1dG87XFxuICB3aWR0aDogbWluKDQyMHB4LCBjYWxjKDEwMCUgLSAzMnB4KSk7XFxuICBib3JkZXI6IDFweCBzb2xpZCAjZGNlNWRkO1xcbiAgYm9yZGVyLXJhZGl1czogMTRweDtcXG4gIGJveC1zaGFkb3c6IDAgMTZweCA2MHB4ICMyNjM2MzAzMztcXG4gIHBhZGRpbmc6IDI4cHg7XFxuICBjb2xvcjogIzI2MzYzMDtcXG59XFxuZGlhbG9nIGZvcm0ge1xcbiAgZGlzcGxheTogZ3JpZDtcXG4gIGdhcDogMTVweDtcXG59XFxuZGlhbG9nIGxlZ2VuZCB7XFxuICBmb250LXNpemU6IDEuNHJlbTtcXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XFxuICBtYXJnaW4tYm90dG9tOiA2cHg7XFxufVxcbmRpYWxvZyBmb3JtID4gZGl2Om5vdCguYnV0dG9uKSB7XFxuICBkaXNwbGF5OiBncmlkO1xcbiAgZ2FwOiA2cHg7XFxufVxcbmRpYWxvZyBsYWJlbCB7XFxuICBmb250LXNpemU6IDAuODVyZW07XFxuICBmb250LXdlaWdodDogNjAwO1xcbn1cXG5kaWFsb2cgaW5wdXQsXFxuZGlhbG9nIHNlbGVjdCB7XFxuICB3aWR0aDogMTAwJTtcXG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ4Y2U7XFxuICBib3JkZXItcmFkaXVzOiA3cHg7XFxuICBwYWRkaW5nOiAxMHB4O1xcbiAgYmFja2dyb3VuZDogd2hpdGU7XFxuICBjb2xvcjogaW5oZXJpdDtcXG59XFxuZGlhbG9nIC5idXR0b24ge1xcbiAgbWFyZ2luLXRvcDogNXB4O1xcbn1cXG5mb290ZXIge1xcbiAgYmFja2dyb3VuZDogI2U5ZWVlOTtcXG4gIGNvbG9yOiAjNjE3NDZhO1xcbiAgcGFkZGluZzogMTZweCAyNHB4O1xcbiAgZm9udC1zaXplOiAwLjhyZW07XFxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XFxuICBib3JkZXItdG9wOiAxcHggc29saWQgI2Q3ZTBkODtcXG59XFxuQG1lZGlhIChtYXgtd2lkdGg6IDcwMHB4KSB7XFxuICAuY29udGVudCB7XFxuICAgIGRpc3BsYXk6IGJsb2NrO1xcbiAgfVxcbiAgLm1lbnUtaXRlbXMge1xcbiAgICBwYWRkaW5nOiAyMHB4O1xcbiAgICBib3JkZXItcmlnaHQ6IDA7XFxuICB9XFxuICAubWVudS1pdGVtcyA+IGgzIHtcXG4gICAgbWFyZ2luLWJvdHRvbTogMTZweDtcXG4gIH1cXG4gIC5wcm9qZWN0cyB7XFxuICAgIG1hcmdpbi10b3A6IDIwcHg7XFxuICB9XFxuICAucHJvamVjdC12aWV3IHtcXG4gICAgbWluLWhlaWdodDogMTAwcHg7XFxuICAgIHBhZGRpbmc6IDI0cHg7XFxuICB9XFxuICAudG9kby1saXN0IHtcXG4gICAgcGFkZGluZzogMjRweCAxNnB4IDM2cHg7XFxuICB9XFxuICAubmF2LXRpdGxlIHtcXG4gICAgZGlzcGxheTogbm9uZTtcXG4gIH1cXG4gIC5Ub2RvLWxpc3QgPiBkaXYge1xcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDI0cHggbWlubWF4KDAsIDFmcikgMzJweCAzMnB4O1xcbiAgICBnYXA6IDhweDtcXG4gIH1cXG4gIC5Ub2RvLWxpc3QgPiBkaXYgPiBsYWJlbCB7XFxuICAgIGdyaWQtY29sdW1uOiAyO1xcbiAgfVxcbiAgLlRvZG8tbGlzdCA+IGRpdiA+IHNwYW4ge1xcbiAgICBncmlkLXJvdzogMjtcXG4gIH1cXG4gIC5Ub2RvLWxpc3QgPiBkaXYgPiBzcGFuOm50aC1jaGlsZCgzKSB7XFxuICAgIGdyaWQtY29sdW1uOiAyO1xcbiAgfVxcbiAgLlRvZG8tbGlzdCA+IGRpdiA+IHNwYW46bnRoLWNoaWxkKDQpIHtcXG4gICAgZ3JpZC1jb2x1bW46IDM7XFxuICAgIGdyaWQtcm93OiAzO1xcbiAgfVxcbiAgLlRvZG8tbGlzdCA+IGRpdiA+IHNwYW46bnRoLWNoaWxkKDUpIHtcXG4gICAgZ3JpZC1jb2x1bW46IDI7XFxuICAgIGdyaWQtcm93OiAzO1xcbiAgfVxcbiAgLlRvZG8tbGlzdCA+IGRpdiA+IGRpdjpudGgtY2hpbGQoNikge1xcbiAgICBncmlkLWNvbHVtbjogMztcXG4gICAgZ3JpZC1yb3c6IDE7XFxuICB9XFxuICAuVG9kby1saXN0ID4gZGl2ID4gZGl2Om50aC1jaGlsZCg3KSB7XFxuICAgIGdyaWQtY29sdW1uOiA0O1xcbiAgICBncmlkLXJvdzogMTtcXG4gIH1cXG59XFxuXCJdLFwic291cmNlUm9vdFwiOlwiXCJ9XSk7XG4vLyBFeHBvcnRzXG5leHBvcnQgZGVmYXVsdCBfX19DU1NfTE9BREVSX0VYUE9SVF9fXztcbiIsIlwidXNlIHN0cmljdFwiO1xuXG4vKlxuICBNSVQgTGljZW5zZSBodHRwOi8vd3d3Lm9wZW5zb3VyY2Uub3JnL2xpY2Vuc2VzL21pdC1saWNlbnNlLnBocFxuICBBdXRob3IgVG9iaWFzIEtvcHBlcnMgQHNva3JhXG4qL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoY3NzV2l0aE1hcHBpbmdUb1N0cmluZykge1xuICB2YXIgbGlzdCA9IFtdO1xuXG4gIC8vIHJldHVybiB0aGUgbGlzdCBvZiBtb2R1bGVzIGFzIGNzcyBzdHJpbmdcbiAgbGlzdC50b1N0cmluZyA9IGZ1bmN0aW9uIHRvU3RyaW5nKCkge1xuICAgIHJldHVybiB0aGlzLm1hcChmdW5jdGlvbiAoaXRlbSkge1xuICAgICAgdmFyIGNvbnRlbnQgPSBcIlwiO1xuICAgICAgdmFyIG5lZWRMYXllciA9IHR5cGVvZiBpdGVtWzVdICE9PSBcInVuZGVmaW5lZFwiO1xuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KGl0ZW1bNF0sIFwiKSB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bMl0pIHtcbiAgICAgICAgY29udGVudCArPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKTtcbiAgICAgIH1cbiAgICAgIGlmIChuZWVkTGF5ZXIpIHtcbiAgICAgICAgY29udGVudCArPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgY29udGVudCArPSBjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKGl0ZW0pO1xuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bMl0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIGlmIChpdGVtWzRdKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICByZXR1cm4gY29udGVudDtcbiAgICB9KS5qb2luKFwiXCIpO1xuICB9O1xuXG4gIC8vIGltcG9ydCBhIGxpc3Qgb2YgbW9kdWxlcyBpbnRvIHRoZSBsaXN0XG4gIGxpc3QuaSA9IGZ1bmN0aW9uIGkobW9kdWxlcywgbWVkaWEsIGRlZHVwZSwgc3VwcG9ydHMsIGxheWVyKSB7XG4gICAgaWYgKHR5cGVvZiBtb2R1bGVzID09PSBcInN0cmluZ1wiKSB7XG4gICAgICBtb2R1bGVzID0gW1tudWxsLCBtb2R1bGVzLCB1bmRlZmluZWRdXTtcbiAgICB9XG4gICAgdmFyIGFscmVhZHlJbXBvcnRlZE1vZHVsZXMgPSB7fTtcbiAgICBpZiAoZGVkdXBlKSB7XG4gICAgICBmb3IgKHZhciBrID0gMDsgayA8IHRoaXMubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgdmFyIGlkID0gdGhpc1trXVswXTtcbiAgICAgICAgaWYgKGlkICE9IG51bGwpIHtcbiAgICAgICAgICBhbHJlYWR5SW1wb3J0ZWRNb2R1bGVzW2lkXSA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZm9yICh2YXIgX2sgPSAwOyBfayA8IG1vZHVsZXMubGVuZ3RoOyBfaysrKSB7XG4gICAgICB2YXIgaXRlbSA9IFtdLmNvbmNhdChtb2R1bGVzW19rXSk7XG4gICAgICBpZiAoZGVkdXBlICYmIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaXRlbVswXV0pIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAodHlwZW9mIGxheWVyICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgaXRlbVs1XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICAgIGl0ZW1bNV0gPSBsYXllcjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAbGF5ZXJcIi5jb25jYXQoaXRlbVs1XS5sZW5ndGggPiAwID8gXCIgXCIuY29uY2F0KGl0ZW1bNV0pIDogXCJcIiwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bNV0gPSBsYXllcjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKG1lZGlhKSB7XG4gICAgICAgIGlmICghaXRlbVsyXSkge1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAbWVkaWEgXCIuY29uY2F0KGl0ZW1bMl0sIFwiIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzJdID0gbWVkaWE7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChzdXBwb3J0cykge1xuICAgICAgICBpZiAoIWl0ZW1bNF0pIHtcbiAgICAgICAgICBpdGVtWzRdID0gXCJcIi5jb25jYXQoc3VwcG9ydHMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KGl0ZW1bNF0sIFwiKSB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs0XSA9IHN1cHBvcnRzO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBsaXN0LnB1c2goaXRlbSk7XG4gICAgfVxuICB9O1xuICByZXR1cm4gbGlzdDtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0ZW0pIHtcbiAgdmFyIGNvbnRlbnQgPSBpdGVtWzFdO1xuICB2YXIgY3NzTWFwcGluZyA9IGl0ZW1bM107XG4gIGlmICghY3NzTWFwcGluZykge1xuICAgIHJldHVybiBjb250ZW50O1xuICB9XG4gIGlmICh0eXBlb2YgYnRvYSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgdmFyIGJhc2U2NCA9IGJ0b2EodW5lc2NhcGUoZW5jb2RlVVJJQ29tcG9uZW50KEpTT04uc3RyaW5naWZ5KGNzc01hcHBpbmcpKSkpO1xuICAgIHZhciBkYXRhID0gXCJzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtjaGFyc2V0PXV0Zi04O2Jhc2U2NCxcIi5jb25jYXQoYmFzZTY0KTtcbiAgICB2YXIgc291cmNlTWFwcGluZyA9IFwiLyojIFwiLmNvbmNhdChkYXRhLCBcIiAqL1wiKTtcbiAgICByZXR1cm4gW2NvbnRlbnRdLmNvbmNhdChbc291cmNlTWFwcGluZ10pLmpvaW4oXCJcXG5cIik7XG4gIH1cbiAgcmV0dXJuIFtjb250ZW50XS5qb2luKFwiXFxuXCIpO1xufTsiLCJcbiAgICAgIGltcG9ydCBBUEkgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanNcIjtcbiAgICAgIGltcG9ydCBkb21BUEkgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZURvbUFQSS5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydEZuIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qc1wiO1xuICAgICAgaW1wb3J0IHNldEF0dHJpYnV0ZXMgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMuanNcIjtcbiAgICAgIGltcG9ydCBpbnNlcnRTdHlsZUVsZW1lbnQgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRTdHlsZUVsZW1lbnQuanNcIjtcbiAgICAgIGltcG9ydCBzdHlsZVRhZ1RyYW5zZm9ybUZuIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanNcIjtcbiAgICAgIGltcG9ydCBjb250ZW50LCAqIGFzIG5hbWVkRXhwb3J0IGZyb20gXCIhIS4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vc3R5bGUuY3NzXCI7XG4gICAgICBcbiAgICAgIFxuXG52YXIgb3B0aW9ucyA9IHt9O1xuXG5vcHRpb25zLnN0eWxlVGFnVHJhbnNmb3JtID0gc3R5bGVUYWdUcmFuc2Zvcm1Gbjtcbm9wdGlvbnMuc2V0QXR0cmlidXRlcyA9IHNldEF0dHJpYnV0ZXM7XG5vcHRpb25zLmluc2VydCA9IGluc2VydEZuLmJpbmQobnVsbCwgXCJoZWFkXCIpO1xub3B0aW9ucy5kb21BUEkgPSBkb21BUEk7XG5vcHRpb25zLmluc2VydFN0eWxlRWxlbWVudCA9IGluc2VydFN0eWxlRWxlbWVudDtcblxudmFyIHVwZGF0ZSA9IEFQSShjb250ZW50LCBvcHRpb25zKTtcblxuXG5cbmV4cG9ydCAqIGZyb20gXCIhIS4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vc3R5bGUuY3NzXCI7XG4gICAgICAgZXhwb3J0IGRlZmF1bHQgY29udGVudCAmJiBjb250ZW50LmxvY2FscyA/IGNvbnRlbnQubG9jYWxzIDogdW5kZWZpbmVkO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciBzdHlsZXNJbkRPTSA9IFtdO1xuZnVuY3Rpb24gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcikge1xuICB2YXIgcmVzdWx0ID0gLTE7XG4gIGZvciAodmFyIGkgPSAwOyBpIDwgc3R5bGVzSW5ET00ubGVuZ3RoOyBpKyspIHtcbiAgICBpZiAoc3R5bGVzSW5ET01baV0uaWRlbnRpZmllciA9PT0gaWRlbnRpZmllcikge1xuICAgICAgcmVzdWx0ID0gaTtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuICByZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gbW9kdWxlc1RvRG9tKGxpc3QsIG9wdGlvbnMpIHtcbiAgdmFyIGlkQ291bnRNYXAgPSB7fTtcbiAgdmFyIGlkZW50aWZpZXJzID0gW107XG4gIGZvciAodmFyIGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuICAgIHZhciBpdGVtID0gbGlzdFtpXTtcbiAgICB2YXIgaWQgPSBvcHRpb25zLmJhc2UgPyBpdGVtWzBdICsgb3B0aW9ucy5iYXNlIDogaXRlbVswXTtcbiAgICB2YXIgY291bnQgPSBpZENvdW50TWFwW2lkXSB8fCAwO1xuICAgIHZhciBpZGVudGlmaWVyID0gXCJcIi5jb25jYXQoaWQsIFwiIFwiKS5jb25jYXQoY291bnQpO1xuICAgIGlkQ291bnRNYXBbaWRdID0gY291bnQgKyAxO1xuICAgIHZhciBpbmRleEJ5SWRlbnRpZmllciA9IGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpO1xuICAgIHZhciBvYmogPSB7XG4gICAgICBjc3M6IGl0ZW1bMV0sXG4gICAgICBtZWRpYTogaXRlbVsyXSxcbiAgICAgIHNvdXJjZU1hcDogaXRlbVszXSxcbiAgICAgIHN1cHBvcnRzOiBpdGVtWzRdLFxuICAgICAgbGF5ZXI6IGl0ZW1bNV1cbiAgICB9O1xuICAgIGlmIChpbmRleEJ5SWRlbnRpZmllciAhPT0gLTEpIHtcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4QnlJZGVudGlmaWVyXS5yZWZlcmVuY2VzKys7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleEJ5SWRlbnRpZmllcl0udXBkYXRlcihvYmopO1xuICAgIH0gZWxzZSB7XG4gICAgICB2YXIgdXBkYXRlciA9IGFkZEVsZW1lbnRTdHlsZShvYmosIG9wdGlvbnMpO1xuICAgICAgb3B0aW9ucy5ieUluZGV4ID0gaTtcbiAgICAgIHN0eWxlc0luRE9NLnNwbGljZShpLCAwLCB7XG4gICAgICAgIGlkZW50aWZpZXI6IGlkZW50aWZpZXIsXG4gICAgICAgIHVwZGF0ZXI6IHVwZGF0ZXIsXG4gICAgICAgIHJlZmVyZW5jZXM6IDFcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZGVudGlmaWVycy5wdXNoKGlkZW50aWZpZXIpO1xuICB9XG4gIHJldHVybiBpZGVudGlmaWVycztcbn1cbmZ1bmN0aW9uIGFkZEVsZW1lbnRTdHlsZShvYmosIG9wdGlvbnMpIHtcbiAgdmFyIGFwaSA9IG9wdGlvbnMuZG9tQVBJKG9wdGlvbnMpO1xuICBhcGkudXBkYXRlKG9iaik7XG4gIHZhciB1cGRhdGVyID0gZnVuY3Rpb24gdXBkYXRlcihuZXdPYmopIHtcbiAgICBpZiAobmV3T2JqKSB7XG4gICAgICBpZiAobmV3T2JqLmNzcyA9PT0gb2JqLmNzcyAmJiBuZXdPYmoubWVkaWEgPT09IG9iai5tZWRpYSAmJiBuZXdPYmouc291cmNlTWFwID09PSBvYmouc291cmNlTWFwICYmIG5ld09iai5zdXBwb3J0cyA9PT0gb2JqLnN1cHBvcnRzICYmIG5ld09iai5sYXllciA9PT0gb2JqLmxheWVyKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGFwaS51cGRhdGUob2JqID0gbmV3T2JqKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXBpLnJlbW92ZSgpO1xuICAgIH1cbiAgfTtcbiAgcmV0dXJuIHVwZGF0ZXI7XG59XG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChsaXN0LCBvcHRpb25zKSB7XG4gIG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuICBsaXN0ID0gbGlzdCB8fCBbXTtcbiAgdmFyIGxhc3RJZGVudGlmaWVycyA9IG1vZHVsZXNUb0RvbShsaXN0LCBvcHRpb25zKTtcbiAgcmV0dXJuIGZ1bmN0aW9uIHVwZGF0ZShuZXdMaXN0KSB7XG4gICAgbmV3TGlzdCA9IG5ld0xpc3QgfHwgW107XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsYXN0SWRlbnRpZmllcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHZhciBpZGVudGlmaWVyID0gbGFzdElkZW50aWZpZXJzW2ldO1xuICAgICAgdmFyIGluZGV4ID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcik7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleF0ucmVmZXJlbmNlcy0tO1xuICAgIH1cbiAgICB2YXIgbmV3TGFzdElkZW50aWZpZXJzID0gbW9kdWxlc1RvRG9tKG5ld0xpc3QsIG9wdGlvbnMpO1xuICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBsYXN0SWRlbnRpZmllcnMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICB2YXIgX2lkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbX2ldO1xuICAgICAgdmFyIF9pbmRleCA9IGdldEluZGV4QnlJZGVudGlmaWVyKF9pZGVudGlmaWVyKTtcbiAgICAgIGlmIChzdHlsZXNJbkRPTVtfaW5kZXhdLnJlZmVyZW5jZXMgPT09IDApIHtcbiAgICAgICAgc3R5bGVzSW5ET01bX2luZGV4XS51cGRhdGVyKCk7XG4gICAgICAgIHN0eWxlc0luRE9NLnNwbGljZShfaW5kZXgsIDEpO1xuICAgICAgfVxuICAgIH1cbiAgICBsYXN0SWRlbnRpZmllcnMgPSBuZXdMYXN0SWRlbnRpZmllcnM7XG4gIH07XG59OyIsIlwidXNlIHN0cmljdFwiO1xuXG52YXIgbWVtbyA9IHt9O1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGdldFRhcmdldCh0YXJnZXQpIHtcbiAgaWYgKHR5cGVvZiBtZW1vW3RhcmdldF0gPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICB2YXIgc3R5bGVUYXJnZXQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKHRhcmdldCk7XG5cbiAgICAvLyBTcGVjaWFsIGNhc2UgdG8gcmV0dXJuIGhlYWQgb2YgaWZyYW1lIGluc3RlYWQgb2YgaWZyYW1lIGl0c2VsZlxuICAgIGlmICh3aW5kb3cuSFRNTElGcmFtZUVsZW1lbnQgJiYgc3R5bGVUYXJnZXQgaW5zdGFuY2VvZiB3aW5kb3cuSFRNTElGcmFtZUVsZW1lbnQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIC8vIFRoaXMgd2lsbCB0aHJvdyBhbiBleGNlcHRpb24gaWYgYWNjZXNzIHRvIGlmcmFtZSBpcyBibG9ja2VkXG4gICAgICAgIC8vIGR1ZSB0byBjcm9zcy1vcmlnaW4gcmVzdHJpY3Rpb25zXG4gICAgICAgIHN0eWxlVGFyZ2V0ID0gc3R5bGVUYXJnZXQuY29udGVudERvY3VtZW50LmhlYWQ7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIC8vIGlzdGFuYnVsIGlnbm9yZSBuZXh0XG4gICAgICAgIHN0eWxlVGFyZ2V0ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG4gICAgbWVtb1t0YXJnZXRdID0gc3R5bGVUYXJnZXQ7XG4gIH1cbiAgcmV0dXJuIG1lbW9bdGFyZ2V0XTtcbn1cblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBpbnNlcnRCeVNlbGVjdG9yKGluc2VydCwgc3R5bGUpIHtcbiAgdmFyIHRhcmdldCA9IGdldFRhcmdldChpbnNlcnQpO1xuICBpZiAoIXRhcmdldCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIkNvdWxkbid0IGZpbmQgYSBzdHlsZSB0YXJnZXQuIFRoaXMgcHJvYmFibHkgbWVhbnMgdGhhdCB0aGUgdmFsdWUgZm9yIHRoZSAnaW5zZXJ0JyBwYXJhbWV0ZXIgaXMgaW52YWxpZC5cIik7XG4gIH1cbiAgdGFyZ2V0LmFwcGVuZENoaWxkKHN0eWxlKTtcbn1cbm1vZHVsZS5leHBvcnRzID0gaW5zZXJ0QnlTZWxlY3RvcjsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBpbnNlcnRTdHlsZUVsZW1lbnQob3B0aW9ucykge1xuICB2YXIgZWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKTtcbiAgb3B0aW9ucy5zZXRBdHRyaWJ1dGVzKGVsZW1lbnQsIG9wdGlvbnMuYXR0cmlidXRlcyk7XG4gIG9wdGlvbnMuaW5zZXJ0KGVsZW1lbnQsIG9wdGlvbnMub3B0aW9ucyk7XG4gIHJldHVybiBlbGVtZW50O1xufVxubW9kdWxlLmV4cG9ydHMgPSBpbnNlcnRTdHlsZUVsZW1lbnQ7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzKHN0eWxlRWxlbWVudCkge1xuICB2YXIgbm9uY2UgPSB0eXBlb2YgX193ZWJwYWNrX25vbmNlX18gIT09IFwidW5kZWZpbmVkXCIgPyBfX3dlYnBhY2tfbm9uY2VfXyA6IG51bGw7XG4gIGlmIChub25jZSkge1xuICAgIHN0eWxlRWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJub25jZVwiLCBub25jZSk7XG4gIH1cbn1cbm1vZHVsZS5leHBvcnRzID0gc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGFwcGx5KHN0eWxlRWxlbWVudCwgb3B0aW9ucywgb2JqKSB7XG4gIHZhciBjc3MgPSBcIlwiO1xuICBpZiAob2JqLnN1cHBvcnRzKSB7XG4gICAgY3NzICs9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQob2JqLnN1cHBvcnRzLCBcIikge1wiKTtcbiAgfVxuICBpZiAob2JqLm1lZGlhKSB7XG4gICAgY3NzICs9IFwiQG1lZGlhIFwiLmNvbmNhdChvYmoubWVkaWEsIFwiIHtcIik7XG4gIH1cbiAgdmFyIG5lZWRMYXllciA9IHR5cGVvZiBvYmoubGF5ZXIgIT09IFwidW5kZWZpbmVkXCI7XG4gIGlmIChuZWVkTGF5ZXIpIHtcbiAgICBjc3MgKz0gXCJAbGF5ZXJcIi5jb25jYXQob2JqLmxheWVyLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQob2JqLmxheWVyKSA6IFwiXCIsIFwiIHtcIik7XG4gIH1cbiAgY3NzICs9IG9iai5jc3M7XG4gIGlmIChuZWVkTGF5ZXIpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cbiAgaWYgKG9iai5tZWRpYSkge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuICBpZiAob2JqLnN1cHBvcnRzKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG4gIHZhciBzb3VyY2VNYXAgPSBvYmouc291cmNlTWFwO1xuICBpZiAoc291cmNlTWFwICYmIHR5cGVvZiBidG9hICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgY3NzICs9IFwiXFxuLyojIHNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2Jhc2U2NCxcIi5jb25jYXQoYnRvYSh1bmVzY2FwZShlbmNvZGVVUklDb21wb25lbnQoSlNPTi5zdHJpbmdpZnkoc291cmNlTWFwKSkpKSwgXCIgKi9cIik7XG4gIH1cblxuICAvLyBGb3Igb2xkIElFXG4gIC8qIGlzdGFuYnVsIGlnbm9yZSBpZiAgKi9cbiAgb3B0aW9ucy5zdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCwgb3B0aW9ucy5vcHRpb25zKTtcbn1cbmZ1bmN0aW9uIHJlbW92ZVN0eWxlRWxlbWVudChzdHlsZUVsZW1lbnQpIHtcbiAgLy8gaXN0YW5idWwgaWdub3JlIGlmXG4gIGlmIChzdHlsZUVsZW1lbnQucGFyZW50Tm9kZSA9PT0gbnVsbCkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBzdHlsZUVsZW1lbnQucGFyZW50Tm9kZS5yZW1vdmVDaGlsZChzdHlsZUVsZW1lbnQpO1xufVxuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGRvbUFQSShvcHRpb25zKSB7XG4gIGlmICh0eXBlb2YgZG9jdW1lbnQgPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICByZXR1cm4ge1xuICAgICAgdXBkYXRlOiBmdW5jdGlvbiB1cGRhdGUoKSB7fSxcbiAgICAgIHJlbW92ZTogZnVuY3Rpb24gcmVtb3ZlKCkge31cbiAgICB9O1xuICB9XG4gIHZhciBzdHlsZUVsZW1lbnQgPSBvcHRpb25zLmluc2VydFN0eWxlRWxlbWVudChvcHRpb25zKTtcbiAgcmV0dXJuIHtcbiAgICB1cGRhdGU6IGZ1bmN0aW9uIHVwZGF0ZShvYmopIHtcbiAgICAgIGFwcGx5KHN0eWxlRWxlbWVudCwgb3B0aW9ucywgb2JqKTtcbiAgICB9LFxuICAgIHJlbW92ZTogZnVuY3Rpb24gcmVtb3ZlKCkge1xuICAgICAgcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCk7XG4gICAgfVxuICB9O1xufVxubW9kdWxlLmV4cG9ydHMgPSBkb21BUEk7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gc3R5bGVUYWdUcmFuc2Zvcm0oY3NzLCBzdHlsZUVsZW1lbnQpIHtcbiAgaWYgKHN0eWxlRWxlbWVudC5zdHlsZVNoZWV0KSB7XG4gICAgc3R5bGVFbGVtZW50LnN0eWxlU2hlZXQuY3NzVGV4dCA9IGNzcztcbiAgfSBlbHNlIHtcbiAgICB3aGlsZSAoc3R5bGVFbGVtZW50LmZpcnN0Q2hpbGQpIHtcbiAgICAgIHN0eWxlRWxlbWVudC5yZW1vdmVDaGlsZChzdHlsZUVsZW1lbnQuZmlyc3RDaGlsZCk7XG4gICAgfVxuICAgIHN0eWxlRWxlbWVudC5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZShjc3MpKTtcbiAgfVxufVxubW9kdWxlLmV4cG9ydHMgPSBzdHlsZVRhZ1RyYW5zZm9ybTsiLCJpbXBvcnQgeyBwcm9qZWN0TGlzdCB9IGZyb20gXCIuL3Byb2plY3RzLmpzXCI7XG5pbXBvcnQgZWRpdEljb25JbWFnZSBmcm9tIFwiLi9pbWFnZXMvZWRpdC5wbmdcIjtcbmltcG9ydCByZW1vdmVJY29uSW1hZ2UgZnJvbSBcIi4vaW1hZ2VzL3JlbW92ZS5wbmdcIjtcbmltcG9ydCB7IFRvZG9JdGVtcyB9IGZyb20gXCIuL1RvZG8tbGlzdC5qc1wiO1xuaW1wb3J0IHsgbG9hZGluZ0Zyb21MUyB9IGZyb20gXCIuL2xvY2FsLXN0b3JhZ2UuanNcIjtcblxuLy8gRE9NIGluZGV4ZXMgbGluayByZW5kZXJlZCBwcm9qZWN0IGFuZCB0YXNrIHJvd3MgdG8gdGhlaXIgZGF0YSBhcnJheXMuXG5sZXQgcHJvamVjdENvdW50ZXIgPSAwO1xubGV0IHByb2plY3RDbGlja2VkID0gZmFsc2U7XG5sZXQgdG9kb0NvdW50ZXIgPSAwO1xubGV0IHByZXZpb3VzUHJvalNlbGVjdGVkID0gXCJcIjtcbmxldCB0b2RheURhdGU7XG4vL1JldHJpZXZlcyB0aGUgcHJvamVjdCBuYW1lIGdpdmVuIHdoaWxlIGNyZWF0aW5nIGEgbmV3IHByb2plY3RcbmZ1bmN0aW9uIGdldFByb2plY3ROYW1lKCkge1xuICBjb25zdCBwcm9qZWN0SW5wdXQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3Byb2plY3QtbmFtZVwiKTtcbiAgcmV0dXJuIHByb2plY3RJbnB1dDtcbn1cbi8vSXQgZ2V0cyB0aGUgaW5kZXggb2YgdGhlIHRvZG8gaXRlbSB3aGVyZSB0aGUgZGVsZXRlIGJ1dHRvbiBpcyBjbGlja2VkXG5mdW5jdGlvbiBnZXRSZW1vdmVkUHJvamVjdChlKSB7XG4gIGxldCBjbGlja2VkUGFyZW50Q29udGFpbmVyID0gZS50YXJnZXQucGFyZW50Tm9kZTtcbiAgbGV0IGNsaWNrZWRQYXJlbnRDb250YWluZXJJbmRleCA9XG4gICAgY2xpY2tlZFBhcmVudENvbnRhaW5lci5wYXJlbnROb2RlLmdldEF0dHJpYnV0ZShcImRhdGEtaW5kZXhcIik7XG4gIHJldHVybiBjbGlja2VkUGFyZW50Q29udGFpbmVySW5kZXg7XG59XG5cbi8vIGZ1bmN0aW9uIHJlbW92ZVByb2plY3RGcm9tRE9NKGluZGV4KXtcbi8vICAgICBsZXQgc2VsZWN0b3I9IGAucHJvamVjdC1saXN0PltkYXRhLWluZGV4PVwiJHtpbmRleH1cIl1gO1xuLy8gICAgIGxldCBpdGVtVG9SZW1vdmU9ZG9jdW1lbnQucXVlcnlTZWxlY3RvcihzZWxlY3Rvcik7XG4vLyAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnByb2plY3QtbGlzdCcpLnJlbW92ZUNoaWxkKGl0ZW1Ub1JlbW92ZSk7XG4vLyB9XG5cbmZ1bmN0aW9uIHNldE5ld0luZGV4KCkge1xuICBwcm9qZWN0Q291bnRlciA9IDA7XG4gIGxldCBteU5vZGVMaXN0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5wcm9qZWN0LWxpc3Q+ZGl2XCIpO1xuICBteU5vZGVMaXN0LmZvckVhY2goKGl0ZW0pID0+IHtcbiAgICBpdGVtLnNldEF0dHJpYnV0ZShcImRhdGEtaW5kZXhcIiwgcHJvamVjdENvdW50ZXIpO1xuICAgIHByb2plY3RDb3VudGVyICs9IDE7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBjbG9zZVByb2plY3REaWFsb2coKSB7XG4gIGNvbnN0IHByb2plY3REaWFsb2cgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI215LWRpYWxvZ1wiKTtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNteS1mb3JtXCIpLnJlc2V0KCk7XG4gIHByb2plY3REaWFsb2cuY2xvc2UoKTtcbn1cblxuZnVuY3Rpb24gYWRkUHJvamVjdERvbShjb2xvciwgcHJvamVjdE5hbWUpIHtcbiAgY29uc3QgcHJvamVjdENvbnRhaW5lciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucHJvamVjdC1saXN0XCIpO1xuICBjb25zdCBuZXdQcm9qZWN0Q29udGFpbmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcblxuICBjb25zdCBuZXdDb2xvcklucHV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcIklOUFVUXCIpO1xuICBjb25zdCBuZXdQcm9qZWN0TmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuXG4gIG5ld1Byb2plY3RDb250YWluZXIuc2V0QXR0cmlidXRlKFwiZGF0YS1pbmRleFwiLCBgJHtwcm9qZWN0Q291bnRlcn1gKTtcbiAgbmV3Q29sb3JJbnB1dC5zZXRBdHRyaWJ1dGUoXCJ0eXBlXCIsIFwiY29sb3JcIik7XG4gIG5ld0NvbG9ySW5wdXQuc2V0QXR0cmlidXRlKFwidmFsdWVcIiwgY29sb3IpO1xuICBuZXdDb2xvcklucHV0LnNldEF0dHJpYnV0ZShcImlkXCIsIGBjb2xvci1pbnB1dCR7cHJvamVjdENvdW50ZXJ9YCk7XG4gIG5ld0NvbG9ySW5wdXQuc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJteUNvbG9ySW5wdXRcIik7XG5cbiAgaWYgKCFsb2FkaW5nRnJvbUxTKSB7XG4gICAgbmV3UHJvamVjdE5hbWUudGV4dENvbnRlbnQgPSBgJHtwcm9qZWN0TGlzdFtwcm9qZWN0TGlzdC5sZW5ndGggLSAxXX1gO1xuICB9IGVsc2Uge1xuICAgIG5ld1Byb2plY3ROYW1lLnRleHRDb250ZW50ID0gYCR7cHJvamVjdE5hbWV9YDtcbiAgfVxuXG4gIG5ld1Byb2plY3RDb250YWluZXIuYXBwZW5kQ2hpbGQobmV3Q29sb3JJbnB1dCk7XG4gIG5ld1Byb2plY3RDb250YWluZXIuYXBwZW5kQ2hpbGQobmV3UHJvamVjdE5hbWUpO1xuICBwcm9qZWN0Q29udGFpbmVyLmFwcGVuZENoaWxkKG5ld1Byb2plY3RDb250YWluZXIpO1xuXG4gIHByb2plY3RDb3VudGVyICs9IDE7XG59XG4vL0ZpbmRzIHRoZSBpbmRleCBvZiBhbGwgdG9kbyBpdGVtcyB3aXRoIHRoZSBzYW1lIHByb2plY3QgbmFtZVxuZnVuY3Rpb24gZ2V0QWxsUmVsYXRlZFByb2plY3RJbmRleChlKSB7XG4gIGxldCByZWxhdGVkUHJvamVjdExpc3QgPSBbXTtcbiAgbGV0IGNsaWNrZWRQcm9qZWN0SW5kZXggPSBlLnRhcmdldC5wYXJlbnROb2RlLmdldEF0dHJpYnV0ZShcImRhdGEtaW5kZXhcIik7XG4gIGxldCBjbGlja2VkUHJvamVjdE5hbWUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgIGAucHJvamVjdC1saXN0PltkYXRhLWluZGV4PVwiJHtjbGlja2VkUHJvamVjdEluZGV4fVwiXT5zcGFuYCxcbiAgKS50ZXh0Q29udGVudDtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wcm9qZWN0LXZpZXc+aDFcIikudGV4dENvbnRlbnQgPSBjbGlja2VkUHJvamVjdE5hbWU7XG4gIFRvZG9JdGVtcy5tYXAoKGl0ZW0sIGluZGV4KSA9PiB7XG4gICAgaWYgKGl0ZW0ucHJvamVjdCA9PT0gY2xpY2tlZFByb2plY3ROYW1lKSB7XG4gICAgICByZWxhdGVkUHJvamVjdExpc3QucHVzaChpbmRleCk7XG4gICAgfVxuICB9KTtcbiAgcmV0dXJuIHJlbGF0ZWRQcm9qZWN0TGlzdDtcbn1cbi8vQWRkcyBhbGwgdG9kbyBpdGVtcyBpbnRvIHRoZSBET00gd2hlbiBhbGwgcHJvamVjdHMgaXMgY2xpY2tlZFxuLy8gUmVuZGVyIG9ubHkgdGhlIHRhc2sgaW5kZXhlcyBiZWxvbmdpbmcgdG8gdGhlIHNlbGVjdGVkIHZpZXcuXG5mdW5jdGlvbiBwdXRBbGxQcm9qZWN0c1RvRE9NKG15QXJyYXkpIHtcbiAgdG9kb0NvdW50ZXIgPSAwO1xuICBwcm9qZWN0Q2xpY2tlZCA9IHRydWU7XG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuVG9kby1saXN0XCIpLmlubmVySFRNTCA9IFwiXCI7XG4gIG15QXJyYXkuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgIGFkZFRvZG9Eb20oaXRlbSk7XG4gIH0pO1xuICBwcm9qZWN0Q2xpY2tlZCA9IGZhbHNlO1xufVxuLy9SZXRyaWV2ZXMgdGhlIGluZGV4IG9mIGFsbCBwcm9qZWN0cyB3aXRoIHRoZSBzYW1lIGRhdGVcbmZ1bmN0aW9uIGdldFRvZGF5UHJvamVjdEluZGV4KCkge1xuICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLnByb2plY3Qtdmlldz5oMVwiKS50ZXh0Q29udGVudCA9IFwiVG9kYXlcIjtcblxuICBsZXQgdG9kYXlBcnJheUluZGV4ID0gW107XG4gIHZhciB0b2RheSA9IG5ldyBEYXRlKCk7XG4gIHZhciBkZCA9IFN0cmluZyh0b2RheS5nZXREYXRlKCkpLnBhZFN0YXJ0KDIsIFwiMFwiKTtcbiAgdmFyIG1tID0gU3RyaW5nKHRvZGF5LmdldE1vbnRoKCkgKyAxKS5wYWRTdGFydCgyLCBcIjBcIik7XG4gIHZhciB5eXl5ID0gdG9kYXkuZ2V0RnVsbFllYXIoKTtcbiAgdG9kYXkgPSB5eXl5ICsgXCItXCIgKyBtbSArIFwiLVwiICsgZGQ7XG4gIHRvZGF5RGF0ZSA9IHRvZGF5O1xuICBUb2RvSXRlbXMubWFwKChpdGVtLCBpbmRleCkgPT4ge1xuICAgIGlmIChpdGVtLmRhdGUgPT09IHRvZGF5KSB7XG4gICAgICB0b2RheUFycmF5SW5kZXgucHVzaChpbmRleCk7XG4gICAgfVxuICB9KTtcbiAgcmV0dXJuIHRvZGF5QXJyYXlJbmRleDtcbn1cbi8vQ2xlYXJzIGFsbCBwcm9qZWN0cyBmcm9tIHRoZSBET01cbmZ1bmN0aW9uIHJlbW92ZUFsbFByb2plY3RzQW5kVG9kb0Zyb21ET00oKSB7XG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuVG9kby1saXN0XCIpLmlubmVySFRNTCA9IFwiXCI7XG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucHJvamVjdC1saXN0XCIpLmlubmVySFRNTCA9IFwiXCI7XG59XG5cbmZ1bmN0aW9uIGNoYW5nZUhlYWRlclRleHRUb0FsbCgpIHtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wcm9qZWN0LXZpZXc+aDFcIikudGV4dENvbnRlbnQgPSBcIkFsbFwiO1xufVxuXG5mdW5jdGlvbiBjaGFuZ2VQcm9qZWN0QmFja2dyb3VuZChlKSB7XG4gIGRvY3VtZW50XG4gICAgLnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICBcIi5hbGwtcHJvamVjdHM+cCwgLnRvZGF5LXByb2plY3RzPnAsIC5wcm9qZWN0LWxpc3Q+ZGl2PnNwYW5cIixcbiAgICApXG4gICAgLmZvckVhY2goKGl0ZW0pID0+IChpdGVtLnN0eWxlLmJhY2tncm91bmQgPSBcIlwiKSk7XG4gIGNvbnN0IHNlbGVjdGVkID0gZT8udGFyZ2V0IHx8IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuYWxsLXByb2plY3RzPnBcIik7XG4gIHNlbGVjdGVkLnN0eWxlLmJhY2tncm91bmQgPSBcIiM0MDUzNENcIjtcbn1cblxuZnVuY3Rpb24gZ2V0Q2xpY2tlZFByb2plY3RJbmRleChlKSB7XG4gIHByZXZpb3VzUHJvalNlbGVjdGVkID0gZS50YXJnZXQucGFyZW50Tm9kZS5nZXRBdHRyaWJ1dGUoXCJkYXRhLWluZGV4XCIpO1xufVxuLy9DaGVja3Mgd2hldGhlciB0aGUgaW5wdXQgb2YgdGhlIHByb2plY3QgbmFtZSBpcyB0aGUgc2FtZSBhcyB0aGUgY3VycmVudGx5IG9wZW5lZCBwcm9qZWN0XG5mdW5jdGlvbiBjaGVja0NsaWNrZWRJbnB1dEFuZFByb2plY3RWaWV3KGUpIHtcbiAgaWYgKFxuICAgIGUudGFyZ2V0LnBhcmVudE5vZGUuY2hpbGRyZW5bMV0udGV4dENvbnRlbnQgPT09XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wcm9qZWN0LXZpZXc+aDFcIikudGV4dENvbnRlbnRcbiAgKSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbn1cbi8vVXNlZCBmb3IgY2hhbmdpbmcgdGhlIGNvbG9yIG9mIHRoZSBwcm9qZWN0IHZpZXcgc2FtZSBhcyB0aGUgY29sb3Igc2VsZWN0ZWQgYnkgdGhlIGN1cnJlbnRseSBzZWxlY3RlZCBwcm9qZWN0IGxpc3QgY29sb3IgaW5wdXRcbmZ1bmN0aW9uIGNoYW5nZVByb2plY3RWaWV3Q29sb3IoZSkge1xuICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLnByb2plY3Qtdmlld1wiKS5zdHlsZS5iYWNrZ3JvdW5kID0gZS50YXJnZXQudmFsdWU7XG59XG4vL0ZvciBsb2FkaW5nIHRoZSBwcmV2aW91c2x5IHNlbGVjdGVkIGNvbG9yIGZyb20gdGhlIGxvY2FsIHN0b3JhZ2VcbmZ1bmN0aW9uIGNoYW5nZUNvbG9yRm9yQWxsQW5kVG9kYXlQcm9qZWN0KCkge1xuICBsZXQgY29sb3JBcnJheSA9IEpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJjb2xvckxpc3RcIikpO1xuICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2FsbFwiKS52YWx1ZSA9IGNvbG9yQXJyYXlbMF07XG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjdG9kYXlcIikudmFsdWUgPSBjb2xvckFycmF5WzFdO1xufVxuXG4vL1RvZG8tbGlzdCBtb2R1bGUgRE9NXG4vL0FkZHMgdGhlIGxpc3Qgb2YgcHJvamVjdHMgaW50byB0aGUgc2VsZWN0IGJveCBvZiB0aGUgZGlhbG9nIHVzZWQgZm9yIGNyZWF0aW5nIGEgbmV3IHByb2plY3RcbmZ1bmN0aW9uIGFkZFByb0xpc3RUb1NlbEJveChwcm9qZWN0TGlzdCkge1xuICBsZXQgc2VsZWN0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b2RvLXByb2plY3RcIik7XG4gIHNlbGVjdC5pbm5lckhUTUwgPSBcIlwiO1xuICBwcm9qZWN0TGlzdC5mb3JFYWNoKChpdGVtKSA9PiB7XG4gICAgbGV0IG9wdGlvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJvcHRpb25cIik7XG4gICAgb3B0aW9uLnZhbHVlID0gaXRlbTtcbiAgICBvcHRpb24udGV4dENvbnRlbnQgPSBpdGVtO1xuICAgIHNlbGVjdC5hcHBlbmRDaGlsZChvcHRpb24pO1xuICB9KTtcbn1cbi8vUmV0cmlldmVzIHRoZSBpbnB1dCBnaXZlbiBieSB0aGUgdXNlciBmcm9tIHRoZSBkaWFsb2cgYm94XG5mdW5jdGlvbiBnZXREaWFsb2dWYWx1ZXMoKSB7XG4gIGxldCBUb2RvT2JqZWN0ID0ge307XG4gIFRvZG9PYmplY3QudG9kb05hbWUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3RvZG8tbmFtZVwiKS52YWx1ZTtcbiAgVG9kb09iamVjdC5kYXRlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b2RvLWRhdGVcIikudmFsdWU7XG4gIFRvZG9PYmplY3QucHJpb3JpdHkgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3RvZG8tcHJpb3JpdHlcIikudmFsdWU7XG4gIFRvZG9PYmplY3Quc3RhdHVzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b2RvLXN0YXR1c1wiKS52YWx1ZTtcbiAgVG9kb09iamVjdC5wcm9qZWN0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b2RvLXByb2plY3RcIikudmFsdWU7XG4gIHJldHVybiBUb2RvT2JqZWN0O1xufVxuLy9DbG9zZXMgdGhlIGRpYWxvZyBmb3IgY3JlYXRpbmcgYSBuZXcgdG9kbyBhZnRlciB0aGUgdXNlciBmaWxsIGFuZCBzdWJtaXQgdGhlIGFkZCBkaWFsb2cgYm94XG5mdW5jdGlvbiBjbG9zZVRvZG9EaWFsb2coKSB7XG4gIGNvbnN0IFRvZG9EaWFsb2cgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI215LWRpYWxvZzJcIik7XG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjbXktZm9ybTJcIikucmVzZXQoKTtcbiAgVG9kb0RpYWxvZy5jbG9zZSgpO1xufVxuLy9BZGRzIG5ldyB0b2RvIGl0ZW0gYW5kIGl0cyBjb21wb25lbnRzIGludG8gdGhlIERPTVxuZnVuY3Rpb24gYWRkVG9kb0RvbShpbmRleCkge1xuICBjb25zdCBUb2RvQ29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5Ub2RvLWxpc3RcIik7XG4gIGNvbnN0IG5ld1RvZG9Db250YWluZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuXG4gIGNvbnN0IFRvZG9DaGVjayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbnB1dFwiKTtcbiAgVG9kb0NoZWNrLnR5cGUgPSBcImNoZWNrYm94XCI7XG4gIFRvZG9DaGVjay5zZXRBdHRyaWJ1dGUoXCJjbGFzc1wiLCBgbXlDaGVja2JveGApO1xuICBUb2RvQ2hlY2suc2V0QXR0cmlidXRlKFxuICAgIFwiYXJpYS1sYWJlbFwiLFxuICAgIGBNYXJrICR7VG9kb0l0ZW1zW2luZGV4XS50b2RvTmFtZX0gY29tcGxldGVgLFxuICApO1xuXG4gIGlmICghcHJvamVjdENsaWNrZWQpIHtcbiAgICBuZXdUb2RvQ29udGFpbmVyLnNldEF0dHJpYnV0ZShcImRhdGEtaW5kZXhcIiwgYCR7dG9kb0NvdW50ZXJ9YCk7XG4gICAgVG9kb0NoZWNrLnNldEF0dHJpYnV0ZShcImRhdGEtaW5kZXhcIiwgYCR7dG9kb0NvdW50ZXJ9YCk7XG4gIH0gZWxzZSB7XG4gICAgbmV3VG9kb0NvbnRhaW5lci5zZXRBdHRyaWJ1dGUoXCJkYXRhLWluZGV4XCIsIGAke2luZGV4fWApO1xuICAgIFRvZG9DaGVjay5zZXRBdHRyaWJ1dGUoXCJkYXRhLWluZGV4XCIsIGAke2luZGV4fWApO1xuICB9XG5cbiAgY29uc3QgVG9kb05hbWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGFiZWxcIik7XG4gIFRvZG9OYW1lLmZvciA9IHRvZG9Db3VudGVyO1xuXG4gIGNvbnN0IFRvZG9EYXRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gIGNvbnN0IFRvZG9Qcmlvcml0eSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICBjb25zdCBUb2RvU3RhdHVzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gIGNvbnN0IG5ld0VkaXRJY29uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3QgbmV3UmVtb3ZlSWNvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIC8vVXNlZCBmb3Igc3RyaWNrIHRocm91Z2ggdGhlIGxhYmVsIGFuZCBkYXRlIHdoZW4gdGhlIHN0YXR1cyBpcyBjb21wbGV0ZSBhbmQgdmlzZSB2ZXJzYWxcbiAgaWYgKFRvZG9JdGVtc1tpbmRleF0uc3RhdHVzID09PSBcIkNvbXBsZXRlZFwiKSB7XG4gICAgVG9kb05hbWUudGV4dENvbnRlbnQgPSBgJHtUb2RvSXRlbXNbaW5kZXhdLnRvZG9OYW1lXG4gICAgICAuc3BsaXQoXCJcIilcbiAgICAgIC5tYXAoKGNoYXIpID0+IGNoYXIgKyBcIlxcdTAzMzZcIilcbiAgICAgIC5qb2luKFwiXCIpfWA7XG4gICAgVG9kb0RhdGUudGV4dENvbnRlbnQgPSBgJHtUb2RvSXRlbXNbaW5kZXhdLmRhdGVcbiAgICAgIC5zcGxpdChcIlwiKVxuICAgICAgLm1hcCgoY2hhcikgPT4gY2hhciArIFwiXFx1MDMzNlwiKVxuICAgICAgLmpvaW4oXCJcIil9YDtcbiAgICBUb2RvUHJpb3JpdHkudGV4dENvbnRlbnQgPSBgJHtUb2RvSXRlbXNbaW5kZXhdLnByaW9yaXR5fWA7XG4gICAgVG9kb1N0YXR1cy50ZXh0Q29udGVudCA9IGAke1RvZG9JdGVtc1tpbmRleF0uc3RhdHVzfWA7XG4gICAgVG9kb0NoZWNrLmNoZWNrZWQgPSB0cnVlO1xuICAgIFRvZG9TdGF0dXMuc3R5bGUuYmFja2dyb3VuZCA9IFwiZ3JlZW5cIjtcbiAgfSBlbHNlIHtcbiAgICBUb2RvTmFtZS50ZXh0Q29udGVudCA9IGAke1RvZG9JdGVtc1tpbmRleF0udG9kb05hbWV9YDtcbiAgICBUb2RvRGF0ZS50ZXh0Q29udGVudCA9IGAke1RvZG9JdGVtc1tpbmRleF0uZGF0ZX1gO1xuICAgIFRvZG9Qcmlvcml0eS50ZXh0Q29udGVudCA9IGAke1RvZG9JdGVtc1tpbmRleF0ucHJpb3JpdHl9YDtcbiAgICBUb2RvU3RhdHVzLnRleHRDb250ZW50ID0gYCR7VG9kb0l0ZW1zW2luZGV4XS5zdGF0dXN9YDtcbiAgfVxuICAvL0FwcGxpZXMgYmFja2dyb3VuZCBjb2xvciB0byB0aGUgcHJpb3JpdHlcbiAgaWYgKFRvZG9JdGVtc1tpbmRleF0ucHJpb3JpdHkgPT09IFwiTWVkaXVtXCIpIHtcbiAgICBUb2RvUHJpb3JpdHkuc3R5bGUuYmFja2dyb3VuZCA9IFwiI0ZGOUEwMFwiO1xuICB9IGVsc2UgaWYgKFRvZG9JdGVtc1tpbmRleF0ucHJpb3JpdHkgPT09IFwiSGlnaFwiKSB7XG4gICAgVG9kb1ByaW9yaXR5LnN0eWxlLmJhY2tncm91bmQgPSBcInJlZFwiO1xuICB9XG5cbiAgY29uc3QgZWRpdEljb24gPSBuZXcgSW1hZ2UoKTtcbiAgZWRpdEljb24uc3JjID0gZWRpdEljb25JbWFnZTtcbiAgZWRpdEljb24uYWx0ID0gXCJFZGl0IHRhc2tcIjtcbiAgZWRpdEljb24udGl0bGUgPSBcIkVkaXQgdGFza1wiO1xuICBuZXdFZGl0SWNvbi5zZXRBdHRyaWJ1dGUoXCJpZFwiLCBcImVkaXQtaWNvblwiKTtcbiAgbmV3RWRpdEljb24uYXBwZW5kQ2hpbGQoZWRpdEljb24pO1xuXG4gIGNvbnN0IHJlbW92ZUljb24gPSBuZXcgSW1hZ2UoKTtcbiAgcmVtb3ZlSWNvbi5zcmMgPSByZW1vdmVJY29uSW1hZ2U7XG4gIHJlbW92ZUljb24uYWx0ID0gXCJEZWxldGUgdGFza1wiO1xuICByZW1vdmVJY29uLnRpdGxlID0gXCJEZWxldGUgdGFza1wiO1xuICBuZXdSZW1vdmVJY29uLnNldEF0dHJpYnV0ZShcImlkXCIsIFwicmVtb3ZlLWljb24yXCIpO1xuICBuZXdSZW1vdmVJY29uLmFwcGVuZENoaWxkKHJlbW92ZUljb24pO1xuXG4gIG5ld1RvZG9Db250YWluZXIuYXBwZW5kQ2hpbGQoVG9kb0NoZWNrKTtcbiAgbmV3VG9kb0NvbnRhaW5lci5hcHBlbmRDaGlsZChUb2RvTmFtZSk7XG4gIG5ld1RvZG9Db250YWluZXIuYXBwZW5kQ2hpbGQoVG9kb0RhdGUpO1xuICBuZXdUb2RvQ29udGFpbmVyLmFwcGVuZENoaWxkKFRvZG9Qcmlvcml0eSk7XG4gIG5ld1RvZG9Db250YWluZXIuYXBwZW5kQ2hpbGQoVG9kb1N0YXR1cyk7XG4gIG5ld1RvZG9Db250YWluZXIuYXBwZW5kQ2hpbGQobmV3RWRpdEljb24pO1xuICBuZXdUb2RvQ29udGFpbmVyLmFwcGVuZENoaWxkKG5ld1JlbW92ZUljb24pO1xuXG4gIFRvZG9Db250YWluZXIuYXBwZW5kQ2hpbGQobmV3VG9kb0NvbnRhaW5lcik7XG5cbiAgdG9kb0NvdW50ZXIgKz0gMTtcbn1cbi8vZ2V0cyB0aGUgc3BlY2lmaWMgaW5kZXggb2YgdGhlICB0b2RvIGl0ZW0gZGl2IGFmdGVyIHRoZSBkZWxldGUgaWNvbiBpcyBjbGlja2VkXG5mdW5jdGlvbiBnZXRSZW1vdmVkVG9kbyhlKSB7XG4gIHJldHVybiBnZXRSZW1vdmVkUHJvamVjdChlKTtcbn1cblxuZnVuY3Rpb24gcmVtb3ZlVG9kb0Zyb21ET00oaW5kZXgpIHtcbiAgbGV0IHNlbGVjdG9yID0gYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke2luZGV4fVwiXWA7XG4gIGxldCBpdGVtVG9SZW1vdmUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKHNlbGVjdG9yKTtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5Ub2RvLWxpc3RcIikucmVtb3ZlQ2hpbGQoaXRlbVRvUmVtb3ZlKTtcbn1cblxuLy8gS2VlcCByZW1haW5pbmcgcmVuZGVyZWQgcm93cyBhbGlnbmVkIHdpdGggdGhlIHRhc2sgYXJyYXkgYWZ0ZXIgZGVsZXRpb24uXG5mdW5jdGlvbiBzZXROZXdJbmRleFRvZG8ocmVtb3ZlZEluZGV4KSB7XG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIuVG9kby1saXN0PmRpdlwiKS5mb3JFYWNoKChpdGVtKSA9PiB7XG4gICAgY29uc3QgaW5kZXggPSBOdW1iZXIoaXRlbS5nZXRBdHRyaWJ1dGUoXCJkYXRhLWluZGV4XCIpKTtcbiAgICBpZiAoaW5kZXggPiByZW1vdmVkSW5kZXgpIGl0ZW0uc2V0QXR0cmlidXRlKFwiZGF0YS1pbmRleFwiLCBpbmRleCAtIDEpO1xuICB9KTtcbiAgdG9kb0NvdW50ZXIgPSBUb2RvSXRlbXMubGVuZ3RoO1xufVxuXG5mdW5jdGlvbiBnZXRDbGlja2VkQ2hlY2tib3goZSkge1xuICBsZXQgY2xpY2tlZENoZWNrQm94ID0gZS50YXJnZXQ7XG4gIHJldHVybiBjbGlja2VkQ2hlY2tCb3g7XG59XG4vL1VzZWQgd2hlbiBhIGNoZWNrIGJveCBpcyBjaGVja2VkIG9yIHVuY2hlY2tlZFxuZnVuY3Rpb24gbWFrZUFjdGlvbihjaGVja2JveENsaWNrZWQpIHtcbiAgbGV0IHBhcmVudENvbnRhaW5lckluZGV4ID1cbiAgICBjaGVja2JveENsaWNrZWQucGFyZW50Tm9kZS5nZXRBdHRyaWJ1dGUoXCJkYXRhLWluZGV4XCIpO1xuICBsZXQgbXlMYWJlbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke3BhcmVudENvbnRhaW5lckluZGV4fVwiXWAsXG4gICkuY2hpbGRyZW5bMV0udGV4dENvbnRlbnQ7XG4gIGxldCBteURhdGUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgIGAuVG9kby1saXN0PltkYXRhLWluZGV4PVwiJHtwYXJlbnRDb250YWluZXJJbmRleH1cIl1gLFxuICApLmNoaWxkcmVuWzJdLnRleHRDb250ZW50O1xuXG4gIGlmIChjaGVja2JveENsaWNrZWQuY2hlY2tlZCkge1xuICAgIGxldCBzdHJpa2V0aHJvdWdoTGFiZWwgPSBteUxhYmVsXG4gICAgICAuc3BsaXQoXCJcIilcbiAgICAgIC5tYXAoKGNoYXIpID0+IGNoYXIgKyBcIlxcdTAzMzZcIilcbiAgICAgIC5qb2luKFwiXCIpO1xuICAgIGxldCBzdHJpa2V0aHJvdWdoRGF0ZSA9IG15RGF0ZVxuICAgICAgLnNwbGl0KFwiXCIpXG4gICAgICAubWFwKChjaGFyKSA9PiBjaGFyICsgXCJcXHUwMzM2XCIpXG4gICAgICAuam9pbihcIlwiKTtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke3BhcmVudENvbnRhaW5lckluZGV4fVwiXWAsXG4gICAgKS5jaGlsZHJlblsxXS50ZXh0Q29udGVudCA9IHN0cmlrZXRocm91Z2hMYWJlbDtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke3BhcmVudENvbnRhaW5lckluZGV4fVwiXWAsXG4gICAgKS5jaGlsZHJlblsyXS50ZXh0Q29udGVudCA9IHN0cmlrZXRocm91Z2hEYXRlO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICBgLlRvZG8tbGlzdD5bZGF0YS1pbmRleD1cIiR7cGFyZW50Q29udGFpbmVySW5kZXh9XCJdYCxcbiAgICApLmNoaWxkcmVuWzRdLnRleHRDb250ZW50ID0gXCJDb21wbGV0ZWRcIjtcbiAgICBUb2RvSXRlbXNbcGFyZW50Q29udGFpbmVySW5kZXhdLnN0YXR1cyA9IFwiQ29tcGxldGVkXCI7XG4gICAgY2hlY2tib3hDbGlja2VkLnBhcmVudE5vZGUuY2hpbGRyZW5bNF0uc3R5bGUuYmFja2dyb3VuZCA9IFwiZ3JlZW5cIjtcbiAgfSBlbHNlIHtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke3BhcmVudENvbnRhaW5lckluZGV4fVwiXWAsXG4gICAgKS5jaGlsZHJlblsxXS50ZXh0Q29udGVudCA9IG15TGFiZWwucmVwbGFjZSgvW1xcdTAzMzZdL2csIFwiXCIpO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICBgLlRvZG8tbGlzdD5bZGF0YS1pbmRleD1cIiR7cGFyZW50Q29udGFpbmVySW5kZXh9XCJdYCxcbiAgICApLmNoaWxkcmVuWzJdLnRleHRDb250ZW50ID0gbXlEYXRlLnJlcGxhY2UoL1tcXHUwMzM2XS9nLCBcIlwiKTtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke3BhcmVudENvbnRhaW5lckluZGV4fVwiXWAsXG4gICAgKS5jaGlsZHJlbls0XS50ZXh0Q29udGVudCA9IFwiTm90IHN0YXJ0ZWRcIjtcbiAgICBUb2RvSXRlbXNbcGFyZW50Q29udGFpbmVySW5kZXhdLnN0YXR1cyA9IFwiTm90IHN0YXJ0ZWRcIjtcbiAgICBjaGVja2JveENsaWNrZWQucGFyZW50Tm9kZS5jaGlsZHJlbls0XS5zdHlsZS5iYWNrZ3JvdW5kID0gXCJcIjtcbiAgfVxufVxuLy9DaGVja3Mgd2hldGhlciBhbGwgdGhlIGRpYWxvZ3VlcyBhcmUgb3BlbiBvciBjbG9zZWRcbmZ1bmN0aW9uIGNoZWNrRGlhbG9nT3Blbk9yQ2xvc2UoKSB7XG4gIGlmIChcbiAgICAhZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNteS1kaWFsb2dcIikub3BlbiAmJlxuICAgICFkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI215LWRpYWxvZzJcIikub3BlblxuICApIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxufVxuLy9PcGVucyB0aGUgZWRpdCBkaWFsb2cgYW5kIGl0IGFkZHMgdGhlIHByZXZpb3VzIHZhbHVlcyB0byBpdFxuZnVuY3Rpb24gb3BlblRvZG9EaWFsb2dGb3JFZGl0aW5nKGUpIHtcbiAgbGV0IFRvZG9EaWFsb2cgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI215LWRpYWxvZzNcIik7XG4gIFRvZG9EaWFsb2cuc2hvdygpO1xuXG4gIGxldCBwYXJlbnRDb250YWluZXJJbmRleCA9XG4gICAgZS50YXJnZXQucGFyZW50Tm9kZS5wYXJlbnROb2RlLmdldEF0dHJpYnV0ZShcImRhdGEtaW5kZXhcIik7XG5cbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b2RvLW5hbWUtdXBkYXRlXCIpLnZhbHVlID1cbiAgICBUb2RvSXRlbXNbcGFyZW50Q29udGFpbmVySW5kZXhdLnRvZG9OYW1lO1xuICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3RvZG8tZGF0ZS11cGRhdGVcIikudmFsdWUgPVxuICAgIFRvZG9JdGVtc1twYXJlbnRDb250YWluZXJJbmRleF0uZGF0ZTtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b2RvLXByaW9yaXR5LXVwZGF0ZVwiKS52YWx1ZSA9XG4gICAgVG9kb0l0ZW1zW3BhcmVudENvbnRhaW5lckluZGV4XS5wcmlvcml0eTtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b2RvLXN0YXR1cy11cGRhdGVcIikudmFsdWUgPVxuICAgIFRvZG9JdGVtc1twYXJlbnRDb250YWluZXJJbmRleF0uc3RhdHVzO1xuICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3RvZG8tcHJvamVjdC11cGRhdGVcIikudmFsdWUgPVxuICAgIFRvZG9JdGVtc1twYXJlbnRDb250YWluZXJJbmRleF0ucHJvamVjdDtcbn1cbi8vVXBkYXRlcyB0aGUgdG9kbyBpdGVtcyBkYXRhIGZyb20gdGhlIGVkaXRlZCBkaWFsb2d1ZVxuZnVuY3Rpb24gdXBkYXRlQXJyYXlEYXRhKGUpIHtcbiAgbGV0IHBhcmVudENvbnRhaW5lckluZGV4ID1cbiAgICBlLnRhcmdldC5wYXJlbnROb2RlLnBhcmVudE5vZGUuZ2V0QXR0cmlidXRlKFwiZGF0YS1pbmRleFwiKTtcbiAgVG9kb0l0ZW1zW3BhcmVudENvbnRhaW5lckluZGV4XS50b2RvTmFtZSA9XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b2RvLW5hbWUtdXBkYXRlXCIpLnZhbHVlO1xuICBUb2RvSXRlbXNbcGFyZW50Q29udGFpbmVySW5kZXhdLmRhdGUgPVxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjdG9kby1kYXRlLXVwZGF0ZVwiKS52YWx1ZTtcbiAgVG9kb0l0ZW1zW3BhcmVudENvbnRhaW5lckluZGV4XS5wcmlvcml0eSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgXCIjdG9kby1wcmlvcml0eS11cGRhdGVcIixcbiAgKS52YWx1ZTtcbiAgVG9kb0l0ZW1zW3BhcmVudENvbnRhaW5lckluZGV4XS5zdGF0dXMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgIFwiI3RvZG8tc3RhdHVzLXVwZGF0ZVwiLFxuICApLnZhbHVlO1xuICBUb2RvSXRlbXNbcGFyZW50Q29udGFpbmVySW5kZXhdLnByb2plY3QgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgIFwiI3RvZG8tcHJvamVjdC11cGRhdGVcIixcbiAgKS52YWx1ZTtcbn1cblxuZnVuY3Rpb24gdXBkYXRlRE9NKGUpIHtcbiAgY29uc3QgcGFyZW50Q29udGFpbmVySW5kZXggPVxuICAgIGUudGFyZ2V0LnBhcmVudE5vZGUucGFyZW50Tm9kZS5nZXRBdHRyaWJ1dGUoXCJkYXRhLWluZGV4XCIpO1xuICBsZXQgdG9kb05hbWUgPSBUb2RvSXRlbXNbcGFyZW50Q29udGFpbmVySW5kZXhdLnRvZG9OYW1lO1xuICBsZXQgdG9kb0RhdGUgPSBUb2RvSXRlbXNbcGFyZW50Q29udGFpbmVySW5kZXhdLmRhdGU7XG4gIGxldCB0b2RvUHJpb3JpdHkgPSBUb2RvSXRlbXNbcGFyZW50Q29udGFpbmVySW5kZXhdLnByaW9yaXR5O1xuICBsZXQgdG9kb1N0YXR1cyA9IFRvZG9JdGVtc1twYXJlbnRDb250YWluZXJJbmRleF0uc3RhdHVzO1xuICAvL1VzZWQgZm9yIHN0cmljayB0aHJvdWdoIHRoZSBsYWJlbCBhbmQgZGF0ZSB3aGVuIHRoZSBzdGF0dXMgaXMgY29tcGxldGUgYW5kIHZpc2UgdmVyc2FsXG4gIGlmICh0b2RvU3RhdHVzID09PSBcIkNvbXBsZXRlZFwiKSB7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgIGAuVG9kby1saXN0PltkYXRhLWluZGV4PVwiJHtwYXJlbnRDb250YWluZXJJbmRleH1cIl1gLFxuICAgICkuY2hpbGRyZW5bMV0udGV4dENvbnRlbnQgPSB0b2RvTmFtZVxuICAgICAgLnNwbGl0KFwiXCIpXG4gICAgICAubWFwKChjaGFyKSA9PiBjaGFyICsgXCJcXHUwMzM2XCIpXG4gICAgICAuam9pbihcIlwiKTtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke3BhcmVudENvbnRhaW5lckluZGV4fVwiXWAsXG4gICAgKS5jaGlsZHJlblsyXS50ZXh0Q29udGVudCA9IHRvZG9EYXRlXG4gICAgICAuc3BsaXQoXCJcIilcbiAgICAgIC5tYXAoKGNoYXIpID0+IGNoYXIgKyBcIlxcdTAzMzZcIilcbiAgICAgIC5qb2luKFwiXCIpO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICBgLlRvZG8tbGlzdD5bZGF0YS1pbmRleD1cIiR7cGFyZW50Q29udGFpbmVySW5kZXh9XCJdYCxcbiAgICApLmNoaWxkcmVuWzNdLnRleHRDb250ZW50ID0gdG9kb1ByaW9yaXR5O1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICBgLlRvZG8tbGlzdD5bZGF0YS1pbmRleD1cIiR7cGFyZW50Q29udGFpbmVySW5kZXh9XCJdYCxcbiAgICApLmNoaWxkcmVuWzRdLnRleHRDb250ZW50ID0gdG9kb1N0YXR1cztcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke3BhcmVudENvbnRhaW5lckluZGV4fVwiXWAsXG4gICAgKS5jaGlsZHJlblswXS5jaGVja2VkID0gdHJ1ZTtcbiAgICBlLnRhcmdldC5wYXJlbnROb2RlLnBhcmVudE5vZGUuY2hpbGRyZW5bNF0uc3R5bGUuYmFja2dyb3VuZCA9IFwiZ3JlZW5cIjtcbiAgfSBlbHNlIHtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgYC5Ub2RvLWxpc3Q+W2RhdGEtaW5kZXg9XCIke3BhcmVudENvbnRhaW5lckluZGV4fVwiXWAsXG4gICAgKS5jaGlsZHJlblsxXS50ZXh0Q29udGVudCA9IHRvZG9OYW1lO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICBgLlRvZG8tbGlzdD5bZGF0YS1pbmRleD1cIiR7cGFyZW50Q29udGFpbmVySW5kZXh9XCJdYCxcbiAgICApLmNoaWxkcmVuWzJdLnRleHRDb250ZW50ID0gdG9kb0RhdGU7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgIGAuVG9kby1saXN0PltkYXRhLWluZGV4PVwiJHtwYXJlbnRDb250YWluZXJJbmRleH1cIl1gLFxuICAgICkuY2hpbGRyZW5bM10udGV4dENvbnRlbnQgPSB0b2RvUHJpb3JpdHk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgIGAuVG9kby1saXN0PltkYXRhLWluZGV4PVwiJHtwYXJlbnRDb250YWluZXJJbmRleH1cIl1gLFxuICAgICkuY2hpbGRyZW5bNF0udGV4dENvbnRlbnQgPSB0b2RvU3RhdHVzO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICBgLlRvZG8tbGlzdD5bZGF0YS1pbmRleD1cIiR7cGFyZW50Q29udGFpbmVySW5kZXh9XCJdYCxcbiAgICApLmNoaWxkcmVuWzBdLmNoZWNrZWQgPSBmYWxzZTtcbiAgICBlLnRhcmdldC5wYXJlbnROb2RlLnBhcmVudE5vZGUuY2hpbGRyZW5bNF0uc3R5bGUuYmFja2dyb3VuZCA9IFwiXCI7XG4gIH1cbiAgLy9BcHBsaWVzIGJhY2tncm91bmQgY29sb3IgdG8gdGhlIHByaW9yaXR5XG4gIGlmICh0b2RvUHJpb3JpdHkgPT09IFwiTWVkaXVtXCIpIHtcbiAgICBlLnRhcmdldC5wYXJlbnROb2RlLnBhcmVudE5vZGUuY2hpbGRyZW5bM10uc3R5bGUuYmFja2dyb3VuZCA9IFwiI0ZGOUEwMFwiO1xuICB9IGVsc2UgaWYgKHRvZG9Qcmlvcml0eSA9PT0gXCJIaWdoXCIpIHtcbiAgICBlLnRhcmdldC5wYXJlbnROb2RlLnBhcmVudE5vZGUuY2hpbGRyZW5bM10uc3R5bGUuYmFja2dyb3VuZCA9IFwicmVkXCI7XG4gIH0gZWxzZSB7XG4gICAgZS50YXJnZXQucGFyZW50Tm9kZS5wYXJlbnROb2RlLmNoaWxkcmVuWzNdLnN0eWxlLmJhY2tncm91bmQgPSBcIlwiO1xuICB9XG5cbiAgY29uc3QgZWRpdERpYWxvZyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjbXktZGlhbG9nM1wiKTtcbiAgZWRpdERpYWxvZy5jbG9zZSgpO1xufVxuLy9BZGRzIHRoZSBwcm9qZWN0IGxpc3QgdG8gdGhlIHNlbGVjdCBib3ggb2YgdGhlIGVkaXQgZGlhbG9ndWVcbmZ1bmN0aW9uIGFkZFByb0xpc3RUb1NlbEJveDIocHJvamVjdExpc3QpIHtcbiAgbGV0IHNlbGVjdCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjdG9kby1wcm9qZWN0LXVwZGF0ZVwiKTtcbiAgc2VsZWN0LmlubmVySFRNTCA9IFwiXCI7XG4gIHByb2plY3RMaXN0LmZvckVhY2goKGl0ZW0pID0+IHtcbiAgICBsZXQgb3B0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcIm9wdGlvblwiKTtcbiAgICBvcHRpb24udmFsdWUgPSBpdGVtO1xuICAgIG9wdGlvbi50ZXh0Q29udGVudCA9IGl0ZW07XG4gICAgc2VsZWN0LmFwcGVuZENoaWxkKG9wdGlvbik7XG4gIH0pO1xufVxuLy91c2VkIGZvciBjaGVja2luZyB0aGUgaW5wdXQgcHJvamVjdCBnaXZlbiBtYXRjaCdzIHdpdGggdGhlIGFjdHVhbCBwcm9qZWN0IHNlbGVjdGVkIHdoaWxlIGFkZGluZyBuZXcgdG9kbyBpdGVtXG5mdW5jdGlvbiBjaGVja1Byb2plY3RNYXRjaGVzKCkge1xuICBpZiAoXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wcm9qZWN0LXZpZXc+aDFcIikudGV4dENvbnRlbnQgPT09XG4gICAgVG9kb0l0ZW1zW1RvZG9JdGVtcy5sZW5ndGggLSAxXS5wcm9qZWN0XG4gICkge1xuICAgIHJldHVybiB0cnVlO1xuICB9IGVsc2UgaWYgKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucHJvamVjdC12aWV3PmgxXCIpLnRleHRDb250ZW50ID09PSBcIkFsbFwiKSB7XG4gICAgcmV0dXJuIFwiQWxsXCI7XG4gIH0gZWxzZSBpZiAoXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wcm9qZWN0LXZpZXc+aDFcIikudGV4dENvbnRlbnQgPT09IFwiVG9kYXlcIlxuICApIHtcbiAgICByZXR1cm4gXCJUb2RheVwiO1xuICB9XG59XG4vL3VzZWQgZm9yIGNoZWNraW5nIHRoZSBpbnB1dCBwcm9qZWN0IGdpdmVuIG1hdGNoJ3Mgd2l0aCB0aGUgYWN0dWFsIHByb2plY3Qgc2VsZWN0ZWQgd2hpbGUgZWRpdGluZyB0b2RvIGl0ZW1cbmZ1bmN0aW9uIGNoZWNrUHJvamVjdE1hdGNoZXMyKGUpIHtcbiAgbGV0IHBhcmVudENvbnRhaW5lckluZGV4ID1cbiAgICBlLnRhcmdldC5wYXJlbnROb2RlLnBhcmVudE5vZGUuZ2V0QXR0cmlidXRlKFwiZGF0YS1pbmRleFwiKTtcbiAgaWYgKFxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucHJvamVjdC12aWV3PmgxXCIpLnRleHRDb250ZW50ID09PVxuICAgIFRvZG9JdGVtc1twYXJlbnRDb250YWluZXJJbmRleF0ucHJvamVjdFxuICApIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSBlbHNlIGlmIChcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLnByb2plY3Qtdmlldz5oMVwiKS50ZXh0Q29udGVudCA9PT1cbiAgICAgIHByZXZpb3VzUHJvalNlbGVjdGVkICYmXG4gICAgcHJldmlvdXNQcm9qU2VsZWN0ZWQgIT0gXCJUb2RheVwiXG4gICkge1xuICAgIHJldHVybiB0cnVlO1xuICB9IGVsc2UgaWYgKFxuICAgIHByZXZpb3VzUHJvalNlbGVjdGVkID09PSBcIlRvZGF5XCIgJiZcbiAgICB0b2RheURhdGUgPT09IFRvZG9JdGVtc1twYXJlbnRDb250YWluZXJJbmRleF0uZGF0ZVxuICApIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSBlbHNlIHtcbiAgICBkb2N1bWVudFxuICAgICAgLnF1ZXJ5U2VsZWN0b3IoXCIuVG9kby1saXN0XCIpXG4gICAgICAucmVtb3ZlQ2hpbGQoZS50YXJnZXQucGFyZW50Tm9kZS5wYXJlbnROb2RlKTtcbiAgfVxuICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI215LWRpYWxvZzNcIikuY2xvc2UoKTtcbn1cblxuLy9TZXR0aW5nIHRoZSBwcm9qZWN0IHZpZXcgY29sb3JcblxuZnVuY3Rpb24gc2V0UHJvamVjdFZpZXdDb2xvcihlKSB7XG4gIGxldCBteVByb2plY3RWaWV3ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wcm9qZWN0LXZpZXdcIik7XG4gIGlmIChlID09PSBcIkFsbFwiKSB7XG4gICAgbXlQcm9qZWN0Vmlldy5zdHlsZS5iYWNrZ3JvdW5kID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNhbGxcIikudmFsdWU7XG4gICAgcHJldmlvdXNQcm9qU2VsZWN0ZWQgPSBcIkFsbFwiO1xuICB9IGVsc2UgaWYgKGUgPT09IFwiVG9kYXlcIikge1xuICAgIG15UHJvamVjdFZpZXcuc3R5bGUuYmFja2dyb3VuZCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjdG9kYXlcIikudmFsdWU7XG4gICAgcHJldmlvdXNQcm9qU2VsZWN0ZWQgPSBcIlRvZGF5XCI7XG4gIH0gZWxzZSB7XG4gICAgbGV0IG15Q29sb3IgPSBlLnRhcmdldC5wYXJlbnROb2RlLmNoaWxkcmVuWzBdLnZhbHVlO1xuICAgIG15UHJvamVjdFZpZXcuc3R5bGUuYmFja2dyb3VuZCA9IG15Q29sb3I7XG4gIH1cbn1cblxuLy9Gb3IgZ2V0dGluZyBhbGwgdGhlIHByb2plY3QgY29sb3JzXG5cbmZ1bmN0aW9uIGdldFByb2plY3RDb2xvcigpIHtcbiAgbGV0IG15Q29sb3JBcnJheSA9IFtdO1xuICBsZXQgYWxsUHJvamVjdENvbG9yID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNhbGxcIikudmFsdWU7XG4gIGxldCB0b2RheVByb2plY3RDb2xvciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjdG9kYXlcIikudmFsdWU7XG4gIG15Q29sb3JBcnJheS5wdXNoKGFsbFByb2plY3RDb2xvcik7XG4gIG15Q29sb3JBcnJheS5wdXNoKHRvZGF5UHJvamVjdENvbG9yKTtcbiAgbGV0IHByb2plY3ROb2RlTGlzdCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIucHJvamVjdC1saXN0PmRpdlwiKTtcbiAgcHJvamVjdE5vZGVMaXN0LmZvckVhY2goKGl0ZW0pID0+IHtcbiAgICBteUNvbG9yQXJyYXkucHVzaChpdGVtLmNoaWxkcmVuWzBdLnZhbHVlKTtcbiAgfSk7XG4gIHJldHVybiBteUNvbG9yQXJyYXk7XG59XG5cbmV4cG9ydCB7XG4gIGdldFByb2plY3ROYW1lLFxuICBjbG9zZVByb2plY3REaWFsb2csXG4gIGFkZFByb2plY3REb20sXG4gIHNldE5ld0luZGV4LFxuICBhZGRQcm9MaXN0VG9TZWxCb3gsXG4gIGdldERpYWxvZ1ZhbHVlcyxcbiAgZ2V0QWxsUmVsYXRlZFByb2plY3RJbmRleCxcbiAgcHV0QWxsUHJvamVjdHNUb0RPTSxcbiAgZ2V0VG9kYXlQcm9qZWN0SW5kZXgsXG4gIHJlbW92ZUFsbFByb2plY3RzQW5kVG9kb0Zyb21ET00sXG4gIGNoYW5nZUhlYWRlclRleHRUb0FsbCxcbiAgY2hhbmdlUHJvamVjdEJhY2tncm91bmQsXG4gIGdldENsaWNrZWRQcm9qZWN0SW5kZXgsXG4gIGNoZWNrQ2xpY2tlZElucHV0QW5kUHJvamVjdFZpZXcsXG4gIGNoYW5nZVByb2plY3RWaWV3Q29sb3IsXG4gIGNoYW5nZUNvbG9yRm9yQWxsQW5kVG9kYXlQcm9qZWN0LFxuICBjbG9zZVRvZG9EaWFsb2csXG4gIGFkZFRvZG9Eb20sXG4gIGdldFJlbW92ZWRUb2RvLFxuICByZW1vdmVUb2RvRnJvbURPTSxcbiAgc2V0TmV3SW5kZXhUb2RvLFxuICBnZXRDbGlja2VkQ2hlY2tib3gsXG4gIG1ha2VBY3Rpb24sXG4gIGNoZWNrRGlhbG9nT3Blbk9yQ2xvc2UsXG4gIG9wZW5Ub2RvRGlhbG9nRm9yRWRpdGluZyxcbiAgdXBkYXRlQXJyYXlEYXRhLFxuICB1cGRhdGVET00sXG4gIGFkZFByb0xpc3RUb1NlbEJveDIsXG4gIGNoZWNrUHJvamVjdE1hdGNoZXMsXG4gIGNoZWNrUHJvamVjdE1hdGNoZXMyLFxuICBzZXRQcm9qZWN0Vmlld0NvbG9yLFxuICBnZXRQcm9qZWN0Q29sb3IsXG59O1xuIiwiaW1wb3J0IHtcbiAgcHJvamVjdExpc3QsXG4gIGFkZEFsbFByb2plY3RzVG9Ub2RvTGlzdCxcbiAgYWRkVG9kYXlQcm9qZWN0c1RvVG9kb0xpc3QsXG59IGZyb20gXCIuL3Byb2plY3RzLmpzXCI7XG5pbXBvcnQge1xuICBhZGRQcm9MaXN0VG9TZWxCb3gsXG4gIGdldERpYWxvZ1ZhbHVlcyxcbiAgYWRkVG9kb0RvbSxcbiAgY2xvc2VUb2RvRGlhbG9nLFxuICBnZXRSZW1vdmVkVG9kbyxcbiAgcmVtb3ZlVG9kb0Zyb21ET00sXG4gIHNldE5ld0luZGV4VG9kbyxcbiAgZ2V0Q2xpY2tlZENoZWNrYm94LFxuICBtYWtlQWN0aW9uLFxuICBjaGVja0RpYWxvZ09wZW5PckNsb3NlLFxuICBvcGVuVG9kb0RpYWxvZ0ZvckVkaXRpbmcsXG4gIHVwZGF0ZUFycmF5RGF0YSxcbiAgdXBkYXRlRE9NLFxuICBhZGRQcm9MaXN0VG9TZWxCb3gyLFxuICBjaGVja1Byb2plY3RNYXRjaGVzLFxuICBjaGVja1Byb2plY3RNYXRjaGVzMixcbn0gZnJvbSBcIi4vRE9NLmpzXCI7XG5pbXBvcnQgeyBzYXZlUHJvamVjdENvbG9yQW5kVG9kbyB9IGZyb20gXCIuL2xvY2FsLXN0b3JhZ2UuanNcIjtcblxuLy8gVGFza3MgYXJlIGtlcHQgaW4gbWVtb3J5IGFuZCBwZXJzaXN0ZWQgYWZ0ZXIgZWFjaCBjaGFuZ2UuXG5sZXQgVG9kb0l0ZW1zID0gW107XG4vL0ZvciBhZGRpbmcgdGhlIHByb2plY3QgbGlzdCBpbnRvIHRoZSBzZWxlY3QgYm94XG5mdW5jdGlvbiBhZGRQcm9qZWN0c1RvU2VsZWN0Qm94KCkge1xuICBjb25zb2xlLmxvZyhwcm9qZWN0TGlzdCk7XG4gIGFkZFByb0xpc3RUb1NlbEJveChwcm9qZWN0TGlzdCk7XG59XG4vL0ZvciBhZGRpbmcgdG9kbyBsaXN0IHRvIHRoZSB0b2RvIGxpc3QgYm94XG4vLyBSZWZyZXNoIHRoZSBhY3RpdmUgdmlldyB3aGVuIGEgbmV3IHRhc2sgYmVsb25ncyB0byBhIGZpbHRlcmVkIGxpc3QuXG5mdW5jdGlvbiBhZGRUb2RvTGlzdCgpIHtcbiAgbGV0IHRvZG9JbnB1dHMgPSBnZXREaWFsb2dWYWx1ZXMoKTtcbiAgVG9kb0l0ZW1zLnB1c2godG9kb0lucHV0cyk7XG4gIGxldCBteUluZGV4ID0gVG9kb0l0ZW1zLmxlbmd0aCAtIDE7XG4gIGlmIChjaGVja1Byb2plY3RNYXRjaGVzKCkgPT09IHRydWUpIHtcbiAgICAvL3VzZWQgZm9yIGNoZWNraW5nIHRoZSBpbnB1dCBwcm9qZWN0IGdpdmVuIG1hdGNoJ3Mgd2l0aCB0aGUgYWN0dWFsIHByb2plY3Qgc2VsZWN0ZWQgd2hpbGUgYWRkaW5nIG5ldyB0b2RvIGl0ZW1cbiAgICBhZGRUb2RvRG9tKG15SW5kZXgpO1xuICB9IGVsc2UgaWYgKGNoZWNrUHJvamVjdE1hdGNoZXMoKSA9PT0gXCJBbGxcIikge1xuICAgIGFkZEFsbFByb2plY3RzVG9Ub2RvTGlzdCgpO1xuICB9IGVsc2UgaWYgKGNoZWNrUHJvamVjdE1hdGNoZXMoKSA9PT0gXCJUb2RheVwiKSB7XG4gICAgYWRkVG9kYXlQcm9qZWN0c1RvVG9kb0xpc3QoKTtcbiAgfVxuICBjb25zb2xlLmxvZyhUb2RvSXRlbXMpOyAvL0p1c3QgZm9yIHZpZXdpbmcgdG9kb0l0ZW1zIGFycmF5IGluIHRoZSBjb25zb2xlXG4gIGNsb3NlVG9kb0RpYWxvZygpO1xuICBzYXZlUHJvamVjdENvbG9yQW5kVG9kbygpLnNhdmVUb2RvKFRvZG9JdGVtcyk7IC8vRm9yIHNhdmluZyB0aGUgVG9kb0l0ZW1zIGFycmF5IGluIHRoZSBsb2NhbCBzdG9yYWdlXG59XG4vL1RoaXMgZnVuY3Rpb24gcmVtb3ZlcyByZW1vdmVzIHRvZG8gaXRlbSBmcm9tIHRoZSB0b2RvIGxpc3QgYm94XG5mdW5jdGlvbiByZW1vdmVUb2RvSXRlbShlKSB7XG4gIGxldCB0b2RvSW5kZXggPSBnZXRSZW1vdmVkVG9kbyhlKTtcbiAgVG9kb0l0ZW1zLnNwbGljZSh0b2RvSW5kZXgsIDEpO1xuICByZW1vdmVUb2RvRnJvbURPTSh0b2RvSW5kZXgpO1xuICBjb25zb2xlLmxvZyhUb2RvSXRlbXMpOyAvL0p1c3QgZm9yIHZpZXdpbmcgdG9kb0l0ZW1zIGFycmF5IGluIHRoZSBjb25zb2xlXG4gIHNldE5ld0luZGV4VG9kbyhOdW1iZXIodG9kb0luZGV4KSk7XG4gIHNhdmVQcm9qZWN0Q29sb3JBbmRUb2RvKCkuc2F2ZVRvZG8oVG9kb0l0ZW1zKTsgLy9Gb3Igc2F2aW5nIHRoZSBUb2RvSXRlbXMgYXJyYXkgaW4gdGhlIGxvY2FsIHN0b3JhZ2Vcbn1cbi8vQWN0aW9uIHRha2VuIHdoZW4gY2hlY2sgYm94IGlzIGNoZWNrZWQgb3IgdW5jaGVja2VkXG5mdW5jdGlvbiBjaGVja2JveEFjdGlvbihlKSB7XG4gIGxldCBjaGVja2JveENsaWNrZWQgPSBnZXRDbGlja2VkQ2hlY2tib3goZSk7XG4gIG1ha2VBY3Rpb24oY2hlY2tib3hDbGlja2VkKTtcbiAgc2F2ZVByb2plY3RDb2xvckFuZFRvZG8oKS5zYXZlVG9kbyhUb2RvSXRlbXMpOyAvL0ZvciBzYXZpbmcgdGhlIFRvZG9JdGVtcyBhcnJheSBpbiB0aGUgbG9jYWwgc3RvcmFnZVxufVxuLy9Gb3Igc2hvd2luZyB0aGUgZWRpdCBkaWFsb2cgYWZ0ZXIgdGhlIGVkaXQgdG9kbyBsaXN0IGlzIGNsaWNrZWRcbmZ1bmN0aW9uIFRvZG9FZGl0QWN0aW9uKGUpIHtcbiAgaWYgKGNoZWNrRGlhbG9nT3Blbk9yQ2xvc2UpIHtcbiAgICBvcGVuVG9kb0RpYWxvZ0ZvckVkaXRpbmcoZSk7XG4gIH1cbn1cbi8vRm9yIHVwZGF0aW5nIHRoZSBlZGl0ZWQgdG9kbyBsaXN0XG5mdW5jdGlvbiB1cGRhdGVUb2RvSW5mbyhlKSB7XG4gIHVwZGF0ZUFycmF5RGF0YShlKTtcbiAgY29uc29sZS5sb2coVG9kb0l0ZW1zKTtcbiAgaWYgKGNoZWNrUHJvamVjdE1hdGNoZXMyKGUpKSB7XG4gICAgdXBkYXRlRE9NKGUpO1xuICB9XG4gIHNhdmVQcm9qZWN0Q29sb3JBbmRUb2RvKCkuc2F2ZVRvZG8oVG9kb0l0ZW1zKTsgLy9Gb3Igc2F2aW5nIHRoZSBUb2RvSXRlbXMgYXJyYXkgaW4gdGhlIGxvY2FsIHN0b3JhZ2Vcbn1cbi8vVXNlZCBmb3IgYWRkaW5nIHRoZSBwcm9qZWN0cyB0byB0aGUgcHJvamVjdCBzZWxlY3QgYm94IG9mIHRoZSBlZGl0IGRpYWxvZ1xuZnVuY3Rpb24gYWRkUHJvamVjdHNUb1NlbGVjdEJveDIoKSB7XG4gIGFkZFByb0xpc3RUb1NlbEJveDIocHJvamVjdExpc3QpO1xufVxuXG5leHBvcnQge1xuICBhZGRQcm9qZWN0c1RvU2VsZWN0Qm94LFxuICBhZGRUb2RvTGlzdCxcbiAgVG9kb0l0ZW1zLFxuICByZW1vdmVUb2RvSXRlbSxcbiAgY2hlY2tib3hBY3Rpb24sXG4gIFRvZG9FZGl0QWN0aW9uLFxuICB1cGRhdGVUb2RvSW5mbyxcbiAgYWRkUHJvamVjdHNUb1NlbGVjdEJveDIsXG59O1xuIiwiaW1wb3J0IHtcbiAgY2hlY2tDbGlja2VkSW5wdXRBbmRQcm9qZWN0VmlldyxcbiAgY2hhbmdlUHJvamVjdFZpZXdDb2xvcixcbn0gZnJvbSBcIi4vRE9NLmpzXCI7XG5pbXBvcnQgeyBzYXZlUHJvamVjdENvbG9yQW5kVG9kbyB9IGZyb20gXCIuL2xvY2FsLXN0b3JhZ2UuanNcIjtcbi8vVGhpcyBmdW5jdGlvbiBnZW5lcmF0ZXMgYSByYW5kb20gY29sb3IgZm9yIHRoZSBuZXdseSBjcmVhdGVkIHByb2plY3RzXG5mdW5jdGlvbiBnZW5lcmF0ZVJhbmRvbUNvbG9yKCkge1xuICBjb25zdCBsZXR0ZXJzID0gXCIwMTIzNDU2Nzg5QUJDREVGXCI7XG4gIGxldCBjb2xvciA9IFwiI1wiO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgIGNvbG9yICs9IGxldHRlcnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMTYpXTtcbiAgfVxuICBpZiAoY29sb3IgPT09IFwiIzAwMDAwMFwiKSB7XG4gICAgZ2VuZXJhdGVSYW5kb21Db2xvcigpO1xuICB9XG4gIHJldHVybiBjb2xvcjtcbn1cbi8vQ2hhbmdlcyB0aGUgY29sb3Igb2YgdGhlIHNlbGVjdGVkIHByb2plY3QgYWZ0ZXIgdGhlIGNvbG9yIGlzIGVkaXRlZFxuLy8gVXBkYXRlIHRoZSB2aXNpYmxlIGhlYWRlciBvbmx5IHdoZW4gaXRzIG93biBjb2xvciBjaGFuZ2VzLCB0aGVuIHNhdmUgYWxsIGNvbG9ycy5cbmZ1bmN0aW9uIGNoYW5nZVNlbGVjdGVkUHJvamVjdFZpZXdDb2xvcihlKSB7XG4gIGlmIChjaGVja0NsaWNrZWRJbnB1dEFuZFByb2plY3RWaWV3KGUpKSB7XG4gICAgY2hhbmdlUHJvamVjdFZpZXdDb2xvcihlKTtcbiAgfVxuICBzYXZlUHJvamVjdENvbG9yQW5kVG9kbygpLnNhdmVDb2xvcigpO1xufVxuXG5leHBvcnQgeyBnZW5lcmF0ZVJhbmRvbUNvbG9yLCBjaGFuZ2VTZWxlY3RlZFByb2plY3RWaWV3Q29sb3IgfTtcbiIsImltcG9ydCB7XG4gIGdldFByb2plY3RDb2xvcixcbiAgY2hhbmdlQ29sb3JGb3JBbGxBbmRUb2RheVByb2plY3QsXG4gIGFkZFByb2plY3REb20sXG59IGZyb20gXCIuL0RPTS5qc1wiO1xuaW1wb3J0IHsgcHJvamVjdExpc3QgfSBmcm9tIFwiLi9wcm9qZWN0cy5qc1wiO1xuaW1wb3J0IHsgVG9kb0l0ZW1zIH0gZnJvbSBcIi4vVG9kby1saXN0LmpzXCI7XG5cbi8vIFRoZSBET00gdXNlcyB0aGlzIGZsYWcgdG8gZGlzdGluZ3Vpc2ggcmVzdG9yZWQgcHJvamVjdHMgZnJvbSBuZXdseSBhZGRlZCBvbmVzLlxuZXhwb3J0IGxldCBsb2FkaW5nRnJvbUxTID0gZmFsc2U7XG4vL1VzZWQgZm9yIHNhdmluZyB0aGUgcHJvamVjdCBsaXN0LHRvZG8gbGlzdCBhbmQgY29sb3JzIGFmdGVyIGV2ZXJ5IHVwZGF0ZSBpcyBtYWRlIG9uIGVpdGhlciBvbmUgb2YgdGhlbVxuZnVuY3Rpb24gc2F2ZVByb2plY3RDb2xvckFuZFRvZG8oKSB7XG4gIGxldCBzYXZlUHJvamVjdCA9IChwcm9qZWN0RGF0YSkgPT4ge1xuICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFwicHJvamVjdExpc3RcIiwgSlNPTi5zdHJpbmdpZnkocHJvamVjdERhdGEpKTtcbiAgICBzYXZlQ29sb3IoKTtcbiAgfTtcblxuICBsZXQgc2F2ZVRvZG8gPSAodG9kb0RhdGEpID0+IHtcbiAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcInRvZG9MaXN0XCIsIEpTT04uc3RyaW5naWZ5KHRvZG9EYXRhKSk7XG4gICAgc2F2ZUNvbG9yKCk7XG4gIH07XG5cbiAgbGV0IHNhdmVDb2xvciA9ICgpID0+IHtcbiAgICBsZXQgY29sb3JBcnJheSA9IFtdO1xuICAgIGNvbG9yQXJyYXkgPSBnZXRQcm9qZWN0Q29sb3IoKTtcbiAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcImNvbG9yTGlzdFwiLCBKU09OLnN0cmluZ2lmeShjb2xvckFycmF5KSk7XG4gIH07XG5cbiAgcmV0dXJuIHsgc2F2ZVByb2plY3QsIHNhdmVUb2RvLCBzYXZlQ29sb3IgfTtcbn1cbi8vRm9yIGxvYWRpbmcgdGhlIHByb2plY3QgbGlzdCwgdG9kbyBsaXN0IGFuZCBjb2xvcnMgd2hlbiB0aGUgd2Vic2l0ZSBpcyBjbG9zZWQgb3IgcmVzdGFydGVkXG5mdW5jdGlvbiBsb2FkUHJvamVjdENvbG9yQW5kVG9kbygpIHtcbiAgbGV0IGxvYWRQcm9qZWN0cyA9ICgpID0+IHtcbiAgICBwcm9qZWN0TGlzdC5sZW5ndGggPSAwO1xuICAgIGxldCBteUFycmF5ID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcInByb2plY3RMaXN0XCIpKTtcbiAgICBteUFycmF5LmZvckVhY2goKGl0ZW0pID0+IHtcbiAgICAgIHByb2plY3RMaXN0LnB1c2goaXRlbSk7XG4gICAgfSk7XG4gICAgbGV0IG15Q29sb3JMaXN0ID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcImNvbG9yTGlzdFwiKSk7XG4gICAgLy8gVGhlIGZpcnN0IHR3byBzYXZlZCBjb2xvcnMgYmVsb25nIHRvIHRoZSBBbGwgYW5kIFRvZGF5IHZpZXdzLlxuICAgIGxldCBjb2xvckNvdW50ZXIgPSAyO1xuICAgIC8vTG9hZGluZyBwcm9qZWN0IGxpc3QgaXRlbXMgYW5kIHBsYWNpbmcgdGhlbSB0byB0aGUgRE9NXG4gICAgY2hhbmdlQ29sb3JGb3JBbGxBbmRUb2RheVByb2plY3QoKTtcbiAgICBwcm9qZWN0TGlzdC5mb3JFYWNoKChpdGVtKSA9PiB7XG4gICAgICBsb2FkaW5nRnJvbUxTID0gdHJ1ZTtcbiAgICAgIGFkZFByb2plY3REb20obXlDb2xvckxpc3RbY29sb3JDb3VudGVyXSwgaXRlbSk7XG4gICAgICBjb2xvckNvdW50ZXIgKz0gMTtcbiAgICB9KTtcbiAgICBsb2FkaW5nRnJvbUxTID0gZmFsc2U7XG4gIH07XG4gIC8vTG9hZGluZyBUb2RvSXRlbXMgYXJyYXkgd2l0aCB0aGUgcHJldmlvdXNseSBmaWxsZWQgdG9kb0l0ZW1zIGZyb20gbG9jYWwgc3RvcmFnZVxuICBsZXQgbG9hZFRvZG9MaXN0ID0gKCkgPT4ge1xuICAgIGxldCBteUFycmF5ID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcInRvZG9MaXN0XCIpKTtcbiAgICBteUFycmF5LmZvckVhY2goKGl0ZW0pID0+IHtcbiAgICAgIFRvZG9JdGVtcy5wdXNoKGl0ZW0pO1xuICAgIH0pO1xuICB9O1xuXG4gIHJldHVybiB7IGxvYWRQcm9qZWN0cywgbG9hZFRvZG9MaXN0IH07XG59XG5cbmV4cG9ydCB7IHNhdmVQcm9qZWN0Q29sb3JBbmRUb2RvLCBsb2FkUHJvamVjdENvbG9yQW5kVG9kbyB9O1xuIiwiaW1wb3J0IHtcbiAgZ2V0UHJvamVjdE5hbWUsXG4gIGNsb3NlUHJvamVjdERpYWxvZyxcbiAgYWRkUHJvamVjdERvbSxcbiAgZ2V0QWxsUmVsYXRlZFByb2plY3RJbmRleCxcbiAgcHV0QWxsUHJvamVjdHNUb0RPTSxcbiAgZ2V0VG9kYXlQcm9qZWN0SW5kZXgsXG4gIHJlbW92ZUFsbFByb2plY3RzQW5kVG9kb0Zyb21ET00sXG4gIGNoYW5nZUhlYWRlclRleHRUb0FsbCxcbiAgc2V0UHJvamVjdFZpZXdDb2xvcixcbiAgY2hhbmdlUHJvamVjdEJhY2tncm91bmQsXG4gIGdldENsaWNrZWRQcm9qZWN0SW5kZXgsXG59IGZyb20gXCIuL0RPTS5qc1wiO1xuaW1wb3J0IHsgVG9kb0l0ZW1zIH0gZnJvbSBcIi4vVG9kby1saXN0LmpzXCI7XG5pbXBvcnQgeyBnZW5lcmF0ZVJhbmRvbUNvbG9yIH0gZnJvbSBcIi4vY29sb3Itdmlldy5qc1wiO1xuaW1wb3J0IHsgc2F2ZVByb2plY3RDb2xvckFuZFRvZG8gfSBmcm9tIFwiLi9sb2NhbC1zdG9yYWdlLmpzXCI7XG5cbi8vIFBlcnNvbmFsIGlzIHRoZSBkZWZhdWx0IHByb2plY3QgcmV0YWluZWQgd2hlbiB0aGUgbGlzdCBpcyByZXNldC5cbmxldCBwcm9qZWN0TGlzdCA9IFtcIlBlcnNvbmFsXCJdO1xuLy9Gb3IgYWRkaW5nIGEgcHJvamVjdCB0byB0aGUgcHJvamVjdCBsaXN0XG5mdW5jdGlvbiBhZGRQcm9qZWN0cygpIHtcbiAgY29uc3QgcHJvamVjdElucHV0ID0gZ2V0UHJvamVjdE5hbWUoKTtcbiAgcHJvamVjdExpc3QucHVzaChwcm9qZWN0SW5wdXQudmFsdWUpO1xuICBsZXQgbXlDb2xvciA9IGdlbmVyYXRlUmFuZG9tQ29sb3IoKTtcbiAgYWRkUHJvamVjdERvbShteUNvbG9yKTtcbiAgY29uc29sZS5sb2cocHJvamVjdExpc3QpOyAvL0p1c3QgZm9yIHZpZXdpbmcgdGhlIHByb2plY3QgbGlzdCBhcnJheSBpbiB0aGUgY29uc29sZVxuICBjbG9zZVByb2plY3REaWFsb2coKTtcbiAgc2F2ZVByb2plY3RDb2xvckFuZFRvZG8oKS5zYXZlUHJvamVjdChwcm9qZWN0TGlzdCk7IC8vRm9yIHNhdmluZyB0aGUgcHJvamVjdExpc3QgYXJyYXkgaW4gdGhlIGxvY2FsIHN0b3JhZ2Vcbn1cblxuLy8gZnVuY3Rpb24gcmVtb3ZlUHJvamVjdHMoZSl7XG4vLyAgICAgY29uc3QgcHJvamVjdEluZGV4PWdldFJlbW92ZWRQcm9qZWN0KGUpO1xuLy8gICAgIHByb2plY3RMaXN0LnNwbGljZShwcm9qZWN0SW5kZXgsMSk7XG4vLyAgICAgcmVtb3ZlUHJvamVjdEZyb21ET00ocHJvamVjdEluZGV4KTtcbi8vICAgICBjb25zb2xlLmxvZyhwcm9qZWN0TGlzdCk7Ly9KdXN0IGZvciB2aWV3aW5nIHRoZSBwcm9qZWN0IGxpc3QgYXJyYXkgaW4gdGhlIGNvbnNvbGVcbi8vICAgICBzZXROZXdJbmRleCgpO1xuLy8gfVxuLy9GdW5jdGlvbnMgd2hlbiBvbmUgb2YgdGhlIHByb2plY3QgbGlzdCBkaXYgaXMgY2xpY2tlZCBhbmQgaXQgcHJldmlld3MgYWxsIHRoZSB0b2RvIGxpc3RzIHJlbGF0ZWQgdG8gdGhlIHNhbWUgcHJvamVjdCBpbiB0aGUgdG9kbyBsaXN0XG4vLyBQcm9qZWN0IGZpbHRlcnMgcmVuZGVyIG1hdGNoaW5nIHRhc2tzIGFuZCB1cGRhdGUgdGhlIHNlbGVjdGVkIHZpZXcuXG5mdW5jdGlvbiBhZGRQcm9qZWN0c1RvVG9kb0xpc3QoZSkge1xuICBsZXQgcmVsYXRlZFByb2plY3RzSW5kZXggPSBnZXRBbGxSZWxhdGVkUHJvamVjdEluZGV4KGUpO1xuICBwdXRBbGxQcm9qZWN0c1RvRE9NKHJlbGF0ZWRQcm9qZWN0c0luZGV4KTtcbiAgc2V0UHJvamVjdFZpZXdDb2xvcihlKTtcbiAgY2hhbmdlUHJvamVjdEJhY2tncm91bmQoZSk7XG4gIGdldENsaWNrZWRQcm9qZWN0SW5kZXgoZSk7XG59XG4vL0Z1bmN0aW9ucyB3aGVuIGFsbCBkaXYgaXMgY2xpY2tlZCBhbmQgaXQgZGlzcGxheXMgYWxsIHByb2plY3RzIGF0IHRoZSBzYW1lIHRpbWUgaW4gdGhlIHRvZG8gbGlzdFxuZnVuY3Rpb24gYWRkQWxsUHJvamVjdHNUb1RvZG9MaXN0KGUpIHtcbiAgbGV0IGFsbFByb2plY3RzTGlzdCA9IFtdO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IFRvZG9JdGVtcy5sZW5ndGg7IGkrKykge1xuICAgIGFsbFByb2plY3RzTGlzdC5wdXNoKGkpO1xuICB9XG4gIGNoYW5nZUhlYWRlclRleHRUb0FsbCgpO1xuICBwdXRBbGxQcm9qZWN0c1RvRE9NKGFsbFByb2plY3RzTGlzdCk7XG4gIGNoYW5nZVByb2plY3RCYWNrZ3JvdW5kKGUpO1xuICBzZXRQcm9qZWN0Vmlld0NvbG9yKFwiQWxsXCIpO1xufVxuLy9GdW5jdGlvbnMgd2hlbiB0b2RheSBkaXYgaXMgY2xpY2tlZCBhbmQgaXQgZGlzcGxheXMgcHJvamVjdHMgdGhhdCBhcmUgZm9yIHRvZGF5XG5mdW5jdGlvbiBhZGRUb2RheVByb2plY3RzVG9Ub2RvTGlzdChlKSB7XG4gIGxldCB0b2RheVByb2plY3RzSW5kZXggPSBnZXRUb2RheVByb2plY3RJbmRleCgpO1xuICBwdXRBbGxQcm9qZWN0c1RvRE9NKHRvZGF5UHJvamVjdHNJbmRleCk7XG4gIGNoYW5nZVByb2plY3RCYWNrZ3JvdW5kKGUpO1xuICBzZXRQcm9qZWN0Vmlld0NvbG9yKFwiVG9kYXlcIik7XG59XG5cbi8vRm9yIHJlbW92aW5nIGFsbCB0aGUgcHJvamVjdHNcbmZ1bmN0aW9uIHJlbW92ZUFsbFByb2plY3RzKCkge1xuICBwcm9qZWN0TGlzdC5sZW5ndGggPSAxO1xuICBUb2RvSXRlbXMubGVuZ3RoID0gMDtcbiAgcmVtb3ZlQWxsUHJvamVjdHNBbmRUb2RvRnJvbURPTSgpO1xuICBhZGRQcm9qZWN0RG9tKFwiI0RFQUM4MFwiKTtcbiAgc2F2ZVByb2plY3RDb2xvckFuZFRvZG8oKS5zYXZlUHJvamVjdChwcm9qZWN0TGlzdCk7IC8vRm9yIHNhdmluZyB0aGUgcHJvamVjdExpc3QgYXJyYXkgaW4gdGhlIGxvY2FsIHN0b3JhZ2VcbiAgc2F2ZVByb2plY3RDb2xvckFuZFRvZG8oKS5zYXZlVG9kbyhUb2RvSXRlbXMpO1xufVxuXG5leHBvcnQge1xuICBhZGRQcm9qZWN0cyxcbiAgcHJvamVjdExpc3QsXG4gIGFkZFByb2plY3RzVG9Ub2RvTGlzdCxcbiAgYWRkQWxsUHJvamVjdHNUb1RvZG9MaXN0LFxuICBhZGRUb2RheVByb2plY3RzVG9Ub2RvTGlzdCxcbiAgcmVtb3ZlQWxsUHJvamVjdHMsXG59O1xuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHRpZDogbW9kdWxlSWQsXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSAobW9kdWxlKSA9PiB7XG5cdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuXHRcdCgpID0+IChtb2R1bGVbJ2RlZmF1bHQnXSkgOlxuXHRcdCgpID0+IChtb2R1bGUpO1xuXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCB7IGE6IGdldHRlciB9KTtcblx0cmV0dXJuIGdldHRlcjtcbn07IiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5nID0gKGZ1bmN0aW9uKCkge1xuXHRpZiAodHlwZW9mIGdsb2JhbFRoaXMgPT09ICdvYmplY3QnKSByZXR1cm4gZ2xvYmFsVGhpcztcblx0dHJ5IHtcblx0XHRyZXR1cm4gdGhpcyB8fCBuZXcgRnVuY3Rpb24oJ3JldHVybiB0aGlzJykoKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGlmICh0eXBlb2Ygd2luZG93ID09PSAnb2JqZWN0JykgcmV0dXJuIHdpbmRvdztcblx0fVxufSkoKTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwidmFyIHNjcmlwdFVybDtcbmlmIChfX3dlYnBhY2tfcmVxdWlyZV9fLmcuaW1wb3J0U2NyaXB0cykgc2NyaXB0VXJsID0gX193ZWJwYWNrX3JlcXVpcmVfXy5nLmxvY2F0aW9uICsgXCJcIjtcbnZhciBkb2N1bWVudCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5kb2N1bWVudDtcbmlmICghc2NyaXB0VXJsICYmIGRvY3VtZW50KSB7XG5cdGlmIChkb2N1bWVudC5jdXJyZW50U2NyaXB0KVxuXHRcdHNjcmlwdFVybCA9IGRvY3VtZW50LmN1cnJlbnRTY3JpcHQuc3JjO1xuXHRpZiAoIXNjcmlwdFVybCkge1xuXHRcdHZhciBzY3JpcHRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJzY3JpcHRcIik7XG5cdFx0aWYoc2NyaXB0cy5sZW5ndGgpIHtcblx0XHRcdHZhciBpID0gc2NyaXB0cy5sZW5ndGggLSAxO1xuXHRcdFx0d2hpbGUgKGkgPiAtMSAmJiAoIXNjcmlwdFVybCB8fCAhL15odHRwKHM/KTovLnRlc3Qoc2NyaXB0VXJsKSkpIHNjcmlwdFVybCA9IHNjcmlwdHNbaS0tXS5zcmM7XG5cdFx0fVxuXHR9XG59XG4vLyBXaGVuIHN1cHBvcnRpbmcgYnJvd3NlcnMgd2hlcmUgYW4gYXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCB5b3UgbXVzdCBzcGVjaWZ5IGFuIG91dHB1dC5wdWJsaWNQYXRoIG1hbnVhbGx5IHZpYSBjb25maWd1cmF0aW9uXG4vLyBvciBwYXNzIGFuIGVtcHR5IHN0cmluZyAoXCJcIikgYW5kIHNldCB0aGUgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gdmFyaWFibGUgZnJvbSB5b3VyIGNvZGUgdG8gdXNlIHlvdXIgb3duIGxvZ2ljLlxuaWYgKCFzY3JpcHRVcmwpIHRocm93IG5ldyBFcnJvcihcIkF1dG9tYXRpYyBwdWJsaWNQYXRoIGlzIG5vdCBzdXBwb3J0ZWQgaW4gdGhpcyBicm93c2VyXCIpO1xuc2NyaXB0VXJsID0gc2NyaXB0VXJsLnJlcGxhY2UoLyMuKiQvLCBcIlwiKS5yZXBsYWNlKC9cXD8uKiQvLCBcIlwiKS5yZXBsYWNlKC9cXC9bXlxcL10rJC8sIFwiL1wiKTtcbl9fd2VicGFja19yZXF1aXJlX18ucCA9IHNjcmlwdFVybDsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm5jID0gdW5kZWZpbmVkOyIsImltcG9ydCBcIi4vc3R5bGUuY3NzXCI7XG5pbXBvcnQgYWRkSWNvblNtYWxsIGZyb20gXCIuL2ltYWdlcy9hZGQtc21hbGwucG5nXCI7XG5pbXBvcnQgYWRkSWNvbkxhcmdlIGZyb20gXCIuL2ltYWdlcy9hZGQtbGFyZ2UucG5nXCI7XG5pbXBvcnQge1xuICBhZGRQcm9qZWN0cyxcbiAgYWRkUHJvamVjdHNUb1RvZG9MaXN0LFxuICBhZGRBbGxQcm9qZWN0c1RvVG9kb0xpc3QsXG4gIGFkZFRvZGF5UHJvamVjdHNUb1RvZG9MaXN0LFxuICByZW1vdmVBbGxQcm9qZWN0cyxcbn0gZnJvbSBcIi4vcHJvamVjdHMuanNcIjtcbmltcG9ydCB7XG4gIGFkZFByb2plY3RzVG9TZWxlY3RCb3gsXG4gIGFkZFRvZG9MaXN0LFxuICByZW1vdmVUb2RvSXRlbSxcbiAgY2hlY2tib3hBY3Rpb24sXG4gIFRvZG9FZGl0QWN0aW9uLFxuICB1cGRhdGVUb2RvSW5mbyxcbiAgYWRkUHJvamVjdHNUb1NlbGVjdEJveDIsXG59IGZyb20gXCIuL1RvZG8tbGlzdC5qc1wiO1xuaW1wb3J0IHsgYWRkUHJvamVjdERvbSB9IGZyb20gXCIuL0RPTS5qc1wiO1xuaW1wb3J0IHsgY2hhbmdlU2VsZWN0ZWRQcm9qZWN0Vmlld0NvbG9yIH0gZnJvbSBcIi4vY29sb3Itdmlldy5qc1wiO1xuaW1wb3J0IHsgbG9hZFByb2plY3RDb2xvckFuZFRvZG8gfSBmcm9tIFwiLi9sb2NhbC1zdG9yYWdlLmpzXCI7XG5cbi8vIFRyYWNrIHdoZW4gdGhlIHByb2plY3QgZHJvcGRvd25zIG5lZWQgdG8gYmUgcmVidWlsdCBhZnRlciBwcm9qZWN0IGNoYW5nZXMuXG5sZXQgYWRkUHJvalRvU2VsQm94Q29udHIgPSB0cnVlO1xubGV0IGFkZFByb2pUb1NlbEJveENvbnRyMiA9IHRydWU7XG5cbmNvbnN0IGFkZEljb25TbWFsbEltYWdlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5hZGQtaWNvbi1zbWFsbFwiKTtcbmNvbnN0IGFkZEljb25MYXJnZUltYWdlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5hZGQtaWNvbi1sYXJnZVwiKTtcbi8vVGhpcyBpZiBzdGF0ZW1lbnQgaXMgdXNlZCBmb3IgbG9hZGluZyB0aGUgcGFnZSB3aGVuIHRoZSBsb2NhbCBzdG9yYWdlIGlzIGVtcHR5XG4vLyBSZXN0b3JlIHNhdmVkIGRhdGEgb3IgY3JlYXRlIHRoZSBpbml0aWFsIFBlcnNvbmFsIHByb2plY3QuXG5pZiAobG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJwcm9qZWN0TGlzdFwiKSA9PT0gbnVsbCkge1xuICBhZGRQcm9qZWN0RG9tKFwiI0RFQUM4MFwiKTsgLy9Vc2VkIGZvciBpbml0aWFsbHkgcHV0dGluZyB0aGUgUGVyc29uYWwgcHJvamVjdCBpbiB0aGUgcHJvamVjdCBsaXN0XG4gIGFkZEFsbFByb2plY3RzVG9Ub2RvTGlzdCgpOyAvL1VzZWQgZm9yIGluaXRpYWxseSBzZWxlY3Rpb24gdGhlIGFsbCBwcm9qZWN0c1xufVxuLy9UaGlzIGVsc2Ugc3RhdGVtZW50IGlzIHVzZWQgZm9yIGxvYWRpbmcgdGhlIHBhZ2UgZnJvbSB0aGUgbG9jYWwgc3RvcmFnZSB3aGVuIHRoZSBsb2NhbCBzdG9yYWdlIGlzIG5vdCBlbXB0eVxuZWxzZSB7XG4gIGxvYWRQcm9qZWN0Q29sb3JBbmRUb2RvKCkubG9hZFByb2plY3RzKCk7XG4gIGlmIChsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcInRvZG9MaXN0XCIpICE9PSBudWxsKSB7XG4gICAgbG9hZFByb2plY3RDb2xvckFuZFRvZG8oKS5sb2FkVG9kb0xpc3QoKTtcbiAgfVxuICBhZGRBbGxQcm9qZWN0c1RvVG9kb0xpc3QoKTtcbn1cblxuYWRkSWNvblNtYWxsSW1hZ2UuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNteS1kaWFsb2dcIikuc2hvdygpO1xufSk7XG5cbi8vVXNlZCBmb3IgaGlkaW5nIGRpYWxvZ3Mgd2hlbiB1c2VyIGNsaWNrcyBvdXRzaWRlIG9mIHRoZSBkaWFsb2cgYm94ZXNcblxubGV0IG15RGlhbG9nID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNteS1kaWFsb2dcIik7XG5sZXQgbXlEaWFsb2cyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNteS1kaWFsb2cyXCIpO1xubGV0IG15RGlhbG9nMyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjbXktZGlhbG9nM1wiKTtcbi8vIENsb3NlIG9wZW4gZGlhbG9ncyB3aGVuIHRoZSB1c2VyIGNsaWNrcyBvdXRzaWRlIHRoZW0uXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKGUpID0+IHtcbiAgaWYgKFxuICAgICFteURpYWxvZy5jb250YWlucyhlLnRhcmdldCkgJiZcbiAgICBteURpYWxvZy5vcGVuICYmXG4gICAgIWFkZEljb25TbWFsbEltYWdlLmNvbnRhaW5zKGUudGFyZ2V0KVxuICApIHtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI215LWZvcm1cIikucmVzZXQoKTtcbiAgICBteURpYWxvZy5jbG9zZSgpO1xuICB9IGVsc2UgaWYgKFxuICAgICFteURpYWxvZzIuY29udGFpbnMoZS50YXJnZXQpICYmXG4gICAgbXlEaWFsb2cyLm9wZW4gJiZcbiAgICAhYWRkSWNvbkxhcmdlSW1hZ2UuY29udGFpbnMoZS50YXJnZXQpXG4gICkge1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjbXktZm9ybTJcIikucmVzZXQoKTtcbiAgICBteURpYWxvZzIuY2xvc2UoKTtcbiAgfSBlbHNlIGlmICghbXlEaWFsb2czLmNvbnRhaW5zKGUudGFyZ2V0KSAmJiBteURpYWxvZzMub3Blbikge1xuICAgIG15RGlhbG9nMy5jbG9zZSgpO1xuICB9XG59KTtcblxuLy9Vc2VkIGZvciBhZGRpbmcgdGhlIHByb2plY3QgZnJvbSB0aGUgZGlhbG9nIHN1Ym1pdHRlZCB0byB0aGUgcHJvamVjdCBsaXN0XG5cbmRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjbXktZm9ybVwiKS5hZGRFdmVudExpc3RlbmVyKFwic3VibWl0XCIsIChlKSA9PiB7XG4gIGUucHJldmVudERlZmF1bHQoKTtcbiAgYWRkUHJvamVjdHMoKTtcbiAgYWRkUHJvalRvU2VsQm94Q29udHIgPSB0cnVlO1xuICBhZGRQcm9qVG9TZWxCb3hDb250cjIgPSB0cnVlO1xufSk7XG5cbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBmdW5jdGlvbiAoZSkge1xuICAvLyBjb25zdCB0YXJnZXQ9ZS50YXJnZXQuY2xvc2VzdChcIiNyZW1vdmUtaWNvbj5pbWdcIik7Ly9Gb3IgcmVtb3ZpbmcgaXRlbXMgZnJvbSB0aGUgbGlzdCBvZiBwcm9qZWN0c1xuICBjb25zdCB0YXJnZXQyID0gZS50YXJnZXQuY2xvc2VzdChcIiNyZW1vdmUtaWNvbjI+aW1nXCIpOyAvL0ZvciByZW1vdmluZyBpdGVtcyBpbiB0aGUgdG9kbyBsaXN0XG4gIGNvbnN0IHRhcmdldDMgPSBlLnRhcmdldC5jbG9zZXN0KFwiLnByb2plY3QtbGlzdD5kaXY+c3BhblwiKTsgLy9BZnRlciBvbmUgb2YgdGhlIHByb2plY3QgbGlzdCBkaXYgaXMgY2xpY2tlZFxuXG4gIC8vIGlmKCh0YXJnZXQpKXtcbiAgLy8gICAgIHJlbW92ZVByb2plY3RzKGUpO1xuICAvLyB9XG4gIGlmICh0YXJnZXQyKSB7XG4gICAgcmVtb3ZlVG9kb0l0ZW0oZSk7XG4gIH0gZWxzZSBpZiAodGFyZ2V0Mykge1xuICAgIGFkZFByb2plY3RzVG9Ub2RvTGlzdChlKTtcbiAgfVxufSk7XG4vL1VzZWQgd2hlbiBhbGwgcHJvamVjdHMgaXMgY2xpY2tlZCBmb3Igc2hvd2luZyB0aGUgYWxsIHRvZG8gbGlzdHNcbmRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuYWxsLXByb2plY3RzPi5hbGxcIikuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChlKSA9PiB7XG4gIGFkZEFsbFByb2plY3RzVG9Ub2RvTGlzdChlKTtcbn0pO1xuLy9Vc2VkIHdoZW4gdG9kYXkgcHJvamVjdHMgaXMgY2xpY2tlZCBmb3Igc2hvd2luZyB0aGUgYWxsIHRvZG8gbGlzdHMgdGhhdCBhcmUgZm9yIHRvZGF5XG5kb2N1bWVudFxuICAucXVlcnlTZWxlY3RvcihcIi50b2RheS1wcm9qZWN0cz4udG9kYXlcIilcbiAgLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoZSkgPT4ge1xuICAgIGFkZFRvZGF5UHJvamVjdHNUb1RvZG9MaXN0KGUpO1xuICB9KTtcbi8vVXNlZCB3aGVuIHJlc2V0IHByb2plY3RzIGJ1dHRvbiBpcyBjbGlja2VkXG5kb2N1bWVudFxuICAucXVlcnlTZWxlY3RvcihcIi5yZXNldC1wcm9qZWN0cz5idXR0b25cIilcbiAgLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB7XG4gICAgaWYgKCF3aW5kb3cuY29uZmlybShcIlJlc2V0IGFsbCBwcm9qZWN0cyBhbmQgdGFza3M/IFRoaXMgY2Fubm90IGJlIHVuZG9uZS5cIikpXG4gICAgICByZXR1cm47XG4gICAgcmVtb3ZlQWxsUHJvamVjdHMoKTtcbiAgICBhZGRQcm9qVG9TZWxCb3hDb250ciA9IHRydWU7XG4gICAgYWRkUHJvalRvU2VsQm94Q29udHIyID0gdHJ1ZTtcbiAgICBhZGRBbGxQcm9qZWN0c1RvVG9kb0xpc3QoKTtcbiAgfSk7XG4vL0ZvciBhZGRpbmcgYWN0aW9uIGxpc3RlbmVyIHdoZW4gYSBjb2xvciBpbnB1dCBpcyBjaGFuZ2VkIGJ5IHRoZSBwcm9qZWN0c1xuZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNhbGxcIikuYWRkRXZlbnRMaXN0ZW5lcihcImlucHV0XCIsIChlKSA9PiB7XG4gIGNoYW5nZVNlbGVjdGVkUHJvamVjdFZpZXdDb2xvcihlKTtcbn0pO1xuXG5kb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3RvZGF5XCIpLmFkZEV2ZW50TGlzdGVuZXIoXCJpbnB1dFwiLCAoZSkgPT4ge1xuICBjaGFuZ2VTZWxlY3RlZFByb2plY3RWaWV3Q29sb3IoZSk7XG59KTtcblxuZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wcm9qZWN0LWxpc3RcIikuYWRkRXZlbnRMaXN0ZW5lcihcImlucHV0XCIsIChlKSA9PiB7XG4gIGNoYW5nZVNlbGVjdGVkUHJvamVjdFZpZXdDb2xvcihlKTtcbn0pO1xuXG4vL1RvZG8tbGlzdCBtb2R1bGVcblxuLy9BZnRlciBjbGlja2luZyB0aGUgYWRkIGl0ZW0gdGhlIGRpYWxvZyBib3ggd2lsbCBzaG93XG5hZGRJY29uTGFyZ2VJbWFnZS5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI215LWRpYWxvZzJcIikuc2hvdygpO1xuICBpZiAoYWRkUHJvalRvU2VsQm94Q29udHIpIHtcbiAgICBhZGRQcm9qZWN0c1RvU2VsZWN0Qm94KCk7XG4gICAgYWRkUHJvalRvU2VsQm94Q29udHIgPSBmYWxzZTtcbiAgfVxufSk7XG4vL0ZvciBzdWJtaXR0aW5nIHRoZSBuZXdseSBhZGRlZCB0b2RvIGl0ZW1cbmRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjbXktZm9ybTJcIikuYWRkRXZlbnRMaXN0ZW5lcihcInN1Ym1pdFwiLCAoZSkgPT4ge1xuICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIGFkZFRvZG9MaXN0KCk7XG59KTtcbi8vXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZnVuY3Rpb24gKGUpIHtcbiAgY29uc3QgY2hlY2tib3hDbGljayA9IGUudGFyZ2V0LmNsb3Nlc3QoXCIubXlDaGVja2JveFwiKTtcbiAgY29uc3QgVG9kb0VkaXQgPSBlLnRhcmdldC5jbG9zZXN0KFwiI2VkaXQtaWNvbj5pbWdcIik7XG4gIGxldCB0b2RvRWRpdENsaWNrZWQgPSBmYWxzZTtcblxuICBpZiAoY2hlY2tib3hDbGljaykge1xuICAgIGNoZWNrYm94QWN0aW9uKGUpO1xuICB9IGVsc2UgaWYgKFRvZG9FZGl0KSB7XG4gICAgLy9BZnRlciBvbmUgb2YgdGhlIHRvZG8gbGlzdCBlZGl0IGltYWdlIGlzIGNsaWNrZWRcbiAgICBUb2RvRWRpdEFjdGlvbihlKTtcbiAgICBpZiAoYWRkUHJvalRvU2VsQm94Q29udHIyKSB7XG4gICAgICBhZGRQcm9qZWN0c1RvU2VsZWN0Qm94MigpO1xuICAgICAgYWRkUHJvalRvU2VsQm94Q29udHIyID0gZmFsc2U7XG4gICAgfVxuICAgIHRvZG9FZGl0Q2xpY2tlZCA9IHRydWU7XG4gIH1cbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNteS1mb3JtM1wiKS5hZGRFdmVudExpc3RlbmVyKFwic3VibWl0XCIsICgpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgaWYgKHRvZG9FZGl0Q2xpY2tlZCkge1xuICAgICAgdXBkYXRlVG9kb0luZm8oZSk7XG4gICAgICB0b2RvRWRpdENsaWNrZWQgPSBmYWxzZTtcbiAgICB9XG4gIH0pO1xufSk7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=