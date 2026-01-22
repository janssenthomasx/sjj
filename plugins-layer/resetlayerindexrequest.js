/**
 * Module: ResetLayerIndexRequest
 * Original ID: 260032
 * Exports: ResetLayerIndexRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResetLayerIndexRequest = void 0;
var r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = n(635589),
p = function(e, t) {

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

function f(e, t, n) {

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

function g(e, t, n, i) {

    var a = (0, u.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ResetLayerIndexRequest = function(e) {

    function t(e, n, i) {

        var a,
        o,
        s;
        return (0, r.default)(this, t),
        (s = f(this, t)).targetLayer = e,
        s._newPreLayer = n,
        s._newNextLayer = i,
        s.floorplan = void 0,
        s.scene = void 0,
        s.targetPreLayer = void 0,
        s.targetNextLayer = void 0,
        s.newPreLayer = void 0,
        s.newNextLayer = void 0,
        s.resetRootLayer = void 0,
        s.resetCeilingLayerCache = void 0,
        s.resetFloorLayerCache = void 0,
        s.sortedLayers = void 0,
        s.floorplan = HSApp.App.getApp().floorplan,
        s.scene = s.floorplan.scene,
        s.targetPreLayer = s.targetLayer.prev,
        s.targetNextLayer = s.targetLayer.next,
        s.newPreLayer = s._newPreLayer ? s._newPreLayer : null   == =  (a = s._newNextLayer)  ||  void 0   == =  a ? void 0 : a.prev,
        s.newNextLayer = s._newNextLayer ? s._newNextLayer : null   == =  (o = s._newPreLayer)  ||  void 0   == =  o ? void 0 : o.next,
        s.resetRootLayer = s.targetLayer   == =  s.scene.rootLayer ? s.targetNextLayer  ||  s.targetPreLayer : void 0,
        s.resetCeilingLayerCache = [],
        s.resetFloorLayerCache = [],
        s.sortedLayers = [],
        s
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "clean",
        value: function() {

            this.targetPreLayer  &&  (p.cleanLayerCeiling(this.targetPreLayer), this.resetCeilingLayerCache.push(this.targetPreLayer)), p.cleanLayerCeiling(this.targetLayer), this.resetCeilingLayerCache.push(this.targetLayer), p.cleanLayerFloor(this.targetLayer), this.resetFloorLayerCache.push(this.targetLayer), this.targetNextLayer  &&  (p.cleanLayerFloor(this.targetNextLayer), this.resetFloorLayerCache.push(this.targetNextLayer)), this.newPreLayer  &&  (p.cleanLayerCeiling(this.newPreLayer), this.resetCeilingLayerCache.push(this.newPreLayer)), this.newNextLayer  &&  (p.cleanLayerFloor(this.newNextLayer), this.resetFloorLayerCache.push(this.newNextLayer))
        }
}, {

key: "resetRelationship",
value: function() {

    this.targetPreLayer  &&  (this.targetPreLayer.next = this.targetNextLayer), this.targetLayer.prev = this.newPreLayer, this.targetLayer.next = this.newNextLayer, this.resetRootLayer  &&  (this.scene.rootLayer = this.resetRootLayer)
}
}, {

key: "build",
value: function() {

    var e = this;
    this.sortedLayers = Array.from(new Set([this.targetPreLayer, this.targetNextLayer, this.newPreLayer, this.targetLayer, this.newNextLayer])).filter((function(e) {

        return !!e
    })).sort((function(e, t) {

    return d.HSCore.Util.Layer.getLayerIndex(e) - d.HSCore.Util.Layer.getLayerIndex(t)
})), this.sortedLayers.forEach((function(t) {

var n = e.resetCeilingLayerCache.includes(t),
i = e.resetFloorLayerCache.includes(t)  &&  (!t.prev  ||  !e.resetCeilingLayerCache.includes(t.prev));
t.roomBuilder.build({

    slabOption: {

        cleanBuildUp: n,
        cleanBuildDown: i
    }
}), d.HSCore.Util.Layer.refreshFaceMixpaint(t), d.HSCore.Util.Layer.extendsCrossLayerOpenings(t.prev, t), d.HSCore.Util.Layer.extendsCrossLayerOpenings(t, t.next), d.HSCore.Util.Layer.dirtyLayerInfo(t), t.dirtyPosition()
})), this.scene.forEachLayer((function(e) {

return e.dirtyPosition()
})), this.scene.ceilingLayer.dirtyPosition()
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]), this.sortedLayers.forEach((function(e) {

        return e.dirtyPosition()
    }))
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this.sortedLayers.forEach((function(e) {

        return e.dirtyPosition()
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "onCommit",
value: function() {

    this.clean(), this.resetRelationship(), this.build(), g(t, "onCommit", this, 3)([])
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
