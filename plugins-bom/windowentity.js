/**
 * Module: WindowEntity
 * Original ID: 294247
 * Exports: WindowEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WindowEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(87301),
d = a(65040);

function p(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? f(e, t) : void 0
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
l = !1;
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

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function m(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.WindowEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var a, n, r, o, i;
            (a = t, n = "buildChildren", r = this, o = 3, i = (0, c.default)((0, l.default)(1 & o ? a.prototype : a), n, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(r, e)
            } : i)([e]);
        var s, u = p(e.getWindowSills());
        try {

            for (u.s(); !(s = u.n()).done;) {

                var f = s.value;
                this.addChild((new d.SillStoneEntity).accept(f))
            }
    } catch (e) {

    u.e(e)
} finally {

u.f()
}
}
}])
}(u.OpeningEntity)
}
