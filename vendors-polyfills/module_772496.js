/**
 * Module: module_772496
 * Original ID: 772496
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = l;
var a = r(t(967297)),
o = 0,
i = {
};

function l(e) {

    var n = o++,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1;
    return i[n] = (0, a.default)((function r() {

        (t  -=  1)  <=  0 ? (e(), delete i[n]) : i[n] = (0, a.default)(r)
    })),
n
}
l.cancel = function(e) {

    void 0  ! ==   e  &&  (a.default.cancel(i[e]), delete i[e])
},
l.ids = i
}
