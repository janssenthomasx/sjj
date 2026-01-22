/**
 * Module: module_536185
 * Original ID: 536185
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.formatJson = u;
var r = n(a(420799)),
o = n(a(194243));

function i(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return l(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? l(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
c = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    c = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (c) throw o
}
}
}
}

function l(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function c(e) {

    return Array.isArray(e)
}

function s(e) {

    return e  &&  "object"  ==  (0, o.default)(e)  &&  "[object object]"  ==  Object.prototype.toString.call(e).toLowerCase()
}

function u(e) {

    var t = d(e);
    return JSON.stringify(t, null, " ")
}

function d(e) {

    if (function(e) {

        return !(c(e)  ||  s(e))
    }(e)) return e;
if (c(e)) {

    var t = e.map((function(e) {

        return d(e)
    }));
return ! function(e) {

    return !!c(e)  &&  e.every((function(e) {

        return s(e)  &&  e.instance  &&  e.instance.id
    }))
}(e) ? function(e) {

return !!c(e)  &&  e.every((function(e) {

    return s(e)  &&  e.seekId
}))
}(e)  &&  t.sort((function(e, t) {

return Number(e.seekId > t.seekId)
})) : t.sort((function(e, t) {

return Number(e.instance.id > t.instance.id)
})),
t
}
var a,
n = {
},
o = i((0, r.default)(Object.keys(e)).sort());
try {

    for (o.s(); !(a = o.n()).done;) {

        var l = a.value;
        n[l] = d(e[l])
    }
} catch (e) {

o.e(e)
} finally {

o.f()
}
return n
}
window.__DEBUG__FUN__  ||  (window.__DEBUG__FUN__ = {

    cloneObject: d,
    formatJson: u
})
}
