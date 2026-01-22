/**
 * Module: DeleteTGWallsRequest
 * Original ID: 885587
 * Exports: DeleteTGWallsRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteTGWallsRequest = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.DeleteTGWallsRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = h(this, t))._walls = e,
        i._layer = n,
        d.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(n),
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, o, r, l, u = this,
            g = this._layer,
            h = [],
            f = p(this._walls);
            try {

                for (f.s(); !(e = f.n()).done;) {

                    var m, v = e.value,
                    y = d.HSCore.Util.TgWall.getWallConnectedWalls(v);
                    (m = h).push.apply(m, (0, a.default)(y))
                }
        } catch (e) {

        f.e(e)
    } finally {

    f.f()
}
return h = (0, a.default)(new Set(h)).filter((function(e) {

    return !u._walls.includes(e)
})), d.HSCore.Util.Joint.getPointLinkedJoints(this._walls).forEach((function(e) {

return e.destroy()
})), this._walls.forEach((function(e) {

return e.remove()
})), h.forEach((function(e) {

d.HSCore.Util.TgWall.createWallJoints(e), d.HSCore.Util.TgWall.processWallsJoints([e])
})), d.HSCore.Util.TgWall.updateLayerByWalls(Object.values(g.walls), g), d.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (n = t, i = "onCommit", o = this, r = 3, l = (0, c.default)((0, s.default)(1 & r ? n.prototype : n), i, o), 2 & r  &&  "function"  ==  typeof l ? function(e) {

return l.apply(o, e)
} : l)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "删除墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
