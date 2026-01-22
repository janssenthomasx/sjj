/**
 * Module: module_1540
 * Original ID: 1540
 */

(e, t, o) => {

    var i = o(79227),
    n = o(61259),
    r = o(92826),
    a = o(17029),
    s = o(98324),
    l = o(66484).f,
    c = o(66547),
    d = o(53159),
    h = o(45573),
    u = o(38251),
    g = o(51545),
    p = !1,
    f = u("meta"),
    m = 0,
    y = function (e) {

        l(e, f, {

            value: {

                objectID: "O" + m++,
                weakData: {
                }
        }
})
},
_ = e.exports = {

    enable: function () {

        _.enable = function () {

        },
    p = !0;
    var e = c.f,
    t = n([].splice),
    o = {
    };
o[f] = 1,
e(o).length  &&  (c.f = function (o) {

    for (var i = e(o), n = 0, r = i.length; n < r; n++)
    if (i[n]   == =  f) {

        t(i, n, 1);
        break
    }
return i
}, i({

target: "Object",
stat: !0,
forced: !0
}, {

getOwnPropertyNames: d.f
}))
},
fastKey: function (e, t) {

    if (!a(e)) return "symbol"  ==  typeof e ? e : ("string"  ==  typeof e ? "S" : "P") + e;
    if (!s(e, f)) {

        if (!h(e)) return "F";
        if (!t) return "E";
        y(e)
    }
return e[f].objectID
},
getWeakData: function (e, t) {

    if (!s(e, f)) {

        if (!h(e)) return !0;
        if (!t) return !1;
        y(e)
    }
return e[f].weakData
},
onFreeze: function (e) {

    return g  &&  p  &&  h(e)  &&  !s(e, f)  &&  y(e),
    e
}
};
r[f] = !0
}
