/**
 * Module: CopyPasteRoomsGizmo
 * Original ID: 462236
 * Exports: CopyPasteRoomsGizmo
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CopyPasteRoomsGizmo = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = i(n(866687)),
d = n(815362),
p = n(635589),
f = n(518193),
h = n(574308),
g = n(321509);

function y(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return v(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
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

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}

function C(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var _ = {

    "stroke-width": 2,
    stroke: "#3DFFF2",
    "fill-opacity": .2,
    "stroke-opacity": 1,
    fill: "#3DFFF2",
    "vector-effect": "non-scaling-stroke"
},
M = {

    "stroke-width": 2,
    stroke: "#396EFE",
    "fill-opacity": .1,
    "stroke-opacity": 1,
    fill: "#396EFE",
    "vector-effect": "non-scaling-stroke"
};
t.CopyPasteRoomsGizmo = function(e) {

    function t(e, n, i) {

        var r,
        o;
        return (0, a.default)(this, t),
        (o = m(this, t, [e, n, i]))._pos = void 0,
        o._isDragging = !1,
        o._target = void 0,
        o._layer = void 0,
        o._originalPos = void 0,
        o._offset = void 0,
        o._PreviewPath = void 0,
        o._pickDimensions = void 0,
        o._snapHelper = void 0,
        o._isLockTarget = void 0,
        o._targetPaths = void 0,
        o._boxOffset = void 0,
        o._layer = p.HSCore.Doc.getDocManager().activeDocument.scene.activeLayer,
        f.HSApp.App.getApp().hotkey.registerHotkey("esc", o.onESC.bind(o), o.cmd.type),
        o.initElements(e),
        o._snapHelper = new h.CopyPasteRoomSnapHelper(e),
        o._updateSnapHelper(),
        o._isLockTarget = (null   == =  (r = o.cmd.copyFloors)  ||  void 0   == =  r ? void 0 : r.length) > 0,
        o._isLockTarget  &&  (o._isDragging = !0, o._originalPos = new d.Loop(o.target.worldRawPath2d.outer).getCentroidPoint(), o._offset = {

            x: 0,
            y: 0
        }, o.updateBoxOffset()),
    o
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "target",
        get: function() {

            return this._isLockTarget ? this.cmd.copyFloors[0] : this._target
        }
}, {

key: "getTargetPaths",
value: function() {

    if (this._targetPaths) return this._targetPaths;
    var e = this.target;
    if (e instanceof p.HSCore.Model.Slab) this._targetPaths = [{

            outer: (0, g.getSlabPath)(e).outer,
            holes: []
        }];
else {

    if (!(e instanceof p.HSCore.Model.Floor)) return [];
    this._targetPaths = this.cmd.copied.unionWallsPolygon.slice(0, 1).map((function(e) {

        var t = e.getLoops()[0].getAllCurves();
        return t.length > 0  &&  (t = d.MathAlg.CurveCurveMerge.mergeCurves2ds(t)), {

            outer: t,
            holes: []
        }
}))
}
return this._targetPaths
}
}, {

key: "updateBoxOffset",
value: function() {

    var e = new d.Box2(this.getTargetPaths().map((function(e) {

        return e.outer.map((function(e) {

            return e.discrete()
        }))
})).flat(2)),
t = this._originalPos.subtracted(e.getCenter()),
n = e.getSize();
this._boxOffset = {

    left: n.x / 2 + t.x,
    right: n.x / 2 - t.x,
    top: n.y / 2 - t.y,
    bottom: n.y / 2 + t.y
}
}
}, {

key: "initElements",
value: function(e) {

    this._PreviewPath = e.path().attr(_), this.layer.appendChild(this._PreviewPath), this._pickDimensions = [];
    for (var t = 0; t < 4; t++) {

        var n = new f.HSApp.View.SVG.SketchDimension.Dimension(e, this.layer, {

            type: f.HSApp.View.SVG.SketchDimension.InputBoxType.Number,
            editable: !1
        });
    this._pickDimensions.push(n)
}
this.dirtyGraph()
}
}, {

key: "_updateSnapHelper",
value: function() {

    var e = Object.values(this._layer.walls);
    this._snapHelper.refreshForMoveWall(e, null, void 0), this._snapHelper.hide()
}
}, {

key: "onDraw",
value: function() {

    C(t, "onDraw", this, 3)([]), this._updatePreviewPath()
}
}, {

key: "_updatePreviewPath",
value: function() {

    var e = this,
    t = this._PreviewPath;
    if (this.target) {

        this._isDragging ? this._PreviewPath.attr(M) : this._PreviewPath.attr(_);
        var n, i = [],
        a = y(this.getTargetPaths());
        try {

            for (a.s(); !(n = a.n()).done;) {

                var r = n.value;
                r  &&  r.outer.length  &&  (i.push(this.getDiscrete(r.outer)), r.holes.forEach((function(t) {

                    return i.push(e.getDiscrete(t))
                })))
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
var o = this._getPathsSvg(i);
o  &&  ""  ! ==   o  ||  t.hide();
var s = (new c.default.Matrix).translate(this._offset.x, this._offset.y);
t.attr({

    d: o,
    transform: s
}), t.show()
} else t.hide()
}
}, {

key: "_constraintModelPosition",
value: function(e) {

    var t = e[0],
    n = e[1];
    return this._boxOffset  &&  (t = Math.max(Math.min(p.HSConstants.Constants.Max_Vertex_Value - this._boxOffset.right, t), -p.HSConstants.Constants.Max_Vertex_Value + this._boxOffset.left), n = Math.max(Math.min(p.HSConstants.Constants.Max_Vertex_Value - this._boxOffset.top, n), -p.HSConstants.Constants.Max_Vertex_Value + this._boxOffset.bottom)), {

        x: t,
        y: n
    }
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = !e.ctrlKey,
    a = f.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
    r = this._constraintModelPosition(a),
    o = r.x,
    s = r.y,
    l = new d.Vector2(o, s);
    if (this._pos = l, this._isDragging) {

        updateMouseTips();
        var u = this._originalPos.subtracted(this._pos).reverse();
        this._snapHelper.hide();
        var c, p = y(this.getTargetPaths());
        try {

            for (p.s(); !(c = p.n()).done;) {

                var h = c.value;
                if (i  &&  h  &&  h.outer.length) {

                    var g = h.outer.map((function(e) {

                        return e.clone().translate(u)
                    })),
                v = this._snapHelper.snapByPolygon(g);
                v  &&  this._pos.add(v)
            }
    }
} catch (e) {

p.e(e)
} finally {

p.f()
}
u = this._originalPos.subtracted(this._pos).reverse(), this._offset = f.HSApp.View.SVG.Util.ModelPointToCanvas(u)
} else if (!this._isLockTarget) {

updateMouseTips(ResourceManager.getString("plugin_layeredit_mousetips_select_room"), {

    x: t,
    y: n
});
var m = this._target;
this._target = this._pickTargetSlab(), m  !=  this._target  &&  (this._targetPaths = void 0), this._offset = {

    x: 0,
    y: 0
}
}
this.dirtyGraph()
}
}, {

key: "onMouseDown",
value: function(e, t, n) {

    if (2  ! ==   e.button) {

        if (this.target  &&  this._pos) {

            var i = f.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context);
            if (this._isDragging) {

                var a = this._constraintModelPosition([this._pos.x, this._pos.y]),
                r = a.x,
                o = a.y,
                s = new d.Vector2(r - this._originalPos.x, o - this._originalPos.y);
                this.cmd.onReceive("gizmo.PasteRooms", {

                    translation: s
                }), this._updateSnapHelper(), this._isDragging = !!this._isLockTarget
        } else {

        this._isDragging = !0, this._originalPos = new d.Vector2(i), this.updateBoxOffset();
        var l, u = [];
        this.target instanceof p.HSCore.Model.Floor ? u.push(this.target) : this.target instanceof p.HSCore.Model.Slab  &&  (l = this.target, u = Object.values(this.target.topFaces).filter((function(e) {

            return e instanceof p.HSCore.Model.Floor
        }))), u.length > 0  &&  this.cmd.onReceive("gizmo.CopyRooms", {

        rooms: u,
        slab: l
    })
}
this.dirtyGraph()
}
} else this.onESC()
}
}, {

key: "onESC",
value: function() {

    var e;
    null   == =  (e = this._snapHelper)  ||  void 0   == =  e  ||  e.hide(), this._isDragging  &&  !this._isLockTarget ? (this._target = void 0, this._isDragging = !1, this._offset = {

        x: 0,
        y: 0
    }, this.dirtyGraph()) : this.cmd.onReceive("gizmo.Complete", {
})
}
}, {

key: "onCleanup",
value: function() {

    C(t, "onCleanup", this, 3)([]), this._snapHelper.dispose(), updateMouseTips(), this._target = void 0, this._isDragging = !1, this._offset = {

        x: 0,
        y: 0
    }, this._PreviewPath  &&  this._PreviewPath.remove(), this._pickDimensions.forEach((function(e) {

    return e.dispose()
})), f.HSApp.App.getApp().hotkey.unregisterCmdHotkey("esc", this.cmd.type)
}
}, {

key: "getDiscrete",
value: function(e) {

    var t = [];
    return e.forEach((function(e) {

        var n = e.discrete();
        t = t.length > 0  &&  n[0].equals(t[t.length - 1]) ? t.concat(n.slice(1)) : t.concat(n)
    })), t.close = !0, t
}
}, {

key: "_pickTargetSlab",
value: function() {

    var e = this,
    t = void 0;
    if (this.target) {

        var n = this.target,
        i = (0, g.getSlabPath)(n),
        a = new HSMath.Polygon([new d.Loop(i.outer)].concat(i.holes.map((function(e) {

            return new d.Loop(e)
        }))));
    if (d.MathAlg.PositionJudge.ptToPolygon(this._pos, a)   == =  d.MathAlg.PtLoopPositonType.IN) return this.target
}
return this._layer.forEachFloorSlab((function(n) {

    if (e.target  ! ==   n  &&  !t) {

        var i = (0, g.getSlabPath)(n),
        a = new HSMath.Polygon([new d.Loop(i.outer)].concat(i.holes.map((function(e) {

            return new d.Loop(e)
        }))));
    d.MathAlg.PositionJudge.ptToPolygon(e._pos, a)   == =  d.MathAlg.PtLoopPositonType.IN  &&  (t = n)
}
})), t
}
}, {

key: "_getPathsSvg",
value: function(e) {

    return e.map(this._getPathSvg.bind(this)).join("")
}
}, {

key: "_getPathSvg",
value: function(e) {

    var t = this.canvas;
    if (e.length < 2) return "";
    var n = e.map(t.modelPointToCanvas.bind(t)).map((function(e) {

        return "".concat(e.x, ", ").concat(e.y)
    }));
return e.close ? "M".concat(n, "Z") : "M".concat(n)
}
}])
}(f.HSApp.View.SVG.Temp)
}
