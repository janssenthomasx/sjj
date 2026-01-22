/**
 * Module: CmdMoveFaces
 * Original ID: 961160
 * Exports: CmdMoveFaces
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveFaces = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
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
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.CmdMoveFaces = function(e) {

    function t() {

        return (0, o.default)(this, t),
        g(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_canPolygonBeMoved",
        value: function(e) {

            var t, n = [e.outerLoop].concat((0, r.default)(e.innerLoops)).flatMap((function(e) {

                return e.coedges.map((function(e) {

                    return e.edge
                }))
        })),
    a = d.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromFaces([e]),
    o = this._builder.getSketch(),
    i = p(a);
    try {

        for (i.s(); !(t = i.n()).done;) {

            var s = t.value;
            if (d.HSCore.Util.ExtraordinarySketch2d.getAllEdgesByPoints(o, [s]).some((function(e) {

                return !n.includes(e)
            }))) return !1
    }
} catch (e) {

i.e(e)
} finally {

i.f()
}
return !0
}
}, {

key: "onExecute",
value: function(e) {

    var n, a, r, o, i;
    (n = t, a = "onExecute", r = this, o = 3, i = (0, u.default)((0, l.default)(1 & o ? n.prototype : n), a, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(r, e)
    } : i)([e]), this.canMove  ||  LiveHint.show(this._getToposInvalidTip(), 2e3, void 0)
}
}, {

key: "_getToposInvalidTip",
value: function() {

    return ResourceManager.getString("plugin_outdoor_drawing_moveFace_invalid")
}
}])
}(HSApp.ExtraordinarySketch2d.Cmd.CmdMoveFaces)
}
