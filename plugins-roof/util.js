/**
 * Module: Util
 * Original ID: 526695
 * Exports: Util
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.outdoorTolerance = t.Util = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(815362),
s = n(635589);

function l(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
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

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var c = t.outdoorTolerance = 1e-4;
t.Util = function() {

    function e() {

        (0, r.default)(this, e)
    }
return (0, o.default)(e, null, [{

        key: "getOutdoorPaths",
        value: function() {

            return e.getOutdoorFloors().map((function(e) {

                return e.worldRawPath2d
            }))
    }
}, {

key: "getOutdoorFloors",
value: function() {

    var e = s.HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    t = [];
    return e.forEachFloor((function(e) {

        t.push(e)
    })), t
}
}, {

key: "isPointInSideRootSlab",
value: function(e) {

    var t, n = s.HSCore.Doc.getDocManager().activeDocument.scene.rootLayer.slabBuilder.getRoomPaths(),
    a = new i.Vector2(e),
    r = l(n);
    try {

        for (r.s(); !(t = r.n()).done;) {

            var o = t.value,
            u = new i.Loop(o.outer);
            if (i.MathAlg.PositionJudge.ptToLoop(a, u, c).type   == =  i.MathAlg.PtLoopPositonType.IN) return !0
        }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return !1
}
}, {

key: "isPointOnRootSlab",
value: function(e) {

    var t = s.HSCore.Doc.getDocManager().activeDocument.scene.rootLayer.slabBuilder.getGlobalPaths(),
    n = new i.Vector2(e);
    return t.some((function(e) {

        var t = new i.Loop(e.outer);
        return i.MathAlg.PositionJudge.ptToLoop(n, t, c).type  ! ==   i.MathAlg.PtLoopPositonType.OUT
    }))
}
}, {

key: "isPointIntersectWithOuterLayerSlab",
value: function(t) {

    var n = e.getOutdoorPaths(),
    a = new i.Vector2(t);
    return n.some((function(e) {

        return i.MathAlg.PositionJudge.ptToLoop(a, new i.Loop(e.outer)).type  ! ==   i.MathAlg.PtLoopPositonType.OUT
    }))
}
}, {

key: "isClosedRegionsWithSlab",
value: function(e) {

    var t, n = s.HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
    a = s.HSCore.Util.Slab.getOutdoorRegionUnionsDiffSlabsOuter([e]),
    r = [],
    o = l(Object.values(n.faces).filter((function(e) {

        return e instanceof s.HSCore.Model.Floor
    })));
try {

    var u = function() {

        var e = t.value,
        n = e.wirePath.outer[0].getStartPt().z,
        a = i.Plane.XOY(n),
        o = new i.Loop(e.wirePath.outer.map((function(e) {

            return a.getCurve2d(e)
        })));
    r.push({

        outer: o,
        area: o.calcArea()
    })
};
for (o.s(); !(t = o.n()).done;) u()
} catch (e) {

o.e(e)
} finally {

o.f()
}
return a.filter((function(e) {

    var t = new i.Loop(e.outer),
    n = t.calcArea();
    if (n < c) return !1;
    var a = r.filter((function(e) {

        return i.MathUtil.isNearlyEqual(e.area, n)
    })).map((function(e) {

    return e.outer
}));
return 0   == =  a.length  ||  i.MathAlg.BoolOperate2d.polygonExDifference([t], a, c).length > 0
}))
}
}, {

key: "clipWithRootSlab",
value: function(e) {

    e.isAnticlockwise()  ||  e.reverse();
    var t = s.HSCore.Doc.getDocManager().activeDocument.scene.rootLayer.slabBuilder.getGlobalPaths().map((function(e) {

        return new i.Loop(e.outer)
    })),
n = i.MathAlg.BoolOperate2d.polygonExDifference([e], t, c);
return (n = n.filter((function(e) {

    return e.calcArea() > c
}))).map((function(e) {

var t = e.getLoops();
return {

    outer: t[0].getAllCurves(),
    holes: t.slice(1).map((function(e) {

        return e.getAllCurves()
    }))
}
}))
}
}, {

key: "getRootSlabReferencePoints",
value: function() {

    var e = [];
    return s.HSCore.Doc.getDocManager().activeDocument.scene.rootLayer.slabBuilder.getGlobalPaths().forEach((function(t) {

        t.outer.forEach((function(t) {

            var n = t.getStartPt(),
            a = t.getMidPt();
            e.push({

                x: n.x,
                y: n.y,
                type: s.HSCore.Util.Sketch2d.pointTypes.endPoint
            }), e.push({

            x: a.x,
            y: a.y,
            type: s.HSCore.Util.Sketch2d.pointTypes.lineMidPoint
        })
}))
})), e
}
}])
}()
}
