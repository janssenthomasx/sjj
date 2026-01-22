/**
 * Module: InsertNewLayerRequest
 * Original ID: 703125
 * Exports: InsertNewLayerRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InsertNewLayerRequest = void 0;
var r = i(n(416996)),
o = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
u = i(n(474653)),
c = i(n(713688)),
d = i(n(690294)),
p = n(635589),
f = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(475537));

function h(e, t) {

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

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function y(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.InsertNewLayerRequest = function(e) {

    function t(e, n) {

        var i;
        (0, o.default)(this, t),
        (i = y(this, t))._type = e,
        i._needCopyWall = n,
        i.floorplan = void 0,
        i.scene = void 0,
        i.activeLayer = void 0,
        i.activeLayerIndex = void 0,
        i._topBottom = void 0,
        i.copyLayerWall = function(e) {

            if (i._needCopyWall) {

                var t,
                n = [],
                a = [],
                r = [];
                if (i.activeLayer.forEachWall((function(e) {

                    n.push(e)
                })), i.activeLayer.forEachStructure((function(e) {

                e.isWallPart()  &&  a.push(e)
            })), i.activeLayer.forEachBeam((function(e) {

            r.push(e)
        })), n.length > 0) {

        var o = f.copyWallsWithOpenings(n),
        s = o.newWalls,
        l = o.newOpeningWallMp;
        e.addChild(s),
        s.forEach((function(e) {

            e.isFlagOff(p.HSCore.Model.WallFlagEnum.heightEditable)  &&  (e.height3d = i.floorplan.global_wall_height3d)
        })),
    t = l
}
if (a.length > 0) {

    var u,
    c = h(a);
    try {

        for (c.s(); !(u = c.n()).done;) {

            var d = u.value.copy();
            d.parent.removeChild(d),
            e.addChild(d),
            d.isWallPart()  &&  1   == =  d.ZScale  &&  d.syncLayerHeight()
        }
} catch (e) {

c.e(e)
} finally {

c.f()
}
}
if (r.length > 0) {

    var g,
    y = h(r);
    try {

        for (y.s(); !(g = y.n()).done;) {

            var v,
            m = g.value.copy();
            null   == =  (v = m.parent)  ||  void 0   == =  v  ||  v.removeChild(m),
            e.addChild(m)
        }
} catch (e) {

y.e(e)
} finally {

y.f()
}
}
return t
}
},
i.copyLayerSlabOpening = function() {

    var e = [];
    return i.activeLayer.forEachFloorSlab((function(t) {

        var n = Object.values(t.openings),
        i = [];
        n.forEach((function(e) {

            var t = f.copyOpening(e);
            t  &&  i.push(t)
        })), e.push.apply(e, i)
})),
e
},
i.copySketchSlabHoles = function(e) {

    e.slabSketch2dGuildLines = i.activeLayer.slabSketch2dGuildLines.map((function(e) {

        return p.HSCore.Model.ExtraordinaryGuideline.create(e.curve.clone(), e.fromAnchor, e.endAnchor, e.type)
    })),
e.slabSketch2dHoles = i.activeLayer.slabSketch2dHoles.map((function(e) {

    return {

        loop: e.loop.clone(),
        id: e.id
    }
}))
},
i.buildOpenings = function(e, t, n) {

    if (null  !=  t  &&  t.size  ||  null  !=  n  &&  n.length) {

        if (t.size > 0) {

            var i,
            a = h(t);
            try {

                for (a.s(); !(i = a.n()).done;) {

                    var o = (0, r.default)(i.value, 2),
                    s = o[0],
                    l = o[1];
                    e.addChild(s),
                    s.assignTo(l)
                }
        } catch (e) {

        a.e(e)
    } finally {

    a.f()
}
}
if (e.roomBuilder.build(), n.length > 0) {

    var u,
    c = h(n);
    try {

        for (c.s(); !(u = c.n()).done;) {

            var d = u.value;
            e.addChild(d),
            p.HSCore.Util.Opening.refreshSlabOpeningHost(d),
            d.build()
        }
} catch (e) {

c.e(e)
} finally {

c.f()
}
}
}
},
i.floorplan = HSApp.App.getApp().floorplan,
i.scene = i.floorplan.scene,
i.activeLayer = i.scene.activeLayer,
i.activeLayerIndex = p.HSCore.Util.Layer.getLayerIndex(i.activeLayer);
var a = i.scene.lastLayer,
s = i.scene.lowestLayer;
return i._topBottom = "up"   == =  i._type  &&  i.activeLayer   == =  a  ||  "bottom"   == =  i._type  &&  i.activeLayer   == =  s,
i
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "canTransactField",
        value: function() {

            return !0
        }
}, {

key: "onCommit",
value: function() {

    var e, n, i, a, r, o, s, l = "up"   == =  this._type ? this.insertUpLayer() : this.insertDownLayer();
    return l  &&  (e = this.copyLayerWall(l), n = this.copyLayerSlabOpening(), this.copySketchSlabHoles(l), this.buildLayers(l), !this._topBottom  &&  this.disconnectGroupedFaces(l)), this.buildOpenings(l, e, n), (i = t, a = "onCommit", r = this, o = 3, s = (0, c.default)((0, u.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof s ? function(e) {

        return s.apply(r, e)
    } : s)([]), l
}
}, {

key: "insertUpLayer",
value: function() {

    if (!(this.activeLayerIndex  >=  33)) {

        var e = p.HSCore.Util.Layer.isTopLayer(this.activeLayer) ? this.scene.ceilingLayer : p.HSCore.Model.Layer.create();
        p.HSCore.Util.Layer.isTopLayer(this.activeLayer)  &&  (this.scene.ceilingLayer = p.HSCore.Model.Layer.create());
        var t = this.activeLayer,
        n = this.activeLayer.next;
        return this.scene.addLayer(e, this.activeLayerIndex  <=  -1, {

            previousLayer: t,
            nextLayer: n
        }), e.height = this.floorplan.global_wall_height3d, e.forEachSlab((function(e) {

        e.forEachFace((function(e) {

            e.setFlagOff(p.HSCore.Model.EntityFlagEnum.hidden)
        }))
})), e.setFlagOff(p.HSCore.Model.EntityFlagEnum.hidden, !1), e
}
console.assert(!1, "添加上层：地上最多添加33层.")
}
}, {

key: "insertDownLayer",
value: function() {

    var e = p.HSCore.Util.Layer.getLayerIndex(this.activeLayer);
    if (!(e  <=  -3)) {

        var t = p.HSCore.Model.Layer.create(),
        n = this.activeLayer,
        i = this.activeLayer.prev;
        return this.scene.addLayer(t, e  <=  1, {

            previousLayer: i,
            nextLayer: n
        }), t.height = this.floorplan.global_wall_height3d, t.height = this.floorplan.global_wall_height3d, t
}
console.assert(!1, "添加下层：最多三层地下室.")
}
}, {

key: "buildLayers",
value: function(e) {

    var t = this,
    n = p.HSCore.Util.TgSlab.getLayerFloorSlabPaths(this.scene.activeLayer);
    [e.prev, e, e.next].forEach((function(i, a) {

        if (i) {

            var r = {

                slabOption: {

                    cleanBuildUp: 0   == =  a,
                    ceilingSlabRegionsForInter: 0   == =  a ? n : void 0
                }
        };
    if (!t._topBottom  &&  r.slabOption.cleanBuildUp  &&  f.cleanLayerCeiling(i), i.roomBuilder.build(r), i   == =  e) {

        var o = new p.HSCore.Model.Geom.SplitHelper(i),
        s = p.HSCore.Util.TgSlab.getLayerFloorSlabPaths(i);
        o.refreshRoomSplitCurvesBySlab(s)
    }
p.HSCore.Util.Layer.refreshFaceMixpaint(i), "up"  ! ==   t._type  &&  2   == =  a  &&  new p.HSCore.Model.Geom.SplitHelper(i).reset(!0)
}
})), this.scene.activeLayer = e, this.floorplan.scene.ceilingLayer.dirtyPosition(), p.HSCore.Util.Layer.extendsCrossLayerOpenings(e.prev, e), p.HSCore.Util.Layer.extendsCrossLayerOpenings(e, e.next), p.HSCore.Util.Layer.dirtyLayerInfo(e)
}
}, {

key: "disconnectGroupedFaces",
value: function(e) {

    [e.prev, e.next].forEach((function(e) {

        e  &&  e.forEachFace((function(e) {

            if (p.HSCore.Util.FaceGroup.isFaceGroup(e)) {

                var t = p.HSCore.Util.FaceGroup.getGroupFaces(e);
                p.HSCore.Util.Face.isFacesConnected(t)  ||  t.forEach((function(e) {

                    return p.HSCore.Util.Paints.disconnectFromFaceGroup(e)
                }))
        }
}))
}))
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
