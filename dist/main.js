/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   AnalyzeArray: () => (/* binding */ AnalyzeArray),\n/* harmony export */   CaesarCipher: () => (/* binding */ CaesarCipher),\n/* harmony export */   Calculator: () => (/* binding */ Calculator),\n/* harmony export */   Capitalize: () => (/* binding */ Capitalize),\n/* harmony export */   ReverseString: () => (/* binding */ ReverseString)\n/* harmony export */ });\nfunction Capitalize(word) {\n    return word[0].toUpperCase() + word.slice(1)\n}\n\nfunction ReverseString(word) {\n    let reverse = ''\n    for (let i = word.length - 1; i >= 0; i--) {\n        reverse += word[i]\n    }\n\n    return reverse\n}\n\nfunction Calculator(num1, num2, operation) {\n    if (typeof num1 != \"number\" || typeof num2 != \"number\") {\n        console.log(\"Please enter numbers\")\n        return\n    }\n    const op = operation.toLowerCase().trim()\n\n    switch(op) {\n        case \"add\":\n            return num1 + num2\n        \n        case \"subtract\":\n            return num1 - num2 \n\n        case \"multiply\":\n            return num1 * num2\n\n        case \"divide\":\n            return num1 / num2\n        \n        default:\n            console.log(\"Please enter a valid input\")\n    }\n\n}\n\nfunction CaesarCipher(word, shift) {\n\n    let alpha = \"abcdefghijklmnopqrstuvwxyz\".split('')\n    let NewWord = ''\n\n    for (let letter of word) {\n        let index = alpha.indexOf(letter.toLowerCase())\n        let Newindex = index + shift\n        Newindex = Newindex % 26 \n\n        if (!alpha.includes(letter.toLowerCase())) NewWord += letter\n        \n        else if (letter == letter.toUpperCase()) NewWord += alpha[Newindex].toUpperCase()\n        \n        else NewWord += alpha[Newindex]\n    }\n\n    return NewWord\n}\n\nfunction AnalyzeArray(array) { \n    let sum = 0\n    let minnum = null\n    let maxnum = null\n\n    for (let item of array) {\n        sum += item \n\n        if (minnum === null) minnum = item\n        else if (minnum > item) minnum = item\n\n        if (maxnum === null) maxnum = item\n        else if (maxnum < item) maxnum = item\n    }\n\n    let object = {\n        average: sum / array.length,\n        min: minnum,\n        max: maxnum,\n        length: array.length\n    }\n    \n    return object\n} //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBTztBQUNQO0FBQ0E7O0FBRU87QUFDUDtBQUNBLGtDQUFrQyxRQUFRO0FBQzFDO0FBQ0E7O0FBRUE7QUFDQTs7QUFFTztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBOztBQUVPOztBQUVQO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRU87QUFDUDtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90ZXN0aW5nLXByYWN0aWNlLy4vc3JjL2luZGV4LmpzP2YwZDciXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGZ1bmN0aW9uIENhcGl0YWxpemUod29yZCkge1xuICAgIHJldHVybiB3b3JkWzBdLnRvVXBwZXJDYXNlKCkgKyB3b3JkLnNsaWNlKDEpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBSZXZlcnNlU3RyaW5nKHdvcmQpIHtcbiAgICBsZXQgcmV2ZXJzZSA9ICcnXG4gICAgZm9yIChsZXQgaSA9IHdvcmQubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgICAgcmV2ZXJzZSArPSB3b3JkW2ldXG4gICAgfVxuXG4gICAgcmV0dXJuIHJldmVyc2Vcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIENhbGN1bGF0b3IobnVtMSwgbnVtMiwgb3BlcmF0aW9uKSB7XG4gICAgaWYgKHR5cGVvZiBudW0xICE9IFwibnVtYmVyXCIgfHwgdHlwZW9mIG51bTIgIT0gXCJudW1iZXJcIikge1xuICAgICAgICBjb25zb2xlLmxvZyhcIlBsZWFzZSBlbnRlciBudW1iZXJzXCIpXG4gICAgICAgIHJldHVyblxuICAgIH1cbiAgICBjb25zdCBvcCA9IG9wZXJhdGlvbi50b0xvd2VyQ2FzZSgpLnRyaW0oKVxuXG4gICAgc3dpdGNoKG9wKSB7XG4gICAgICAgIGNhc2UgXCJhZGRcIjpcbiAgICAgICAgICAgIHJldHVybiBudW0xICsgbnVtMlxuICAgICAgICBcbiAgICAgICAgY2FzZSBcInN1YnRyYWN0XCI6XG4gICAgICAgICAgICByZXR1cm4gbnVtMSAtIG51bTIgXG5cbiAgICAgICAgY2FzZSBcIm11bHRpcGx5XCI6XG4gICAgICAgICAgICByZXR1cm4gbnVtMSAqIG51bTJcblxuICAgICAgICBjYXNlIFwiZGl2aWRlXCI6XG4gICAgICAgICAgICByZXR1cm4gbnVtMSAvIG51bTJcbiAgICAgICAgXG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIlBsZWFzZSBlbnRlciBhIHZhbGlkIGlucHV0XCIpXG4gICAgfVxuXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBDYWVzYXJDaXBoZXIod29yZCwgc2hpZnQpIHtcblxuICAgIGxldCBhbHBoYSA9IFwiYWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXpcIi5zcGxpdCgnJylcbiAgICBsZXQgTmV3V29yZCA9ICcnXG5cbiAgICBmb3IgKGxldCBsZXR0ZXIgb2Ygd29yZCkge1xuICAgICAgICBsZXQgaW5kZXggPSBhbHBoYS5pbmRleE9mKGxldHRlci50b0xvd2VyQ2FzZSgpKVxuICAgICAgICBsZXQgTmV3aW5kZXggPSBpbmRleCArIHNoaWZ0XG4gICAgICAgIE5ld2luZGV4ID0gTmV3aW5kZXggJSAyNiBcblxuICAgICAgICBpZiAoIWFscGhhLmluY2x1ZGVzKGxldHRlci50b0xvd2VyQ2FzZSgpKSkgTmV3V29yZCArPSBsZXR0ZXJcbiAgICAgICAgXG4gICAgICAgIGVsc2UgaWYgKGxldHRlciA9PSBsZXR0ZXIudG9VcHBlckNhc2UoKSkgTmV3V29yZCArPSBhbHBoYVtOZXdpbmRleF0udG9VcHBlckNhc2UoKVxuICAgICAgICBcbiAgICAgICAgZWxzZSBOZXdXb3JkICs9IGFscGhhW05ld2luZGV4XVxuICAgIH1cblxuICAgIHJldHVybiBOZXdXb3JkXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBBbmFseXplQXJyYXkoYXJyYXkpIHsgXG4gICAgbGV0IHN1bSA9IDBcbiAgICBsZXQgbWlubnVtID0gbnVsbFxuICAgIGxldCBtYXhudW0gPSBudWxsXG5cbiAgICBmb3IgKGxldCBpdGVtIG9mIGFycmF5KSB7XG4gICAgICAgIHN1bSArPSBpdGVtIFxuXG4gICAgICAgIGlmIChtaW5udW0gPT09IG51bGwpIG1pbm51bSA9IGl0ZW1cbiAgICAgICAgZWxzZSBpZiAobWlubnVtID4gaXRlbSkgbWlubnVtID0gaXRlbVxuXG4gICAgICAgIGlmIChtYXhudW0gPT09IG51bGwpIG1heG51bSA9IGl0ZW1cbiAgICAgICAgZWxzZSBpZiAobWF4bnVtIDwgaXRlbSkgbWF4bnVtID0gaXRlbVxuICAgIH1cblxuICAgIGxldCBvYmplY3QgPSB7XG4gICAgICAgIGF2ZXJhZ2U6IHN1bSAvIGFycmF5Lmxlbmd0aCxcbiAgICAgICAgbWluOiBtaW5udW0sXG4gICAgICAgIG1heDogbWF4bnVtLFxuICAgICAgICBsZW5ndGg6IGFycmF5Lmxlbmd0aFxuICAgIH1cbiAgICBcbiAgICByZXR1cm4gb2JqZWN0XG59ICJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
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
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/index.js"](0,__webpack_exports__,__webpack_require__);
/******/ 	
/******/ })()
;