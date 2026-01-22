/**
 * Module: ResizeBeamRequest
 * Original ID: 799393
 * Exports: ResizeBeamRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResizeBeamRequest = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(713688)),
u = o(n(690294)),
d = n(635589),
p = function(e, t) {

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
}(n(815362));

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, o) {

    var a = (0, c.default)((0, s.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var f = .001;
t.ResizeBeamRequest = function(e) {

    function t(e, n) {

        var o;
        (0, i.default)(this, t),
        (o = g(this, t)).beam = e,
        o.signalResizeSnapped = void 0,
        o._draggingGizmo = void 0,
        o._contentBase = void 0,
        o.snappingHelper = void 0,
        o._contentBase = {

            x: o.beam.x,
            y: o.beam.y,
            z: o.beam.z,
            XSize: o.beam.XSize,
            YSize: o.beam.YSize,
            ZSize: o.beam.ZSize
        },
    o._draggingGizmo = n,
    o.signalResizeSnapped = new d.HSCore.Util.Signal,
    o.snappingHelper = new HSApp.Snapping.Helper(o.beam);
    var a = o._getSnappingStrategies(o.snappingHelper);
    o.snappingHelper.strategies = a;
    var r = d.HSCore.Util.Layer.getEntityLayer(o.beam);
    return d.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(r),
    o
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            this.beam.rebuild(), d.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), h(t, "onCommit", this, 3)([])
        }
}, {

key: "onReceive",
value: function(e, t) {

    return "dragmove"   == =  e  &&  (this._resizeBeam(t.offset), this._doSnapping(), !0)
}
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([]), this._dirtyStructureFaces()
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), this._dirtyStructureFaces()
}
}, {

key: "_doSnapping",
value: function() {

    if (this.snappingHelper) {

        var e = new p.Vector2(this._draggingGizmo);
        Math.abs(this.beam.rotation) > 1e-6  &&  e.transform(p.Matrix3.makeRotate({

            x: 0,
            y: 0
        }, -this.beam.rotation * Math.PI / 180));
    var t = this.snappingHelper.doSnapping({

        snapOffset: .05,
        autoFitEnable: !1,
        ignoreSnapOffset: !0,
        notZ: !0,
        fixedZValue: this.beam.z,
        draggingGizmo: e
    });
this.signalResizeSnapped.dispatch(t)
}
}
}, {

key: "_doSnappingCallback",
value: function(e) {

    var t = {

        x: 0,
        y: 0
    },
n = d.HSCore.Util.Math.rotatePointCW(t, {

    x: e[0],
    y: e[1]
}, -this.beam.rotation);
n.x = this._draggingGizmo.x * (this.beam.XLength * this.beam.XScale - this._contentBase.XSize + this._draggingGizmo.x * n.x), n.y = this._draggingGizmo.y * (this.beam.YLength * this.beam.YScale - this._contentBase.YSize + this._draggingGizmo.y * n.y), n = d.HSCore.Util.Math.rotatePointCW(t, {

    x: n.x,
    y: n.y
}, this.beam.rotation), e[0] = n.x, e[1] = n.y, this._resizeBeam(e)
}
}, {

key: "_resizeBeam",
value: function(e) {

    var t = d.HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: e[0],
    y: e[1]
}, -this.beam.rotation),
n = {

    x: 0,
    y: 0
},
o = this._draggingGizmo.x * t.x,
a = this._draggingGizmo.y * t.y;
0   == =  this._draggingGizmo.x ? (n.y = this._contentBase.YSize + a, n.y < f  &&  (n.y = f), n.x = this.beam.XSize) : 0   == =  this._draggingGizmo.y ? (n.x = this._contentBase.XSize + o, n.x < f  &&  (n.x = f), n.y = this.beam.YSize) : o / this._contentBase.XSize > a / this._contentBase.YSize ? (n.x = this._contentBase.XSize + o, n.x < f  &&  (n.x = f), n.y = this._contentBase.YSize + a) : (n.y = this._contentBase.YSize + a, n.y < f  &&  (n.y = f), n.x = this._contentBase.XSize + o);
var i = {

    x: this._draggingGizmo.x * (n.x ? (n.x - this._contentBase.XSize) / 2 : 0),
    y: this._draggingGizmo.y * (n.y ? (n.y - this._contentBase.YSize) / 2 : 0)
},
r = d.HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, i, this.beam.rotation);
this.beam.XScale = n.x / this.beam.XLength, this.beam.YScale = n.y / this.beam.YLength, this.beam.x = this._contentBase.x + r.x, this.beam.y = this._contentBase.y + r.y
}
}, {

key: "_getSnappingStrategies",
value: function(e) {

    var t = this;
    return [HSApp.Snapping.SnapToWall2D].map((function(n) {

        var o = t._doSnappingCallback.bind(t);
        return new n(t.beam, e, o, undefined)
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "_dirtyStructureFaces",
value: function() {

    this.beam.faceList.forEach((function(e) {

        return e.dirtyGeometry()
    }))
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
