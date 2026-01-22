/**
 * Module: CopyPasteRoomsRequest
 * Original ID: 895937
 * Exports: CopyPasteRoomsRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CopyPasteRoomsRequest = void 0;
var a = i(n(416996)),
r = i(n(420799)),
o = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
u = i(n(474653)),
c = i(n(713688)),
d = i(n(690294)),
p = n(635589),
f = n(815362),
h = n(321509);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return y(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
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
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function v(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.CopyPasteRoomsRequest = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = v(this, t)).floorplan = void 0,
        a.activeLayer = void 0,
        a.targetLayer = void 0,
        a.toRooms = void 0,
        a.beforeRooms = void 0,
        a.afterRooms = void 0,
        a.copied = void 0,
        a.offset = void 0,
        a._copySlab = !1,
        a.floorplan = HSApp.App.getApp().floorplan,
        a.activeLayer = a.floorplan.scene.activeLayer,
        a.targetLayer = null  !=  i ? i : a.activeLayer,
        a.offset = n,
        a.copied = (0, h.copyFromCopied)(e),
        a
    }
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "canTransactField",
        value: function() {

            return !0
        }
}, {

key: "pasteWallWithOpenings",
value: function() {

    var e = this.copied,
    t = e.walls,
    n = e.openings,
    i = e.wallJoints,
    a = new f.Vector3(this.offset.x, this.offset.y, 0);
    t.forEach((function(e) {

        return e.translate(a)
    })), n.forEach((function(e) {

    return e.translate(a)
})), this.targetLayer.addChild(t), this.targetLayer.addChild(n);
var r, o = [],
s = g(i);
try {

    for (s.s(); !(r = s.n()).done;) {

        var l = r.value;
        if (l.wallInfos.length) {

            var u = p.HSCore.Model.WallJoint.create(l.type);
            u.updateWallInfos(l.wallInfos), o.push(u)
        }
}
} catch (e) {

s.e(e)
} finally {

s.f()
}
p.HSCore.Util.TgWall.processWallsJoints(t, o)
}
}, {

key: "pasteSlabOpenings",
value: function() {

    var e, t = g(this.copied.slabOpenings);
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n = e.value;
            this._translateEntity(n), this.targetLayer.addChild(n), p.HSCore.Util.Opening.refreshSlabOpeningHost(n)
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}, {

key: "pasteStructures",
value: function() {

    var e, t = g(this.copied.structures);
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n, i = e.value;
            null   == =  (n = i.parent)  ||  void 0   == =  n  ||  n.removeChild(i), this._translateEntity(i), this.targetLayer.addChild(i), i.isWallPart()  &&  1   == =  i.ZScale  &&  i.syncLayerHeight()
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}, {

key: "pasteBeams",
value: function() {

    var e, t = g(this.copied.beams);
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n, i = e.value;
            null   == =  (n = i.parent)  ||  void 0   == =  n  ||  n.removeChild(i), this._translateEntity(i), this.targetLayer.addChild(i)
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}, {

key: "pasteSpaceSplits",
value: function() {

    var e = this,
    t = new Map;
    var n, i = g(this.copied.splitCurves);
    try {

        var o = function() {

            var i, a = n.value.translate(e.offset),
            o = e.toRooms.find((function(e) {

                return function(e, t) {

                    var n = [t.worldRawPath2d.outer].concat(t.worldRawPath2d.holes).map((function(e) {

                        return new f.Loop(e)
                    })),
                i = new f.Polygon(n);
                return f.MathAlg.PositionJudge.ptToPolygon(e.getMidPt(), i)  ! ==   f.MathAlg.PtLoopPositonType.OUT
            }(a, e.floor)
    }));
o  &&  t.set(o.floor, [].concat((0, r.default)(null  ! ==   (i = t.get(o.floor))  &&  void 0  ! ==   i ? i : []), [a]))
};
for (i.s(); !(n = i.n()).done;) o()
} catch (e) {

i.e(e)
} finally {

i.f()
}
var s, l = new p.HSCore.Model.Geom.SplitHelper(this.targetLayer),
u = g(t);
try {

    for (u.s(); !(s = u.n()).done;) {

        var c = (0, a.default)(s.value, 2),
        d = c[0],
        h = c[1];
        l.splitRegion(d, h)
    }
} catch (e) {

u.e(e)
} finally {

u.f()
}
}
}, {

key: "pasteRoomTypes",
value: function() {

    var e, t = this,
    n = this.copied.roomSnapshots.map((function(e) {

        return {

            floor: e.floor,
            polygon: {

                outer: e.polygon.outer.clone().translate(t.offset),
                holes: []
            }
    }
})),
i = g(this.toRooms);
try {

    var a = function() {

        var t = e.value,
        i = n.find((function(e) {

            return f.MathAlg.PositionJudge.loopToLoop(e.polygon.outer, t.polygon.outer)   == =  f.MathAlg.LoopLoopPositonType.EQUAL
        }));
    void 0   == =  i  &&  (i = n.filter((function(e) {

        return e.polygon.outer.getAllCurves().some((function(e) {

            return t.polygon.outer.getAllCurves().some((function(t) {

                return h.CURVE_CURVE_OVERLAP_RESULTS.includes(f.MathAlg.PositionJudge.curveCurveOverlap(e, t))
            }))
    }))
}))[0]);
i  &&  (t.floor.roomType = i.floor.roomType, t.floor.roomTypeDisplayName = i.floor.roomTypeDisplayName)
};
for (i.s(); !(e = i.n()).done;) a()
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
}, {

key: "onCommit",
value: function() {

    var e, n, i, a, r;
    this._pasteRooms(), (e = t, n = "onCommit", i = this, a = 3, r = (0, c.default)((0, u.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])
}
}, {

key: "_translateEntity",
value: function(e) {

    e.x = e.x + this.offset.x, e.y = e.y + this.offset.y
}
}, {

key: "_pasteRooms",
value: function() {

    return this.beforeRooms = this.copied.beforeRooms, this.copied.walls.length > 0  &&  (this.pasteWallWithOpenings(), this.pasteSlabEdits(), this.pasteSlabOpenings(), this.pasteStructures(), this.pasteBeams(), this.targetLayer.roomBuilder.build(), this.collectToRooms(), this.pasteSpaceSplits(), this.collectToRooms(), this.pasteRoomTypes()), !0
}
}, {

key: "pasteSlabEdits",
value: function() {

    var e = this,
    t = Array.from(this.targetLayer.slabSketch2dHoles),
    n = t.reduce((function(e, t) {

        return Math.max(e, t.id)
    }), 0),
i = this.copied.slabSketch2dHoles;
if (this._copySlab);
else {

    var a = i.map((function(t, i) {

        return {

            id: n + i + 1,
            loop: t.loop.clone().translate(e.offset)
        }
}));
t.push.apply(t, (0, r.default)(a))
}
this.targetLayer.slabSketch2dHoles = t
}
}, {

key: "collectToRooms",
value: function() {

    var e = this;
    this.afterRooms = this.collectFloorplanRooms(), this.toRooms = this.afterRooms.filter((function(t) {

        return !e.beforeRooms.includes(t)
    })).map((function(e) {

    return {

        floor: e,
        polygon: {

            outer: new f.Loop(e.worldRawPath2d.outer),
            holes: e.worldRawPath2d.holes.map((function(e) {

                return new f.Loop(e)
            }))
    }
}
}))
}
}, {

key: "collectFloorplanRooms",
value: function() {

    var e = [];
    return this.floorplan.forEachRoom((function(t) {

        return e.push(t)
    })), e
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
