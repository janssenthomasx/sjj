/**
 * Module: module_949636
 * Original ID: 949636
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.fixForWall = void 0;
var a = i(n(420799));

function o(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return r(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? r(e, t) : void 0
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
l = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return l = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        l  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function r(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function l(e) {

    return !e.getUniqueParent().layerInfo.slabInfos.some((function(t) {

        return t.structures.filter((function(e) {

            return e instanceof HSCore.Model.Wall
        })).some((function(t) {

        return t   == =  e
    }))
}))
}
t.fixForWall = function() {

    var e = [];
    HSApp.App.getApp().floorplan.forEachWall((function(t) {

        return e.push(t)
    }));
var t = e.filter((function(e) {

    return l(e)
})),
n = e.filter((function(e) {

    return !l(e)
})),
i = 1e-4,
r = [],
s = function(e, t) {

    return Math.abs(e.x - t.x) < i  &&  Math.abs(e.y - t.y) < i
};
t.forEach((function(e) {

    var a = Math.abs(e.fromPoint.y - e.toPoint.y) < i,
    o = Math.abs(e.fromPoint.x - e.toPoint.x) < i;
    (a  ||  o)  &&  (r.find((function(t) {

        return t.wall   == =  e
    }))  ||  n.find((function(l) {

    var c = Math.abs(l.fromPoint.y - l.toPoint.y) < i,
    u = Math.abs(l.fromPoint.x - l.toPoint.x) < i;
    if ((c  ||  u)  &&  a   == =  c  &&  o   == =  u) {

        var d = null,
        p = null;
        if (s(e.fromPoint, l.fromPoint)  ||  s(e.fromPoint, l.toPoint) ? (d = e.fromPoint, p = e.toPoint) : (s(e.toPoint, l.fromPoint)  ||  s(e.toPoint, l.toPoint))  &&  (d = e.toPoint, p = e.fromPoint), d) {

            t.filter((function(t) {

                return t  ! ==   e  &&  (!(!s(p, t.fromPoint)  &&  !s(p, t.toPoint))  ||  void 0)
            }));
        var g = function(e, t, n, a, o) {

            var r = new Set;

            function l(e, a) {

                var l, c = o.find((function(o) {

                    if (o   == =  a  ||  r.has(o)) return !1;
                    var c = Math.abs(o.fromPoint.y - o.toPoint.y) < i,
                    u = Math.abs(o.fromPoint.x - o.toPoint.x) < i;
                    return (t   == =  c  ||  n   == =  u)  &&  (s(e, o.fromPoint) ? (l = o.toPoint, !0) : s(e, o.toPoint) ? (l = o.fromPoint, !0) : void 0)
                }));
            return c ? (r.add(c), {

                connectWall: c,
                nextPoint: l
            }) : null
    }
r.add(e);
for (var c = [], u = l(a, e); u;) {

    var d = u,
    p = d.connectWall,
    g = d.nextPoint;
    c.push(p), u = l(g, p)
}
return c
}(e, a, o, p, t),
h = null,
f = n.filter((function(e) {

    return e  ! ==   l  &&  (s(d, e.fromPoint) ? (h = e.toPoint, !0) : s(d, e.toPoint) ? (h = e.fromPoint, !0) : void 0)
}));
if (1   == =  f.length) {

    var m = f[0],
    v = Math.abs(m.fromPoint.y - m.toPoint.y) < i,
    y = Math.abs(m.fromPoint.x - m.toPoint.x) < i;
    if (a   == =  y  ||  o   == =  v) {

        var A = {

            x: 0,
            y: 0
        };
    a ? A.y = .06 * (h.y > d.y ? -1 : 1) : A.x = .06 * (h.x > d.x ? -1 : 1), r.push({

        wall: e,
        offset: A
    }), g.forEach((function(e) {

    r.push({

        wall: e,
        offset: A
    })
}))
}
}
}
}
})))
}));
var c = [];
return r.forEach((function(e) {

    c.find((function(t) {

        return t.wall   == =  e.wall
    }))  ||  (c.push(e), "UPDATE WALL INFO: ID ".concat(e.wall.ID, " OFFSET VALUE ").concat(JSON.stringify(e.offset)))
})),
function(e) {

    if (e.length  &&  e[0].wall) {

        var t = new Set,
        n = e[0].wall.getUniqueParent();
        if (n) {

            var i,
            r = o(e);
            try {

                var l = function() {

                    var e = i.value,
                    o = e.wall,
                    r = e.offset,
                    l = o.curve.clone();
                    o.curve.translate(r),
                    o.forEachContent((function(e) {

                        (e instanceof HSCore.Model.Opening  ||  e instanceof HSCore.Model.ParametricOpening  &&  1   == =  e.relatedWalls.length)  &&  HSCore.Util.Opening.getWallChangeUpdater(e, {

                            wallCurve: l,
                            openingPos: new HSMath.Vector2(e)
                        }, o).update()
                })),
            o.forEachContent((function(e) {

                e instanceof HSCore.Model.ParametricOpening  &&  t.add(e)
            }));
        var s = HSCore.Util.TgWall.getJointLinkWalls(o),
        c = HSCore.Util.TgWall.unlinkWallJoints(s);
        HSCore.Util.TgWall.createWallJoints(o, Object.values(n.walls)),
        HSCore.Util.TgWall.processWallsJoints((0, a.default)(new Set([].concat((0, a.default)(c), [o]))))
    };
for (r.s(); !(i = r.n()).done;) l()
} catch (e) {

r.e(e)
} finally {

r.f()
}
HSCore.Util.TgWall.updateLayerByWalls(Object.values(n.walls), n, {

    preHoleBuild: function() {

        t.forEach((function(e) {

            return e.updateOpeningPos()
        }))
}
}),
HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit()
}
}
}(c),
r
}
}
