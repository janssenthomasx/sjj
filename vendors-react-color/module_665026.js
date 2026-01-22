/**
 * Module: module_665026
 * Original ID: 665026
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.filterOption = function(e, t) {

    var n = t.value,
    r = void 0   == =  n ? "" : n,
    a = e.toLowerCase();
    return -1  ! ==   r.toLowerCase().indexOf(a)
},
t.getBeforeSelectionText = function(e) {

    var t = e.selectionStart;
    return e.value.slice(0, t)
},
t.getLastMeasureIndex = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "";
    return (Array.isArray(t) ? t : [t]).reduce((function(t, n) {

        var r = e.lastIndexOf(n);
        return r > t.location ? {

            location: r,
            prefix: n
        } : t
}), {

location: -1,
prefix: ""
})
},
t.omit = void 0,
t.replaceWithMeasure = function(e, t) {

    var n = t.measureLocation,
    r = t.prefix,
    a = t.targetText,
    i = t.selectionStart,
    l = t.split,
    u = e.slice(0, n);
    u[u.length - l.length]   == =  l  &&  (u = u.slice(0, u.length - l.length));
    u  &&  (u = "".concat(u).concat(l));
    var c = function(e, t, n) {

        var r = e[0];
        if (!r  ||  r   == =  n) return e;
        for (var a = e, i = t.length, l = 0; l < i; l  +=  1) {

            if (o(a[l])  ! ==   o(t[l])) {

                a = a.slice(l);
                break
            }
        l   == =  i - 1  &&  (a = a.slice(i))
    }
return a
}(e.slice(i), a.slice(i - n - r.length), l);
c.slice(0, l.length)   == =  l  &&  (c = c.slice(l.length));
var s = "".concat(u).concat(r).concat(a).concat(l);
return {

    text: "".concat(s).concat(c),
    selectionLocation: s.length
}
},
t.setInputSelection = function(e, t) {

    e.setSelectionRange(t, t),
    e.blur(),
    e.focus()
},
t.validateSearch = function(e, t) {

    var n = t.split;
    return !n  ||  -1   == =  e.indexOf(n)
};
var a = r(n(1244));
t.omit = function(e) {

    for (var t = (0, a.default)({
    }, e), n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
return r.forEach((function(e) {

    delete t[e]
})),
t
};

function o(e) {

    return (e  ||  "").toLowerCase()
}
}
