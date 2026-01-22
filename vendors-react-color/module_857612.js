/**
 * Module: module_857612
 * Original ID: 857612
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getUUID = function() {

    var e;
    i ? (e = l, l  +=  1) : e = "TEST_OR_SSR";
    return e
},
t.isClient = t.isBrowserClient = void 0,
t.removeLastEnabledValue = function(e, t) {

    var n,
    r = (0, a.default)(t);
    for (n = e.length - 1; n  >=  0  &&  e[n].disabled; n  -=  1);
    var o = null;
    - 1  ! ==   n  &&  (o = r[n], r.splice(n, 1));
    return {

        values: r,
        removedValue: o
    }
},
t.toArray = function(e) {

    if (Array.isArray(e)) return e;
    return void 0  ! ==   e ? [e] : []
},
t.toInnerValue = function(e, t) {

    var n = t.labelInValue,
    r = t.combobox,
    a = new Map;
    if (void 0   == =  e  ||  ""   == =  e  &&  r) return [
        [],
        a
    ];
var o = Array.isArray(e) ? e : [e],
i = o;
n  &&  (i = o.filter((function(e) {

    return null  ! ==   e
})).map((function(e) {

var t = e.key,
n = e.value,
r = void 0  ! ==   n ? n : t;
return a.set(r, e), r
})));
return [i,
    a]
},
t.toOuterValues = function(e, t) {

    var n = t.optionLabelProp,
    r = t.labelInValue,
    a = t.prevValueMap,
    o = t.options,
    i = t.getLabeledValue,
    l = e;
    r  &&  (l = l.map((function(e) {

        return i(e, {

            options: o,
            prevValueMap: a,
            labelInValue: r,
            optionLabelProp: n
        })
})));
return l
};
var a = r(n(34197));
var o = t.isClient = "undefined"  !=  typeof window  &&  window.document  &&  window.document.documentElement,
i = t.isBrowserClient = o,
l = 0
}
