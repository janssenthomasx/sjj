/**
 * Module: module_439679
 * Original ID: 439679
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getModalClass = function(e, t) {

    t.isBlack  &&  (e  +=  " feedback-modal-black");
    "small"   == =  t.type  &&  (e  +=  " feedback-modal-small");
    return e
},
t.getTime = function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    n = function(e) {

        return e < 10 ? "0".concat(e) : "".concat(e)
    },
i = new Date(e),
o = i.getFullYear(),
a = n(i.getMonth() + 1),
r = n(i.getDate()),
s = n(i.getHours()),
l = n(i.getMinutes());
if (!t) return "".concat(o, "-").concat(a, "-").concat(r);
return "".concat(o, "-").concat(a, "-").concat(r, " ").concat(s, ":").concat(l)
},
t.insertSort = function(e) {

    for (var t, n = 1; n < e.length; n++)
    if (e[n].order < e[n - 1].order) {

        t = e[n];
        var i = 0;
        for (i = n - 1; e[i]  &&  e[i].order > t.order; i--) e[i + 1] = e[i];
        e[i + 1] = t
    }
return e
}
}
