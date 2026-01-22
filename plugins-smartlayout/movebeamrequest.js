/**
 * Module: MoveBeamRequest
 * Original ID: 310727
 * Exports: MoveBeamRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveBeamRequest = void 0;
var i = o(n(416996)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(713688)),
d = o(n(690294)),
p = n(635589),
g = function(e, t) {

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
m = n(695165),
h = n(611975),
f = n(857121);

function v(e, t) {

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

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}

function b(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}

function S(e, t, n, o) {

    var a = (0, u.default)((0, c.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.MoveBeamRequest = function(e) {

    function t(e, n, o) {

        var a;
        (0, r.default)(this, t),
        (a = b(this, t)).beam = e,
        a.fromBeam = o,
        a.layer = void 0,
        a.basePoint = void 0,
        a.mouseBeginPoint = void 0,
        a.snaphelper = void 0,
        a.dragged = void 0,
        a.selectionMgr = void 0,
        a.signalHostChanged = void 0,
        a.layer = a.beam.getUniqueParent(),
        a.signalHostChanged = new p.HSCore.Util.Signal,
        a.dragged = !1,
        a.basePoint = {

            x: a.beam.x,
            y: a.beam.y
        },
    a.mouseBeginPoint = n,
    a.selectionMgr = HSApp.App.getApp().selectionManager,
    HSApp.Util.Selection.hasOnlySelected(a.beam)  ||  (a.selectionMgr.unselectAll(), a.selectionMgr.select(a.beam));
    var i = {

        layer: a.layer,
        snapMaster: a.beam
    };
return a.snaphelper = new h.SnapHelper(i),
m.BeamClipper.getInstance().clearCache(),
p.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(a.layer),
a
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this.snaphelper.hideAuxiliaries(), this.beam.rebuild(), this.fromBeam) {

                var e, n = this.fromBeam.getUniqueParent(),
                o = v(this.beam.faceList);
                try {

                    for (o.s(); !(e = o.n()).done;) {

                        var a = e.value,
                        i = this.getCopyFromFaceByTopoKey(a, this.fromBeam.faceList, n);
                        i  &&  this.copyMaterial(a, i)
                    }
            } catch (e) {

            o.e(e)
        } finally {

        o.f()
    }
}
return p.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), S(t, "onCommit", this, 3)([]), this.beam
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "moveto":
        this._moveTo(n.position);
        break;
        case "dragstart":
        var o = n.viewType  &&  "2d"   == =  n.viewType ? n.position  ||  [] : [this.beam.x, this.beam.y, this.beam.z + p.HSCore.Util.Content.getAltitude(this.beam)];
        return this.mouseBeginPoint = {

            x: o[0],
            y: o[1]
        }, this.dragged = !0, !0;
    case "mousemove":
    if (this.dragged) return !1;
    case "dragmove":
    if (!n.position) return !1;
    var a = this._calcMoveOffset(n),
    i = a.delta,
    r = a.newMousePos;
    return this.move(i, r), this._changeCursorStatus(), !0;
    case "mousedown":
    return !1;
    default:
    S(t, "onReceive", this, 3)([e, n])
}
return !0
}
}, {

key: "move",
value: function(e, t) {

    var n;
    this._updateBeamPosition(e), m.BeamClipper.getInstance().clipBeam(this.beam, t);
    var o = null   == =  (n = this.snaphelper)  ||  void 0   == =  n ? void 0 : n.doSnap();
    if (o) {

        var a = o.dx ? o.dx : 0,
        i = o.dy ? o.dy : 0;
        this.beam.x  +=  a, this.beam.y  +=  i, o.center  &&  o.drotation  &&  (this.beam.rotateAround(o.center, o.drotation), this.basePoint = {

            x: this.beam.x,
            y: this.beam.y
        }, this.mouseBeginPoint = t)
}
m.BeamClipper.getInstance().clipBeam(this.beam, t), this.beam.dirtyPosition()
}
}, {

key: "_moveTo",
value: function(e) {

    var t;
    this.beam.parent  &&  e  &&  this.beam  &&  (void 0  ! ==   e.x  &&  (this.beam.x = e.x), void 0  ! ==   e.y  &&  (this.beam.y = e.y), void 0  ! ==   e.z  &&  (this.beam.z = e.z < 0 ? 0 : e.z), void 0  ! ==   e.ZRotation  &&  (this.beam.rotation = e.ZRotation), void 0  ! ==   e.XRotation  &&  (this.beam.XRotation = e.XRotation), void 0  ! ==   e.YRotation  &&  (this.beam.YRotation = e.YRotation), void 0  ! ==   e.XScale  &&  (this.beam.XScale = e.XScale), void 0  ! ==   e.YScale  &&  (this.beam.YScale = e.YScale), void 0  ! ==   e.ZScale  &&  (this.beam.ZScale = e.ZScale), this.beam.dirtyGeometry(), null   == =  (t = this.snaphelper)  ||  void 0   == =  t  ||  t.hideAuxiliaries(), this.beam.setFlagOff(p.HSCore.Model.StructureFlagEnum.dragOn, !0), this.selectionMgr.unselectAll(), this.selectionMgr.select(this.beam))
}
}, {

key: "_calcMoveOffset",
value: function(e) {

    var t = new g.Vector2({

        x: e.position[0],
        y: e.position[1]
    }),
n = new g.Vector2({

    x: t.x - this.mouseBeginPoint.x,
    y: t.y - this.mouseBeginPoint.y
});
return this.beam.replaceParent(e.pickedLayer), {

    delta: n,
    newMousePos: t
}
}
}, {

key: "_updateBeamPosition",
value: function(e) {

    var t = this.basePoint;
    this.beam.x = t.x + e.x, this.beam.y = t.y + e.y, this.beam.dirtyPosition()
}
}, {

key: "_changeCursorStatus",
value: function() {

    HSApp.App.getApp().getActive2DView().context.cursorStatus.releaseStatus()
}
}, {

key: "_addToHost",
value: function(e) {

    var t = this.beam.getHost();
    t  ! ==   e  &&  (this.beam.assignTo(e), this.signalHostChanged.dispatch({

        oldHost: t,
        newHost: e
    }))
}
}, {

key: "getCopyFromFaceByTopoKey",
value: function(e, t, n) {

    var o = n.beamBuilder.faceMap.get(e.id);
    if (o) {

        var a, r = o.originKey,
        l = v(n.beamBuilder.faceMap);
        try {

            var s, c = function() {

                var e = (0, i.default)(a.value, 2),
                n = e[0],
                o = e[1];
                if (!t.map((function(e) {

                    return e.id
                })).includes(n)) return 0;
            var l = o.originKey;
            return r.split("/")[1]  ! ==   l.split("/")[1]  ||  r.split("/")[2]  ! ==   l.split("/")[2] ? 0 : {

                v: t.find((function(e) {

                    return e.id   == =  n
                }))
        }
};
for (l.s(); !(a = l.n()).done;)
if (0  ! ==   (s = c())  &&  s) return s.v
} catch (e) {

l.e(e)
} finally {

l.f()
}
}
}
}, {

key: "copyMaterial",
value: function(e, t) {

    var n = t.material;
    n  &&  this.setFaceMixpaintMaterial(e, n)
}
}, {

key: "setFaceMixpaintMaterial",
value: function(e, t) {

    var n, o = e.rawPath2d,
    a = new f.MixPaveApi,
    i = t.cloneDeep();
    if (p.HSCore.Paint.MaterialUtil.isMixPaintMaterial(i)) {

        n = i.mixpaint.mixPave, (new f.RegionApi).setPath(n.regions[0], o)
    } else {

    var r = (n = a.createMixPave()).backgroundMaterial.seekId;
    a.addRegion(n, o, void 0, r)
}
i.mixpaint = new p.HSCore.Model.MixPaint, i.mixpaint.mixPave = n, e.material = i.clone(), e.material.mixpaint.faceEntity = e
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "hideAllSnapAuxilaries",
value: function() {

    this.snaphelper.hideAuxiliaries()
}
}, {

key: "getCeilingHost",
value: function(e) {

    return e.roomInfos.map((function(e) {

        return e.ceilings
    })).flat()[0]
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
