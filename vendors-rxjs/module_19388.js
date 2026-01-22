/**
 * Module: module_19388
 * Original ID: 19388
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r,
i = (r = n(203912))  &&  r.__esModule ? r : {

    default: r
};
t.default = function(e) {

    if (!(0, i.default)(e)) throw TypeError("Invalid UUID");
    return parseInt(e.slice(14, 15), 16)
}
}
