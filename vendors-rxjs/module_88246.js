/**
 * Module: module_88246
 * Original ID: 88246
 */

(e, t, n) => {

    "use strict";
    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
for (var i = r(n(988397)), o = [], a = 0; a < 256; ++a) o.push((a + 256).toString(16).substr(1));
t.default = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    n = (o[e[t + 0]] + o[e[t + 1]] + o[e[t + 2]] + o[e[t + 3]] + "-" + o[e[t + 4]] + o[e[t + 5]] + "-" + o[e[t + 6]] + o[e[t + 7]] + "-" + o[e[t + 8]] + o[e[t + 9]] + "-" + o[e[t + 10]] + o[e[t + 11]] + o[e[t + 12]] + o[e[t + 13]] + o[e[t + 14]] + o[e[t + 15]]).toLowerCase();
    if (!(0, i.default)(n)) throw TypeError("Stringified UUID is invalid");
    return n
}
}
