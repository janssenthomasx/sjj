/**
 * Module: MergeWall
 * Original ID: 237205
 * Exports: MergeWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MergeWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(518193),
p = n(815362),
g = n(800128),
h = n(756288);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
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

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.MergeWall = function(e) {

    function t(e, n, i, o) {

        var r;
        return (0, a.default)(this, t),
        (r = v(this, t, [e, n, i, !1]))._wall = void 0,
        r._destWall = void 0,
        r._layer = void 0,
        r._destWallItem = void 0,
        r._app = void 0,
        r._wall = o,
        r._layer = o.getUniqueParent(),
        r._destWallItem = new g.PathItem(e).attr(h.FitWallAttr),
        r._app = d.HSApp.App.getApp(),
        r
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_getDestWall",
        value: function(e, t) {

            var n = this,
            i = d.HSApp.View.SVG.Util.ScreenPointToModel([e, t], this.context),
            a = new p.Vector2(i[0], i[1]),
            o = Object.values(this._layer.walls);
            o = o.filter((function(e) {

                return e  ! ==   n._wall
            }));
        var r, l = f(o);
        try {

            for (l.s(); !(r = l.n()).done;) {

                var s = r.value,
                c = s.path.map((function(e) {

                    var t = e.getStartPt();
                    return {

                        X: t.x,
                        Y: t.y
                    }
            }));
        if (p.ClipperLib.Clipper.PointInPolygon({

            X: a.x,
            Y: a.y
        }, c)  &&  this._wall.curve.isLine2d()  &&  s.curve.isLine2d()  &&  this._wall.curve.isColinearWith(s.curve)  &&  u.HSCore.Util.TgWall.isLoopOverlapped(this._wall.crossPath, s.crossPath)  &&  u.HSCore.Util.Math.nearlyEquals(this._wall.width, s.width)) return s
}
} catch (e) {

l.e(e)
} finally {

l.f()
}
}
}, {

key: "_reset",
value: function() {

    this._destWall = void 0, this._destWallItem.hide()
}
}, {

key: "_updateTips",
value: function(e) {

    var t = ResourceManager.getString("wall_contextmenu_merge");
    updateMouseTips(t, {

        x: e.clientX,
        y: e.clientY + 25
    }, {

    background: "rgba(60, 60, 60, 0.85)",
    txtColor: "rgba(255, 255, 255, 1)"
})
}
}, {

key: "_deleteTips",
value: function() {

    updateMouseTips()
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = this._getDestWall(t, n);
    i ? (this._destWall = i, this._destWallItem.path = i.path, this._destWallItem.show()) : this._reset(), this._updateTips(e)
}
}, {

key: "onMouseDown",
value: function(e) {

    if (e  &&  3   == =  e.which  &&  this.cmd.onESC(), this._destWall) {

        var t = this._app.cmdManager,
        n = {

            wall: this._destWall
        };
    t.receive("gizmo.mergewall", n), this._reset()
}
}
}, {

key: "onDraw",
value: function() {
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, o;
    this._reset(), this._deleteTips(), (e = t, n = "onCleanup", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(i, e)
    } : o)([])
}
}])
}(d.HSApp.View.SVG.Temp)
}
