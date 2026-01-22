/**
 * Module: module_549629
 * Original ID: 549629
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.unsafeStringify = u;
var r,
i = (r = n(203912))  &&  r.__esModule ? r : {

    default: r
};
for (var o = [], a = 0; a < 256; ++a) o.push((a + 256).toString(16).slice(1));

function u(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0;
    return (o[e[t + 0]] + o[e[t + 1]] + o[e[t + 2]] + o[e[t + 3]] + "-" + o[e[t + 4]] + o[e[t + 5]] + "-" + o[e[t + 6]] + o[e[t + 7]] + "-" + o[e[t + 8]] + o[e[t + 9]] + "-" + o[e[t + 10]] + o[e[t + 11]] + o[e[t + 12]] + o[e[t + 13]] + o[e[t + 14]] + o[e[t + 15]]).toLowerCase()
}
t.default = function(e) {

    var t = u(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0);
    if (!(0, i.default)(t)) throw TypeError("Stringified UUID is invalid");
    return t
}
}
