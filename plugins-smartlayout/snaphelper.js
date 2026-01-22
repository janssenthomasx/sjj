/**
 * Module: SnapHelper
 * Original ID: 661939
 * Exports: SnapHelper
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SnapHelper = void 0;
var i = o(n(420799)),
r = o(n(684190)),
l = o(n(999944)),
s = n(635589),
c = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362)),
u = n(835775),
d = n(810782),
p = n(223024),
g = n(961151);

function m(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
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
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
t.SnapHelper = function() {

    return (0, l.default)((function e(t) {

        (0, r.default)(this, e), this.currentLayer = void 0, this.currentMaster = void 0, this._posEntities = void 0, this._snapGeometries = void 0, this.first = void 0, this.second = void 0, this.preRotationStatus = void 0, this.currentLayer = t.layer, this.currentMaster = t.snapMaster, this._posEntities = {

            walls: [],
            structures: [],
            beams: [],
            holes: [],
            room: void 0
        }, this._snapGeometries = []
}), [{

    key: "doSnap",
    value: function() {

        this._getSnapObjs();
        var e = {

            walls: [],
            structures: [],
            beams: [],
            holes: [],
            room: void 0
        };
    this.currentMaster instanceof s.HSCore.Model.NCustomizedStructure ? e.structures.push(this.currentMaster) : this.currentMaster instanceof s.HSCore.Model.NCustomizedBeam ? e.beams.push(this.currentMaster) : this.currentMaster instanceof s.HSCore.Model.Hole  &&  e.holes.push(this.currentMaster);
    var t = this._extractSnapGeom(e),
    n = this._doSnap(t, this._snapGeometries);
    return n ? g.SublineHelper.getInstance().execute(this.first, this.second, n) : g.SublineHelper.getInstance().hideAll(), n
}
}, {

key: "hideAuxiliaries",
value: function() {

    g.SublineHelper.getInstance().hideAll()
}
}, {

key: "_getSnapObjs",
value: function() {

    this._posEntities = this._filter(), this._snapGeometries = this._extractSnapGeom(this._posEntities)
}
}, {

key: "_filter",
value: function() {

    var e = this,
    t = {

        walls: [],
        structures: [],
        beams: [],
        holes: [],
        room: void 0
    },
n = s.HSCore.Util.Room.getRoomContentIn(this.currentMaster, this.currentLayer);
return n ? this._filter_inroom(n, t) : this._filter_outroom(this.currentLayer, t), t.structures = t.structures.filter((function(t) {

    return t  ! ==   e.currentMaster
})), t.beams = t.beams.filter((function(t) {

return t  ! ==   e.currentMaster
})), t
}
}, {

key: "_filter_inroom",
value: function(e, t) {

    var n = this,
    o = e.parent;
    o.forEachBeam((function(o) {

        o.id  ! ==   n.currentMaster.id  &&  o.isContentInRoom(e)  &&  t.beams.push(o)
    })), o.forEachStructure((function(o) {

    o.id  ! ==   n.currentMaster.id  &&  o.isContentInRoom(e)  &&  t.structures.push(o)
}));
var a = [];
e.forEachStructureFace((function(e) {

    e.getLinkStructure().forEach((function(e) {

        return e instanceof s.HSCore.Model.Wall  &&  a.push(e)
    }))
})), a = Array.from(new Set(a)), t.walls = a
}
}, {

key: "_filter_outroom",
value: function(e, t) {

    var n = this,
    o = Object.values(e.walls),
    a = [],
    i = [];
    e.forEachRoom((function(e) {

        return a.push(e)
    })), e.forEachStructure((function(e) {

    a.some((function(t) {

        return e.isContentInRoom(t)
    }))  ||  e   == =  n.currentMaster  ||  i.push(e)
}));
var r = [];
e.forEachBeam((function(e) {

    a.some((function(t) {

        return e.isContentInRoom(t)
    }))  ||  e   == =  n.currentMaster  ||  r.push(e)
})), t.walls = o, t.structures = i, t.beams = r
}
}, {

key: "_extractSnapGeom",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {

        includeRoomCurves: !1
    };
return u.SnapGeomHelper.getInstance().extract(e, t)
}
}, {

key: "_doSnap",
value: function(e, t) {

    if (0  ! ==   e.length  &&  0  ! ==   t.length) {

        var n = d.SnapStrategy.getInstance().execute(e, t);
        this.currentMaster instanceof s.HSCore.Model.NCustomizedBeam  &&  (n = n.filter((function(e) {

            return e.type  ! ==   d.SnapResultType.CollineRotation
        }))), this._updateFirst(n, e), this._updateSecond(n, e);
    var o = p.ConstraintHelper.getInstance().execute(this.first, this.second);
    return o = this._updateRotation(o)
}
}
}, {

key: "_updateRotation",
value: function(e) {

    var t, n, o = e;
    if (o  &&  o.center  &&  o.drotation) this.preRotationStatus ? this.preRotationStatus.clientLoop = null  ! ==   (t = this.first)  &&  void 0  ! ==   t  &&  t.loop ? this.first.loop : this.second.loop : this.preRotationStatus = {

        rotation: this.currentMaster.rotation,
        clientLoop: null  ! ==   (n = this.first)  &&  void 0  ! ==   n  &&  n.loop ? this.first.loop : this.second.loop
    };
else if (this.preRotationStatus  &&  !o) {

    var a;
    if (this.currentMaster instanceof s.HSCore.Model.Hole) {

        var r = new s.HSCore.Model.OpeningHelper(this.currentMaster).getRealFrontProfile(this.currentMaster.frontProfile).outer.map((function(e) {

            return e.curve
        }));
    a = new c.Loop(r)
} else a = new c.Loop(this.currentMaster.profile);
var l = this.preRotationStatus.clientLoop;
if (c.MathAlg.PositionJudge.loopToLoop(a, l)   == =  c.MathAlg.LoopLoopPositonType.OUT) {

    var u = this.preRotationStatus.clientLoop.getAllCurves().filter((function(e) {

        return e instanceof c.Line2d
    })).map((function(e) {

    return e
})),
p = [];
if (this.currentMaster instanceof s.HSCore.Model.Hole) {

    var g = new s.HSCore.Model.OpeningHelper(this.currentMaster).getRealFrontProfile(this.currentMaster.frontProfile).outer.map((function(e) {

        return e.curve
    })),
h = new c.Loop(g).getAllPoints();
p.push.apply(p, (0, i.default)(h))
} else this.currentMaster.geometry;
for (var f = [], v = 0, y = p; v < y.length; v++) {

    var b, _ = y[v],
    S = 1e6,
    w = void 0,
    C = m(u);
    try {

        for (C.s(); !(b = C.n()).done;) {

            var k = b.value;
            if (k.containsPoint(k.getProjectedPtBy(_))) {

                var x = c.MathAlg.CalculateDistance.pointToCurve2d(_, k);
                x < S  &&  (S = x, w = k)
            }
    }
} catch (e) {

C.e(e)
} finally {

C.f()
}
w  &&  f.push({

    center: _,
    minDist: S,
    choosedLine: w
})
}
if (f.sort((function(e, t) {

    return e.minDist - t.minDist
})), 0   == =  f.length  ||  f[0].minDist  <=  d.SnapStrategy.getInstance().intensity) return;
var P = this.preRotationStatus.rotation - this.currentMaster.rotation,
E = new c.Line2d(f[0].center, f[1].center).clone().rotate(-P * Math.PI / 180, f[0].center);
o = {

    drotation: P,
    center: c.MathAlg.PositionJudge.curveToCurve(E, f[0].choosedLine)   == =  c.MathAlg.CurveCuvePositonType.NOT_INTERSECT ? f[0].center : f[1].center
}, this.preRotationStatus = void 0
}
}
return o
}
}, {

key: "_updateFirst",
value: function(e, t) {

    var n = this,
    o = t.find((function(e) {

        var t;
        return e.getID()   == =  (null   == =  (t = n.first)  ||  void 0   == =  t ? void 0 : t.master.getID())
    }));
if (o  &&  this.first  &&  !this.first.drotation) {

    var a = d.SnapStrategy.getInstance().exeBreakCalc(o, this.first.client, d.SnapBreakMode.first);
    if (a) return void(this.first = a)
}
if (0  ! ==   e.length) {

    var i = !1;
    this.first  &&  e.find((function(e) {

        return n.first.id   == =  e.id
    })) ? this.first = e.find((function(e) {

    return n.first.id   == =  e.id
})) : i = !0, i ? (e.sort((function(e, t) {

return e.type - t.type
})), this.first = e.shift()) : this.first = void 0
} else this.first = void 0
}
}, {

key: "_updateSecond",
value: function(e, t) {

    var n = this,
    o = function(e, t) {

        var n = e.dx ? e.dx : 0,
        o = e.dy ? e.dy : 0,
        a = t.dx ? t.dx : 0,
        i = t.dy ? t.dy : 0;
        return Math.abs(n - a) < 1e-4  &&  Math.abs(o - i) < 1e-4
    };
if (0  ! ==   e.length)
if (this.first) {

    var a = t.find((function(e) {

        var t;
        return e.getID()   == =  (null   == =  (t = n.second)  ||  void 0   == =  t ? void 0 : t.master.getID())
    }));
if (a  &&  this.second  &&  !this.second.drotation) {

    var i = d.SnapStrategy.getInstance().exeBreakCalc(a, this.second.client, d.SnapBreakMode.second);
    if (i  &&  [d.SnapResultType.Colline, d.SnapResultType.Overlap, d.SnapResultType.Tangent].includes(this.first.type)  &&  [d.SnapResultType.Colline, d.SnapResultType.Overlap, d.SnapResultType.Tangent].includes(i.type)  &&  o(this.first, i)  &&  (i = void 0), i) return void(this.second = i)
}
var r = e.filter((function(e) {

    return !o(e, n.first)
}));
r.sort((function(e, t) {

    return e.type - t.type
}));
var l = p.ConstraintHelper.getInstance().getRelatedConstraint(this.first, r);
this.second = l  ||  void 0
} else this.second = void 0;
else this.second = void 0
}
}])
}()
}
