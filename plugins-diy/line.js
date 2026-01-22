/**
 * Module: Line
 * Original ID: 157475
 * Exports: Util, Line
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = t.Line = void 0;
var i = a(n(420799)),
r = a(n(684190)),
l = a(n(999944)),
s = n(635589),
c = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362));
var d = function() {

    function e(t) {

        (0, r.default)(this, e),
        this._src = void 0,
        this._leftCount = void 0,
        this._rightCount = void 0,
        this.v0 = void 0,
        this.v1 = void 0,
        this._src = t,
        Array.isArray(t) ? (this.v0 = t[0], this.v1 = t[1]) : (this.v0 = t.from  ||  t.v0, this.v1 = t.to  ||  t.v1),
        this._leftCount = 0,
        this._rightCount = 0
    }
return (0, l.default)(e, [{

        key: "src",
        get: function() {

            return this._src
        }
}, {

key: "leftCount",
get: function() {

    return this._leftCount
},
set: function(e) {

    this._leftCount = e
}
}, {

key: "rightCount",
get: function() {

    return this._rightCount
},
set: function(e) {

    this._rightCount = e
}
}, {

key: "whichSide",
value: function(e) {

    var t = function(e, t) {

        return new THREE.Vector3(e.x - t.x, e.y - t.y, 0)
    },
n = function(e, t) {

    var n = new THREE.Vector3;
    return n.crossVectors(e, t), n
},
a = function(e, t) {

    return e.dot(t)
},
o = new THREE.Vector3(0, 0, 1),
i = t(e.v1, e.v0),
r = t(this.v0, e.v0),
l = t(this.v1, e.v0),
s = n(r, i);
return a(s, n(l, i)) < 0 ? 0 : a(s, o) > 0 ? 1 : -1
}
}, {

key: "projectTo",
value: function(t) {

    var n = new s.HSCore.Util.Math.Line(t.v0.x, t.v0.y, t.v1.x, t.v1.y);
    return new e([n.getClosestPoint(this.v0.x, this.v0.y), n.getClosestPoint(this.v1.x, this.v1.y)])
}
}])
}(),
u = (t.Line = function() {

    function e(t, n) {

        (0, r.default)(this, e), this.v0 = void 0, this.v1 = void 0, this.v0 = t, this.v1 = n
    }
return (0, l.default)(e, [{

        key: "direction",
        value: function() {

            return s.HSCore.Util.Math.Vec2.difference(this.v1, this.v0)
        }
}, {

key: "invert",
value: function() {

    var e = this.v0;
    return this.v0 = this.v1, this.v1 = e, this
}
}, {

key: "segmentLength",
value: function() {

    return new s.HSCore.Util.Math.Line(this.v0.x, this.v0.y, this.v1.x, this.v1.y).getSegmentLength()
}
}, {

key: "projectToSegment",
value: function(t) {

    var n = new s.HSCore.Util.Math.Line(t.v0.x, t.v0.y, t.v1.x, t.v1.y),
    a = n.getClosestSegmentPoint(this.v0.x, this.v0.y),
    o = n.getClosestSegmentPoint(this.v1.x, this.v1.y);
    return a  &&  o  &&  !s.HSCore.Util.Math.Vec2.equals(a, o) ? new e(a, o) : null
}
}, {

key: "projectTo",
value: function(t) {

    var n = new s.HSCore.Util.Math.Line(t.v0.x, t.v0.y, t.v1.x, t.v1.y);
    return new e(n.getClosestPoint(this.v0.x, this.v0.y), n.getClosestPoint(this.v1.x, this.v1.y))
}
}, {

key: "getClosestLinearInterpolation",
value: function(e) {

    return new s.HSCore.Util.Math.Line(this.v0.x, this.v0.y, this.v1.x, this.v1.y).getClosestLinearInterpolation_(e.x, e.y)
}
}, {

key: "translate",
value: function(e) {

    return this.v0.x = this.v0.x + e.x, this.v0.y = this.v0.y + e.y, this.v1.x = this.v1.x + e.x, this.v1.y = this.v1.y + e.y, this
}
}])
}(), t.Util = {

get logger() {

    return log.logger("hsw.plugin.exportsvg")
},
get Constants() {

    return {

        NUM_OF_DIGITS: 6,
        TOLERANCE: .001,
        TagNamespace: "hsw.plugin.contenttag"
    }
},
sortColinearPoints: function(e, t) {

    if (!t) {

        var n = {
        };
    e.forEach((function(e) {

        var t = function(e) {

            var t = 1e6;
            return "".concat(Math.floor(e.x * t + .5), "#").concat(Math.floor(e.y * t + .5))
        }(e);
    n[t] = e
}));
var a = [];
for (var o in n)
if (n.hasOwnProperty(o)) {

    var i = n[o];
    a.push(i)
}
e = a
}
return ! function() {

    for (var t, n = e[0], a = 1; a < e.length  &&  (t = e[a], s.HSCore.Util.Math.isSamePoint(n, t)); a++);
    if (!t) return !1;
    var o = n.x - t.x;
    return Math.abs(o)  <=  .01
}() ? e.sort((function(e, t) {

return e.x - t.x
})) : e.sort((function(e, t) {

return e.y - t.y
})), e
},
DWGLengthToModelLength: function(e) {

    return e * s.HSCore.Util.Unit.ConvertToMeter(s.HSCore.Util.Unit.LengthUnitTypeEnum.millimeter, 1)
},
computeWallStructureBorderLines: function(e) {

    var t = e  ||  s.HSCore.Doc.getDocManager().activeDocument,
    n = t.scene.activeLayer.slabBuilder.getGlobalPaths(),
    a = t.scene.activeLayer.slabBuilder.getRoomPaths(),
    o = [];
    return n.forEach((function(e) {

        if (e) {

            var t = new HSMath.Loop(e.outer).toPath(),
            n = e.holes.map((function(e) {

                return new HSMath.Loop(e).toPath()
            }));
        o.push(t), o = o.concat(n)
    }
})), a.forEach((function(e) {

if (e) {

    var t = new HSMath.Loop(e.outer).toPath(),
    n = e.holes.map((function(e) {

        return new HSMath.Loop(e).toPath()
    }));
o.push(t), o = o.concat(n)
}
})), o
},
computeWallBorderLines: function(e, t, n) {

    var a = {

        discretized: !0,
        segments: 2
    };
n  &&  Object.assign(a, n);
var o = HSApp.Util.Geometry.wallBorderLines(a, e);
return u.computeWallByPaths(o, e, t)
},
computeWallByPaths: function(e, t, n) {

    if (!e) return [];
    var a = .001,
    o = [];
    !0   == =  (!(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3])  &&  (o = e.reduce((function(e, t) {

        var n, a = [];
        return t.forEach((function(t) {

            if (t.arc)
            if (n)
            if (t.arc   == =  n) {

                a.find((function(e) {

                    return s.HSCore.Util.Math.isSamePoint(e, t, l)
                }))  ||  a.push(t)
        } else e.push(a.slice()), a = [], n = t.arc, a.push(t);
    else n = t.arc, a.push(t);
    else n = null, 0  ! ==   a.length  &&  e.push(a.slice()), a = []
})), 0  ! ==   a.length  &&  e.push(a), e
}), []));
var i = function(e, t, n) {

    if (0   == =  t.length) return e;
    var a = [];
    return e.forEach((function(e) {

        var o = [],
        i = [];
        t.forEach((function(t) {

            for (var a, r, l = function(i) {

                var l = t.findIndex((function(t) {

                    return s.HSCore.Util.Math.isSamePoint(t, e[i], n)
                }));
            0   == =  l ? a = i : l   == =  t.length - 1 ? r = i : -1  ! ==   l  &&  o.push(i)
        }, c = 0; c < e.length; c++) l(c);
    void 0  ! ==   a  &&  void 0  ! ==   r  &&  i.push({

        attachedInfo: t,
        points: [a, r]
    })
}));
var r = e.filter((function(e, t) {

    if (-1  ! ==   o.indexOf(t)) return !1;
    var n = i.find((function(e) {

        return -1  ! ==   e.points.indexOf(t)
    }));
return n  &&  (e.arc = n.attachedInfo[0].arc, e.arcInfo = n.attachedInfo[0].arcInfo), !0
}));
a.push(r)
})), a
};
if (e = u.cleanPolygons(e, a), !n) return i(e, o, a);
var r = function(e) {

    return !e.isFlagOn(s.HSCore.Model.EntityFlagEnum.hidden | s.HSCore.Model.EntityFlagEnum.removed)  &&  (e instanceof s.HSCore.Model.Window ? n.window : e instanceof s.HSCore.Model.Door ? n.door : e instanceof s.HSCore.Model.Hole ? n.hole : e instanceof s.HSCore.Model.Opening  &&  n.opening)
},
l = .1 * t.globalWallWidth,
c = {

    width: l
},
d = [];
if (t.forEachWall((function(e) {

    if (e.isValid()  &&  !s.HSCore.Util.Wall.isArcWall(e))
    for (var t in e.openings)
    if (e.openings.hasOwnProperty(t)) {

        var n = e.openings[t];
        if (r(n)) {

            var a = u.computeOpeningGeometry(n, c);
            d.push(a)
        }
}
})), 0   == =  d.length) return i(e, o, a);
var p = e,
g = d,
f = {

    operation: s.HSCore.Util.Collision.ClipType.diff
};
return i(e = s.HSCore.Util.Collision.ClipPolygon(p, g, f), o, a)
},
isRoomNormalRoom: function(e) {

    var t = [];
    if (e instanceof s.HSCore.Model.Floor) {

        var n = s.HSCore.Util.Face.findWallsLoopWithFloor(e);
        n  &&  n.walls  &&  (t = n.walls)
    } else t = Object.keys(e.children).map((function(t) {

    return e.children[t]
}));
var a = 0;
return t.forEach((function(e) {

    e.openings  &&  (a  +=  Object.keys(e.openings).length)
})), a > 0
},
getFloorMaterialTextureUrls: function(e) {

    var t = [],
    n = [];
    return e.scene.activeLayer.forEachRoom((function(e) {

        var a = s.HSCore.Material.Util.getEntityMaterial(e, s.HSCore.Model.RoomSurfaceTypeEnum.floor);
        if (a) {

            var o = new s.HSCore.Material.MaterialDecorator(a).getMaterials(),
            r = o.materials,
            l = o.seams;
            t.push.apply(t, (0, i.default)(r)), l  &&  n.push.apply(n, (0, i.default)(l))
        }
})), e.scene.activeLayer.forEachOpening((function(e) {

if (e instanceof s.HSCore.Model.Door) {

    var a = e.getDoorStoneFace();
    if (a) {

        var o = s.HSCore.Material.Util.getEntityMaterial(a, void 0);
        if (o) {

            var r = new s.HSCore.Material.MaterialDecorator(o).getMaterials(),
            l = r.materials,
            c = r.seams;
            t.push.apply(t, (0, i.default)(l)), c  &&  n.push.apply(n, (0, i.default)(c))
        }
}
}
})), {

materials: t,
seams: n
}
},
cleanPolygons: function(e, t) {

    if (!ClipperLib) return assert(!1, "The collision detection expected Clipper library."), [];
    var n = e.map((function(e) {

        return e.map((function(e) {

            return {

                X: e.x,
                Y: e.y
            }
    }))
})),
a = 1e6;
ClipperLib.JS.ScaleUpPaths(n, a);
var o = t  ||  1e-5;
return ClipperLib.Clipper.CleanPolygons(n, o * a).map((function(e) {

    return e.map((function(e) {

        return {

            x: e.X / a,
            y: e.Y / a
        }
}))
}))
},
findContours: function(e) {

    if (!ClipperLib) return assert(!1, "The collision detection expected Clipper library."), [];
    var t = e.map((function(e) {

        return e.map((function(e) {

            return {

                X: e.x,
                Y: e.y
            }
    }))
})),
n = 1e6;
ClipperLib.JS.ScaleUpPaths(t, n);
var a = new ClipperLib.Clipper;
a.AddPaths(t, ClipperLib.PolyType.ptSubject, !0);
var o = ClipperLib.ClipType.ctUnion,
i = new ClipperLib.PolyTree;
a.Execute(o, i);
var r = ClipperLib.JS.PolyTreeToExPolygons(i),
l = [];
return r.forEach((function(e) {

    var t = e.outer.map((function(e) {

        return {

            x: e.X / n,
            y: e.Y / n
        }
})),
a = e.holes.map((function(e) {

    return e.map((function(e) {

        return {

            x: e.X / n,
            y: e.Y / n
        }
}))
}));
l.push({

    outer: t,
    holes: a
})
})), l
},
getContentBound: function(e, t) {

    var n;
    if (t) {

        var a = e.getHost();
        n = a  &&  a.instanceOf(HSConstants.ModelClass.NgWall) ? a.width : HSApp.App.getApp().floorplan.globalWallWidth
    }
return {

    center: {

        x: e.x,
        y: e.y
    },
width: e.XSize,
height: n  ||  e.YSize,
rotation: e.rotation
}
},
computeOutline: function(e, t, n, a) {

    var o = {

        x: 0,
        y: 0
    },
i = s.HSCore.Util.Math.rotatePointCW(o, {

    x: -t / 2,
    y: n / 2
}, a  ||  0).add(e),
r = s.HSCore.Util.Math.rotatePointCW(o, {

    x: t / 2,
    y: n / 2
}, a  ||  0).add(e),
l = [];
return l[0] = i, l[1] = r, l[2] = {

    x: 2 * e.x - i.x,
    y: 2 * e.y - i.y
}, l[3] = {

x: 2 * e.x - r.x,
y: 2 * e.y - r.y
}, l
},
findOutmostLines: function(e) {

    for (var t, n = u.Constants.TOLERANCE, a = e.map((function(e) {

        return new d(e)
    })), o = 0; o < a.length; ++o) {

    t = a[o];
    for (var i = 0; i < a.length; ++i)
    if (i  ! ==   o) {

        var r = a[i],
        l = r.projectTo(t);
        if (s.HSCore.Util.Math.isSamePoint(l.v0, l.v1, n)) continue;
        if (s.HSCore.Util.Math.isSegmentsOverlapped(t.v0, t.v1, l.v0, l.v1, n)) {

            var c = r.whichSide(t);
            c > 0 ? t.rightCount  +=  1 : c < 0  &&  (t.leftCount  +=  1)
        }
}
}
for (var p = a.length - 1; p  >=  0; --p)(t = a[p]).rightCount > 0  &&  t.leftCount > 0  &&  a.splice(p, 1);
return a.map((function(e) {

    return e.src
}))
},
getCornerWindowPaths: function(e) {

    var t = e.getTopProjection();
    if (t) {

        var n = {

            innerPath: [],
            midPath1: [],
            midPath2: [],
            outPath: [],
            wallA: [],
            wallB: []
        },
    a = t.innerPath;
    return a  &&  0  ! ==   a.length  &&  a.forEach((function(e) {

        n.innerPath.push({

            x: e.x,
            y: e.y
        })
})), (a = t.middle1Path)  &&  0  ! ==   a.length  &&  a.forEach((function(e) {

n.midPath1.push({

    x: e.x,
    y: e.y
})
})), (a = t.middle2Path)  &&  0  ! ==   a.length  &&  a.forEach((function(e) {

n.midPath2.push({

    x: e.x,
    y: e.y
})
})), (a = t.outPath)  &&  0  ! ==   a.length  &&  a.forEach((function(e) {

n.outPath.push({

    x: e.x,
    y: e.y
})
})), (a = t.wallA)  &&  0  ! ==   a.length  &&  a.forEach((function(e) {

n.wallA.push({

    x: e.x,
    y: e.y
})
})), (a = t.wallD)  &&  0  ! ==   a.length  &&  a.forEach((function(e) {

n.wallB.push({

    x: e.x,
    y: e.y
})
})), n
}
},
computeOpeningGeometry: function(e, t) {

    var n;
    if (s.HSCore.Util.Content.isWallNiche(e)) n = e.YSize;
    else {

        var a = e.getHost();
        n = a  &&  a.instanceOf(HSConstants.ModelClass.NgWall) ? a.width : HSApp.App.getApp().floorplan.globalWallWidth
    }
var o = e.XSize;
void 0  ! ==   t  &&  (t.width  &&  (n  +=  t.width), t.length  &&  (o  +=  t.length));
var i = {

    x: e.x,
    y: e.y
},
r = e.rotation;
return u.computeOutline(i, o, n, r)
},
deepAssign: function(e, t) {

    return Object.keys(t).forEach((function(n) {

        var a = t[n],
        o = e[n];
        o  &&  "[object Object]"   == =  Object.prototype.toString.call(a) ? u.deepAssign(o, a) : e[n] = a
    })), e
},
loop2SVG: function(e, t) {

    for (var n = "", a = 0; a < e.length; a++) n  +=  u.curve2SVG(e[a], 0   == =  a, t);
    return n  +=  "Z"
},
curve2SVG: function(e, t, n) {

    var a = "";
    if (t) {

        var o = e.getStartPt();
        a  +=  "M".concat(o.x.toFixed(2) * n, ", ").concat(-o.y.toFixed(2) * n)
    }
var i = e.getEndPt();
if (e instanceof c.Line2d) a  +=  " L".concat(i.x.toFixed(2) * n, ", ").concat(-i.y.toFixed(2) * n);
else if (e instanceof c.Arc2d) {

    var r = e.getRadius(),
    l = e.isCCW();
    a  +=  " A".concat(r * n, ", ").concat(r * n, ", ", 0, ", ").concat(e.getRange().getLength() > Math.PI ? 1 : 0, ", ").concat(l ? 0 : 1, ", ").concat(i.x.toFixed(2) * n, ", ").concat(-i.y.toFixed(2) * n)
}
return a
}
})
}
