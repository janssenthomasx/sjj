/**
 * Module: module_498687
 * Original ID: 498687
 */

(e, t, n) => {

    "use strict";
    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = r(n(988397));
t.default = function(e) {

    if (!(0, i.default)(e)) throw TypeError("Invalid UUID");
    return parseInt(e.substr(14, 1), 16)
}
}
