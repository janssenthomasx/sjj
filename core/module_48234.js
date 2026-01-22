/**
 * Module: module_48234
 * Original ID: 48234
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.appendArray = t.isSameArray = t.resizeArray = void 0,
t.resizeArray = function (e, t, o) {

    const i = e.length;
    if (e.length = t, o)
    for (let n = i; n < t; n++) e[n] = o(n);
    return e
},
t.isSameArray = function (e, t, o = !0, i = ((e, t) => e   == =  t)) {

    if (e.length  ! ==   t.length) return !1;
    if (!o) {

        const o = t.slice();
        for (const t of e) {

            const e = o.findIndex((e => i(t, e)));
            if (e < 0) return !1;
            o.splice(e, 1)
        }
    return 0   == =  o.length
}
for (let o = 0; o < e.length; o++)
if (!i(e[o], t[o])) return !1;
return !0
},
t.appendArray = function (e, t) {

    const o = e.length,
    i = t.length;
    e.length = o + i;
    for (let n = 0; n < i; n++) e[n + o] = t[n];
    return e
}
}
