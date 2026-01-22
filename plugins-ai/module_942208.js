/**
 * Module: module_942208
 * Original ID: 942208
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(416996)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(713688)),
p = a(n(690294)),
d = n(518193),
g = n(635589),
f = n(527821),
m = n(24454),
h = n(796005),
y = function(e, t) {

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

function v(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}

function _(e, t, n, a) {

    var o = (0, u.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var S = ["ew-resize",
    "nesw-resize",
    "ns-resize",
    "nwse-resize"],
b = 22.5;

function M(e, t) {

    return {

        x: (e.x + t.x) / 2,
        y: (e.y + t.y) / 2
    }
}
t.default = function(e) {

    function t(e, n, a) {

        var o;
        (0, r.default)(this, t),
        (o = v(this, t, [e, n, a]))._get2dViewData = function() {

            var e = d.HSApp.App.getApp().getActive2DView();
            if (e instanceof d.HSApp.View.Base.CanvasBase) {

                var t = e.displayList[o.entity.id];
                if (t instanceof d.HSApp.View.SVG.ParametricOpening  ||  t instanceof d.HSApp.View.SVG.Opening) return t.isInValid
            }
        return !1
    },
o.app = e.application;
var i = o.app.cmdManager;
o._cmdMgr = i,
o._isInVliad = !1,
o._mouseOverElement = null,
o._updateFixedSizeFactor(),
o._eventHooks = [],
o._visualElementByResponseElement = new Map,
o.signalHook.listen(a.signalFlagChanged, (function() {

    o.dirty = !0
})).listen(i.signalCommandStarted, o._onCommandRunning).listen(i.signalCommandResumed, o._onCommandRunning).listen(i.signalCommandSuspending, o._onCommandStopped).listen(i.signalCommandTerminated, o._onCommandStopped),
(o.entity.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  o.entity.getHost() instanceof g.HSCore.Model.NCustomizedParametricRoof)  &&  o.signalHook.listen(o.entity.signalHostChanged, o._onHostChanged);
var l = e.hscanvas;
return o.signalHook.listen(l.signalViewBoxChanged, o._onViewBoxChanged),
o.gripResponseStyle = {

    "stroke-width": 2,
    "fill-opacity": 1,
    fill: "#FFF",
    opacity: 0
},
o.gripStyle = {

    "stroke-width": 2,
    "fill-opacity": 1,
    fill: "#FFF",
    stroke: d.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_SELECTED,
    opacity: 1,
    "pointer-events": "none"
},
o
}
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "draw",
        value: function() {

            var e = this;
            _(t, "draw", this, 3)([]), this._isInVliad = this._get2dViewData();
            var n = this.entity;
            this.grips = [], this.gizmoCursors = [];
            var a = this.app.activeEnvironmentId   == =  HSFPConstants.Environment.Bom;
            if (n instanceof g.HSCore.Model.Window  &&  n.getHost() instanceof g.HSCore.Model.NCustomizedParametricRoof) this._drawRoofOpening(n), a  &&  this._hideGrips();
            else if (g.HSCore.Util.Content.isSwitchSocket(n)) this._drawSwithSocketGrip(n), a  &&  this._hideGrips();
            else if (n.instanceOf(HSConstants.ModelClass.NgCornerWindow)) n.instanceOf(HSConstants.ModelClass.NgBayWindow) ? (this._drawBayWindowGrip(n), a  &&  this._hideGrips()) : n.instanceOf(HSConstants.ModelClass.NgCornerFlatWindow) ? (this._drawCornerFlatWindowGrip(n), a  &&  this._hideGrips()) : n.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow) ? (this._drawPOrdinaryWindowGrip(n), a  &&  this._hideGrips()) : (this._drawCornerwindowGrip(n), a  &&  this._hideGrips());
            else if (n.instanceOf(HSConstants.ModelClass.ParametricOpening)) this._drawParametricOpening(n), a  &&  this._hideGrips();
            else {

                var o = !0;
                if (n instanceof g.HSCore.Model.PAssembly  ||  n instanceof g.HSCore.Model.DAssembly  ||  n instanceof g.HSCore.Model.DExtruding) g.HSCore.Util.Entity.getRootEntity(n).ID  ! ==   n.ID  &&  (o = !1);
                if (n instanceof g.HSCore.Model.NCustomizedParametricRoof) return;
                o  &&  this._drawContentGrip(n), this.hideContentSelectedBound() ? this._hideGrips() : this._showGrips(), this._memberBoundElements  &&  this._memberBoundElements.length > 0  &&  this._memberBoundElements[0].show()
            }
        this._gripResponseElements  &&  this._gripResponseElements.forEach((function(t, n) {

            var a = e.grips[n];
            if (a) {

                t.attr({

                    cx: a.x,
                    cy: a.y,
                    r: 7 * e._fixedSizeFactor,
                    "stroke-width": 2,
                    "vector-effect": "non-scaling-stroke"
                })
        }
}), this), this._gripElements  &&  this._gripElements.forEach((function(t, n) {

var a = e.grips[n];
if (a) {

    var o = t   == =  e._getVisualElement(e._mouseOverElement) ? 7 : 4;
    t.attr({

        cx: a.x,
        cy: a.y,
        r: o * e._fixedSizeFactor,
        "stroke-width": 2,
        "vector-effect": "non-scaling-stroke"
    })
}
}), this)
}
}, {

key: "_onViewBoxChanged",
value: function(e) {

    e  &&  !e.data.scaleChanged  ||  (this._updateFixedSizeFactor(), this.dirty = !0, this.hideContentSelectedBound() ? this._hideGrips() : this._showGrips(), this._memberBoundElements  &&  this._memberBoundElements.length > 0  &&  this._memberBoundElements[0].show())
}
}, {

key: "hideContentSelectedBound",
value: function() {

    if (this.app.activeEnvironmentId   == =  HSFPConstants.Environment.Bom) return !0;
    var e = this._cmdMgr;
    if (e.current  &&  (e.current.type   == =  HSFPConstants.CommandType.MoveContent  ||  e.current.type   == =  HSFPConstants.CommandType.AddProduct  ||  e.current.type   == =  HSFPConstants.CommandType.PlaceProduct  ||  e.current.type   == =  HSFPConstants.CommandType.PasteSequence)) return !0;
    var t = this.entity;
    if (t.contentType  &&  t.contentType.isTypeOf([HSCatalog.ContentTypeEnum.ext_opening, HSCatalog.ContentTypeEnum.Curtain, HSCatalog.ContentTypeEnum.Beam, HSCatalog.ContentTypeEnum.BackgroundWall, HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall, HSCatalog.ContentTypeEnum.BackgroundWallUnit])) return !1;
    var n = (0, m.getContentsSVGAttributes)([t])[0];
    if (!n) return !1;
    var a = n.width,
    o = n.height,
    i = this.context.getScaleFactor();
    return a * i < 20  ||  o * i < 20  ||  void 0
}
}, {

key: "_drawParametricOpening",
value: function(e) {

    var t, a = this,
    o = e.get2DViewData();
    if (!!(e.getHost() instanceof g.HSCore.Model.NCustomizedParametricRoof)  &&  this._gripsGroup) return this._gripsGroup.remove(), void(this._gripsGroup = void 0);
    var i = d.HSApp.View.SVG.Util.ModelPointToCanvas.bind(d.HSApp.View.SVG.Util),
    r = this.context,
    l = [];
    if (o  &&  (l = o.gripInfos  ||  []), 0  ! ==   l.length) {

        var s = l.map((function(e) {

            return i([e.point.x / 1e3, e.point.y / 1e3])
        }));
    this.grips = this.grips.concat(s);
    for (var c = e.get3DMatrix(), u = (new HSMath.Matrix4).fromArray(c.toArray()), p = l.map((function(e) {

        var t = e.dir.clone().vecTransform(u);
        return new HSMath.Vector2(t)
    })), f = [], m = 0; m < p.length; m++) {

    var h = Math.sign(p[m].x)  ||  1,
    y = 180 * new HSMath.Vector2(p[m].clone().normalize()).angle(new HSMath.Vector2(1 * h, 0)) / Math.PI;
    p[m].y * p[m].x < 0 ? f.push(180 - y) : f.push(y)
}
if (t = l.map((function(e) {

    return {

        EditFlag: e.refParam,
        Dir: e.dir,
        gripInfo: e
    }
})), this.element)
for (var v = 0; v < s.length; v++) {

    var C = this._calcuCursorIndex(f[v]),
    _ = S[C];
    this._gripResponseElements[v].attr({

        cursor: _
    });
var b = s[v];
this._gripResponseElements[v].center(b[0], b[1]), this._gripElements[v].center(b[0], b[1])
} else {

var M = r.group();
this._gripsGroup = M;
for (var P = [], x = [], w = 0, T = this.grips.length; w < T; w++) {

    var H = M.circle(8).center(this.grips[w][0], this.grips[w][1]).attr(this.gripResponseStyle);
    P.push(H);
    var k = this._calcuCursorIndex(f[w]),
    E = S[k];
    H.attr({

        cursor: E
    });
var R = M.circle(8).center(this.grips[w][0], this.grips[w][1]).attr(this.gripStyle);
x.push(R)
}
this._gripResponseElements = P, P.forEach((function(e) {

    return M.appendChild(e)
})), this._gripElements = x, x.forEach((function(e) {

return M.appendChild(e)
})), x.forEach((function(e, t) {

a._visualElementByResponseElement.set(P[t], e)
})), this._gizmoTypesByElements = [].concat(P.map((function(e, n) {

return [e, t[n]]
}))), this.element = [].concat(this._gripsGroup), this.element.forEach((function(e) {

return a.layer.appendChild(e)
}), this), this._bindParametricWindowCommand(), this._cmdMgr.current  &&  this._onCommandRunning()
}
if (this._gripsGroup) {

    var A = i(e);
    this._gripsGroup.attr({

        transform: (new n.g.SVG.Matrix).translate(A.x, A.y).rotate(e.rotation, 0, 0)
    })
}
}
}
}, {

key: "_drawCornerwindowGrip",
value: function(e) {

    var t = this,
    a = d.HSApp.View.SVG.Util.ModelPointToCanvas.bind(d.HSApp.View.SVG.Util),
    o = this.context,
    i = [],
    r = e,
    l = r.partsInfo.boundings.innerBound,
    s = a([l[0].x, l[0].y]),
    c = a([l[1].x, l[1].y]),
    u = a([l[2].x, l[2].y]),
    p = a([l[3].x, l[3].y]),
    f = a([l[4].x, l[4].y]),
    m = a([l[5].x, l[5].y]),
    h = s[0],
    y = s[1],
    v = {

        x: c[0],
        y: c[1]
    },
C = {

    x: u[0],
    y: u[1]
},
_ = {

    x: p[0],
    y: p[1]
},
b = {

    x: f[0],
    y: f[1]
},
P = {

    x: m[0],
    y: m[1]
},
x = M(_, b),
w = M(v, C),
T = M(_, C),
H = M(b, P),
k = new g.HSCore.Util.Math.Vec2(P.x - b.x, P.y - b.y);
k.normalize();
var E = new g.HSCore.Util.Math.Vec2(h - P.x, y - P.y);
E.normalize();
var R = new g.HSCore.Util.Math.Vec2(v.x - h, v.y - y);
R.normalize();
var A = new g.HSCore.Util.Math.Vec2(C.x - v.x, C.y - v.y);
A.normalize(), this.grips = this.grips.concat([x, w, T, H]);
var I = [g.HSCore.Util.Math.getLineAngle(b, _), g.HSCore.Util.Math.getLineAngle(v, C), g.HSCore.Util.Math.getLineAngle(_, C), g.HSCore.Util.Math.getLineAngle(b, P)];
if (i = i.concat([{

        EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideA,
        Dir: k
    }, {

    EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideC,
    Dir: R
}, {

EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideD,
Dir: A
}, {

EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideB,
Dir: E
}]), !this.element) {

var z = o.group();
this._gripsGroup = z;
for (var O = [], F = [], B = 0, D = this.grips.length; B < D; B++) {

    var N = o.circle(8).center(this.grips[B].x, this.grips[B].y).attr(this.gripResponseStyle);
    O.push(N);
    var L = S[this._calculateCursorIndex(I[B])];
    N.attr({

        cursor: L
    });
var U = o.circle(8).center(this.grips[B].x, this.grips[B].y).attr(this.gripStyle);
F.push(U)
}
this._gripResponseElements = O, O.forEach((function(e) {

    return z.appendChild(e)
})), this._gripElements = F, F.forEach((function(e) {

return z.appendChild(e)
})), F.forEach((function(e, n) {

t._visualElementByResponseElement.set(O[n], e)
}), this), this._gizmoTypesByElements = [].concat(O.map((function(e, t) {

return [e, i[t]]
}))), this.element = [].concat(this._gripsGroup), this.element.forEach((function(e) {

return t.layer.appendChild(e)
}), this), this._bindCornerWindowCommand(), this._cmdMgr.current  &&  this._onCommandRunning()
}
if (this._gripsGroup)
if (r.getHost()) this._gripsGroup.attr({

    transform: new n.g.SVG.Matrix
});
else {

    var V = a(r);
    this._gripsGroup.attr({

        transform: (new n.g.SVG.Matrix).translate(V.x, V.y)
    })
}
}
}, {

key: "_drawBayWindowGrip",
value: function(e) {

    var t = this,
    a = d.HSApp.View.SVG.Util.ModelPointToCanvas.bind(d.HSApp.View.SVG.Util),
    o = this.context,
    i = [],
    r = e.partsInfo.boundings.innerBound,
    l = a([r[1].x, r[1].y]),
    s = a([r[2].x, r[2].y]),
    c = a([r[3].x, r[3].y]),
    u = a([r[4].x, r[4].y]),
    p = {

        x: l[0],
        y: l[1]
    },
f = {

    x: s[0],
    y: s[1]
},
m = {

    x: c[0],
    y: c[1]
},
h = {

    x: u[0],
    y: u[1]
},
y = M(p, f),
v = M(m, f),
C = M(m, h),
_ = new g.HSCore.Util.Math.Vec2(p.x - h.x, p.y - h.y);
_.normalize();
var b = new g.HSCore.Util.Math.Vec2(f.x - p.x, f.y - p.y);
b.normalize();
var P = new g.HSCore.Util.Math.Vec2(h.x - p.x, h.y - p.y);
P.normalize(), this.grips = this.grips.concat([C, y, v]);
var x = [g.HSCore.Util.Math.getLineAngle(h, m), g.HSCore.Util.Math.getLineAngle(p, f), g.HSCore.Util.Math.getLineAngle(m, f)];
if (i = i.concat([{

        EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideA,
        Dir: _
    }, {

    EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideC,
    Dir: P
}, {

EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideB,
Dir: b
}]), !this.element) {

var w = o.group();
this._gripsGroup = w;
for (var T = [], H = [], k = 0, E = this.grips.length; k < E; k++) {

    var R = o.circle(8).center(this.grips[k].x, this.grips[k].y).attr(this.gripResponseStyle);
    T.push(R);
    var A = S[this._calculateCursorIndex(x[k])];
    R.attr({

        cursor: A
    });
var I = o.circle(8).center(this.grips[k].x, this.grips[k].y).attr(this.gripStyle);
H.push(I)
}
this._gripResponseElements = T, T.forEach((function(e) {

    return w.appendChild(e)
})), this._gripElements = H, H.forEach((function(e) {

return w.appendChild(e)
})), H.forEach((function(e, n) {

t._visualElementByResponseElement.set(T[n], e)
})), this._gizmoTypesByElements = [].concat(T.map((function(e, t) {

return [e, i[t]]
}))), this.element = [].concat(this._gripsGroup), this.element.forEach((function(e) {

return t.layer.appendChild(e)
}), this), this._bindCornerWindowCommand(), this._cmdMgr.current  &&  this._onCommandRunning()
}
if (this._gripsGroup) {

    var z = a(e);
    this._gripsGroup.attr({

        transform: (new n.g.SVG.Matrix).translate(z.x, z.y)
    })
}
}
}, {

key: "_drawCornerFlatWindowGrip",
value: function(e) {

    var t = this,
    a = d.HSApp.View.SVG.Util.ModelPointToCanvas.bind(d.HSApp.View.SVG.Util),
    o = this.context,
    i = [],
    r = e.partsInfo.boundings.outline,
    l = a([r[0].x, r[0].y]),
    s = a([r[1].x, r[1].y]),
    c = a([r[2].x, r[2].y]),
    u = a([r[4].x, r[4].y]),
    p = a([r[5].x, r[5].y]),
    f = l[0],
    m = l[1],
    h = {

        x: s[0],
        y: s[1]
    },
y = {

    x: c[0],
    y: c[1]
},
v = {

    x: u[0],
    y: u[1]
},
C = {

    x: p[0],
    y: p[1]
},
_ = M(h, y),
b = M(v, C),
P = new g.HSCore.Util.Math.Vec2(f - C.x, m - C.y);
P.normalize();
var x = new g.HSCore.Util.Math.Vec2(h.x - f, h.y - m);
x.normalize(), new g.HSCore.Util.Math.Vec2(y.x - h.x, y.y - h.y).normalize(), this.grips = this.grips.concat([_, b]);
var w = [g.HSCore.Util.Math.getLineAngle(h, y), g.HSCore.Util.Math.getLineAngle(v, C)];
if (i = i.concat([{

        EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideC,
        Dir: x
    }, {

    EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideB,
    Dir: P
}]), !this.element) {

var T = o.group();
this._gripsGroup = T;
for (var H = [], k = [], E = 0, R = this.grips.length; E < R; E++) {

    var A = o.circle(8).center(this.grips[E].x, this.grips[E].y).attr(this.gripResponseStyle);
    H.push(A);
    var I = S[this._calculateCursorIndex(w[E])];
    A.attr({

        cursor: I
    });
var z = o.circle(8).center(this.grips[E].x, this.grips[E].y).attr(this.gripStyle);
k.push(z)
}
this._gripResponseElements = H, H.forEach((function(e) {

    return T.appendChild(e)
})), this._gripElements = k, k.forEach((function(e) {

return T.appendChild(e)
})), k.forEach((function(e, n) {

t._visualElementByResponseElement.set(H[n], e)
}), this), this._gizmoTypesByElements = [].concat(H.map((function(e, t) {

return [e, i[t]]
}))), this.element = [].concat(this._gripsGroup), this.element.forEach((function(e) {

return t.layer.appendChild(e)
}), this), this._bindCornerWindowCommand(), this._cmdMgr.current  &&  this._onCommandRunning()
}
if (this._gripsGroup)
if (e.getHost()) this._gripsGroup.attr({

    transform: new n.g.SVG.Matrix
});
else {

    var O = a(e);
    this._gripsGroup.attr({

        transform: (new n.g.SVG.Matrix).translate(O.x, O.y)
    })
}
}
}, {

key: "_drawPOrdinaryWindowGrip",
value: function(e) {

    var t = this,
    a = d.HSApp.View.SVG.Util.ModelPointToCanvas.bind(d.HSApp.View.SVG.Util),
    o = this.context,
    i = [],
    r = e.partsInfo.boundings.innerPoints,
    l = e.partsInfo.boundings.outerPoints,
    s = a([r[1].x, r[1].y]),
    c = a([l[1].x, l[1].y]),
    u = a([l[0].x, l[0].y]),
    p = a([r[0].x, r[0].y]),
    f = {

        x: s[0],
        y: s[1]
    },
m = {

    x: c[0],
    y: c[1]
},
h = {

    x: u[0],
    y: u[1]
},
y = {

    x: p[0],
    y: p[1]
},
v = M(f, m),
C = M(h, y),
_ = new g.HSCore.Util.Math.Vec2(f.x - y.x, f.y - y.y);
_.normalize();
var b = new g.HSCore.Util.Math.Vec2(y.x - f.x, y.y - f.y);
b.normalize(), this.grips = this.grips.concat([C, v]);
var P = [g.HSCore.Util.Math.getLineAngle(y, h), g.HSCore.Util.Math.getLineAngle(f, m)];
if (i = i.concat([{

        EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideA,
        Dir: _
    }, {

    EditFlag: g.HSCore.Model.CornerWindowParamsEnum.sideC,
    Dir: b
}]), !this.element) {

var x = o.group();
this._gripsGroup = x;
for (var w = [], T = [], H = 0, k = this.grips.length; H < k; H++) {

    var E = o.circle(8).center(this.grips[H].x, this.grips[H].y).attr(this.gripResponseStyle);
    w.push(E);
    var R = S[this._calculateCursorIndex(P[H])];
    E.attr({

        cursor: R
    });
var A = o.circle(8).center(this.grips[H].x, this.grips[H].y).attr(this.gripStyle);
T.push(A)
}
this._gripResponseElements = w, w.forEach((function(e) {

    return x.appendChild(e)
})), this._gripElements = T, T.forEach((function(e) {

return x.appendChild(e)
})), T.forEach((function(e, n) {

t._visualElementByResponseElement.set(w[n], e)
}), this), this._gizmoTypesByElements = [].concat(w.map((function(e, t) {

return [e, i[t]]
}))), this.element = [].concat(this._gripsGroup), this.element.forEach((function(e) {

return t.layer.appendChild(e)
}), this), this._bindCornerWindowCommand(), this._cmdMgr.current  &&  this._onCommandRunning()
}
if (this._gripsGroup) {

    var I = a(e);
    this._gripsGroup.attr({

        transform: (new n.g.SVG.Matrix).translate(I.x, I.y)
    })
}
}
}, {

key: "_calcuCursorIndex",
value: function(e) {

    var t = Math.round(e),
    n = 0;
    return GeLib.MathUtils.largerOrEqual(t, 0)  &&  GeLib.MathUtils.smallerOrEqual(t, 25)  ||  GeLib.MathUtils.largerOrEqual(t, 155)  &&  GeLib.MathUtils.smallerOrEqual(t, 180) ? n = 0 : GeLib.MathUtils.largerOrEqual(t, 75)  &&  GeLib.MathUtils.smallerOrEqual(t, 105) ? n = 2 : GeLib.MathUtils.larger(t, 25)  &&  GeLib.MathUtils.smaller(t, 75) ? n = 1 : GeLib.MathUtils.larger(t, GeLib.MathUtils.smaller(t, 155))  &&  (n = 3), n
}
}, {

key: "_calculateCursorIndex",
value: function(e) {

    e = Math.floor((e + b) / 45);
    var t = 0;
    return GeLib.MathUtils.largerOrEqual(b, e)  ||  GeLib.MathUtils.largerOrEqual(e, 337.5)  ||  GeLib.MathUtils.largerOrEqual(b, Math.abs(e - 180)) ? t = 2 : GeLib.MathUtils.largerOrEqual(e, b)  &&  GeLib.MathUtils.largerOrEqual(67.5, e)  ||  GeLib.MathUtils.largerOrEqual(e, 202.5)  &&  GeLib.MathUtils.largerOrEqual(247.5, e) ? t = 1 : (GeLib.MathUtils.largerOrEqual(e, 112.5)  &&  GeLib.MathUtils.largerOrEqual(157.5, e)  ||  GeLib.MathUtils.largerOrEqual(e, 292.5)  &&  GeLib.MathUtils.largerOrEqual(337.5, e))  &&  (t = 3), t
}
}, {

key: "_drawSwithSocketGrip",
value: function(e) {

    var t = this,
    a = this.context,
    o = d.HSApp.View.SVG.Util.buildSwitchSocketBound(e),
    i = o.contentBound,
    r = o.wholeBound,
    l = [],
    s = [r],
    c = i.width / 2,
    u = i.height / 2,
    p = {

        x: i.left + c,
        y: i.top + u
    },
g = {

    x: -c,
    y: -u
},
m = {

    x: c,
    y: -u
},
h = {

    x: -c,
    y: u
},
y = {

    x: c,
    y: u
};
if (e.isScalable)
if ((0, f.isYSizeFixed)(e)) {

    var v = M(g, h),
    C = M(m, y);
    this.grips = this.grips.concat([v, C]), l = l.concat([{

            x: -1,
            y: 0
        }, {

        x: 1,
        y: 0
    }]), this.gizmoCursors = this.gizmoCursors.concat([0, 0])
} else {

var _ = M(g, h),
P = M(m, y),
x = M(g, m),
w = M(h, y);
this.grips = this.grips.concat([g, m, h, y, _, P, x, w]), l = l.concat([{

        x: -1,
        y: 1
    }, {

    x: 1,
    y: 1
}, {

x: -1,
y: -1
}, {

x: 1,
y: -1
}, {

x: -1,
y: 0
}, {

x: 1,
y: 0
}, {

x: 0,
y: 1
}, {

x: 0,
y: -1
}]), this.gizmoCursors = this.gizmoCursors.concat([3, 1, 1, 3, 0, 0, 2, 2])
}
if (!this.element) {

    this._memberBoundElements = s.map((function(e) {

        return a.rect(e.width, e.height).move(e.left, e.top).attr({

            "stroke-width": 2,
            "fill-opacity": 1,
            "pointer-events": "none",
            "vector-effect": "non-scaling-stroke"
        })
}));
var T = a.group();
this._gripsGroup = T;
var H = this.grips.map((function(e) {

    return a.circle(8).center(e.x, e.y).attr(t.gripResponseStyle)
}));
this._gripResponseElements = H, H.forEach((function(e) {

    return T.appendChild(e)
}));
var k = this.grips.map((function(e) {

    return a.circle(8).center(e.x, e.y).attr(t.gripStyle)
}));
this._gripElements = k, k.forEach((function(e) {

    return T.appendChild(e)
})), k.forEach((function(e, n) {

t._visualElementByResponseElement.set(H[n], e)
})), this._gizmoTypesByElements = [].concat(H.map((function(e, t) {

return [e, l[t]]
}))), this._resizableElements = [].concat(H), this.element = [].concat(this._memberBoundElements).concat(this._gripsGroup), this.element.forEach((function(e) {

return t.layer.appendChild(e)
})), this._bindCommand(), this._cmdMgr.current  &&  this._onCommandRunning()
}
var E = this._getStroke(),
R = d.HSApp.View.SVG.Util.ModelPointToCanvas(e);
this._memberBoundElements.forEach((function(e, t) {

    var a = s[t];
    e.attr({

        x: a.left,
        y: a.top,
        width: a.width,
        height: a.height,
        stroke: E
    }), e.attr({

    transform: (new n.g.SVG.Matrix).rotate(a.rotation, R.x, R.y)
})
})), this._gripsGroup.attr({

transform: (new n.g.SVG.Matrix).translate(p.x, p.y).rotate(e.rotation, 0, 0)
}), this._resizableElements.forEach((function(n, a) {

var o = t.gizmoCursors[a];
if (void 0  ! ==   o) {

    o  +=  Math.floor((-e.rotation + b) / 45), (o %= 4) < 0  &&  (o  +=  4);
    var i = S[o];
    n.attr({

        cursor: i
    })
}
}))
}
}, {

key: "_isHostWallArc",
value: function(e) {

    if (e instanceof g.HSCore.Model.Opening) {

        var t = e.getHost();
        if (t instanceof g.HSCore.Model.Wall  &&  t.isArcWall()) return !0
    }
return !1
}
}, {

key: "_drawContentGrip",
value: function(e) {

    var t = this,
    a = this.context,
    o = [],
    i = (0, m.getContentsSVGAttributes)([e]);
    (e instanceof g.HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof g.HSCore.Model.NCPBackgroundWallUnit)  &&  d.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall  &&  (i = [d.HSApp.View.SVG.Util.buildSVGBackgroundWallBound(e)]);
    var r = i[0];
    if (r) {

        var l, s = r.width / 2,
        c = r.height / 2,
        u = {

            x: r.left + s,
            y: r.top + c
        },
    p = r.rotation,
    y = {

        x: -s,
        y: -c
    },
v = {

    x: s,
    y: -c
},
C = {

    x: -s,
    y: c
},
_ = {

    x: s,
    y: c
};
if (this._isCustomizationProduct(e)  &&  this._couldCustomizationResizeable(e))
if (null  ! ==   (l = e.customizationContentType)  &&  void 0  ! ==   l  &&  l.includes(h.CustomizationContentType.RoomDoor)) {

    var P = M(y, C),
    x = M(v, _);
    this.grips = this.grips.concat([P, x]), o = o.concat([{

            x: -1,
            y: 0
        }, {

        x: 1,
        y: 0
    }]), this.gizmoCursors = this.gizmoCursors.concat([0, 0])
} else {

var w = M(y, C),
T = M(v, _),
H = M(y, v),
k = M(C, _);
this.grips = this.grips.concat([w, T, H, k]), o = o.concat([{

        x: -1,
        y: 0
    }, {

    x: 1,
    y: 0
}, {

x: 0,
y: 1
}, {

x: 0,
y: -1
}]), this.gizmoCursors = this.gizmoCursors.concat([0, 0, 2, 2])
}
else if (e.isScalable  &&  !(this._isHostWallArc(e)  ||  (e instanceof g.HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof g.HSCore.Model.NCPBackgroundWallUnit)  &&  d.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall))
if ((0, f.isYSizeFixed)(e)) {

    var E = M(y, C),
    R = M(v, _);
    this.grips = this.grips.concat([E, R]), o = o.concat([{

            x: -1,
            y: 0
        }, {

        x: 1,
        y: 0
    }]), this.gizmoCursors = this.gizmoCursors.concat([0, 0])
} else if (e instanceof g.HSCore.Model.NCustomizedCircleColumn  ||  e instanceof g.HSCore.Model.NCustomizedOutlet) this.grips = this.grips.concat([y, v, C, _]), o = o.concat([{

    x: -1,
    y: 1
}, {

x: 1,
y: 1
}, {

x: -1,
y: -1
}, {

x: 1,
y: -1
}]), this.gizmoCursors = this.gizmoCursors.concat([3, 1, 1, 3]);
else {

    var A = M(y, C),
    I = M(v, _),
    z = M(y, v),
    O = M(C, _);
    this.grips = this.grips.concat([y, v, C, _, A, I, z, O]), o = o.concat([{

            x: -1,
            y: 1
        }, {

        x: 1,
        y: 1
    }, {

    x: -1,
    y: -1
}, {

x: 1,
y: -1
}, {

x: -1,
y: 0
}, {

x: 1,
y: 0
}, {

x: 0,
y: 1
}, {

x: 0,
y: -1
}]), this.gizmoCursors = this.gizmoCursors.concat([3, 1, 1, 3, 0, 0, 2, 2])
}
if (!this.element) {

    this._memberBoundElements = i.map((function(e) {

        return a.rect(e.width, e.height).move(e.left, e.top).attr({

            "stroke-width": 2,
            "fill-opacity": 1,
            "pointer-events": "none",
            "vector-effect": "non-scaling-stroke"
        })
}));
var F = a.group();
this._gripsGroup = F;
var B = [];
this._isHostWallArc(e)  ||  (B = this.grips.map((function(e) {

    return a.circle(8).center(e.x, e.y).attr(t.gripResponseStyle)
}))), this._gripResponseElements = B, B.forEach((function(e) {

return F.appendChild(e)
}));
var D = this.grips.map((function(e) {

    return a.circle(8).center(e.x, e.y).attr(t.gripStyle)
}));
this._gripElements = D, D.forEach((function(e) {

    return F.appendChild(e)
})), D.forEach((function(e, n) {

t._visualElementByResponseElement.set(B[n], e)
})), this._gizmoTypesByElements = [].concat(B.map((function(e, t) {

return [e, o[t]]
}))), this._resizableElements = [].concat(B), this.element = [].concat(this._memberBoundElements).concat(this._gripsGroup), this.element.forEach((function(e) {

return t.layer.appendChild(e)
})), this._bindCommand(), this._cmdMgr.current  &&  this._onCommandRunning()
}
var N = this._getStroke();
this._memberBoundElements.forEach((function(e, t) {

    var a = i[t];
    e.attr({

        x: a.left,
        y: a.top,
        width: a.width,
        height: a.height,
        stroke: N
    });
var o = a.left + a.width,
r = a.top + a.height,
l = (a.left + o) / 2,
s = (a.top + r) / 2;
e.attr({

    transform: (new n.g.SVG.Matrix).rotate(a.rotation, l, s)
})
})), this._gripsGroup.attr({

transform: (new n.g.SVG.Matrix).translate(u.x, u.y).rotate(p, 0, 0)
}), this._resizableElements.forEach((function(e, n) {

var a = t.gizmoCursors[n];
if (void 0  ! ==   a) {

    a  +=  Math.floor((-p + b) / 45), (a %= 4) < 0  &&  (a  +=  4);
    var o = S[a];
    e.attr({

        cursor: o
    })
}
}))
}
}
}, {

key: "_drawRoofOpening",
value: function(e) {

    var t = this,
    n = this.context,
    a = [],
    o = e.getFrontOutlinePointsInWorld();
    if (o  &&  4   == =  o.length) {

        var i = new y.Loop(o);
        if (i.isValid()) {

            if (e.isScalable) {

                var r = d.HSApp.Util.SvgUtil.toSvgPoint(o[3]),
                l = d.HSApp.Util.SvgUtil.toSvgPoint(o[2]),
                s = d.HSApp.Util.SvgUtil.toSvgPoint(o[0]),
                c = d.HSApp.Util.SvgUtil.toSvgPoint(o[1]),
                u = M(r, s),
                p = M(l, c),
                g = M(r, l),
                f = M(s, c);
                this.grips = this.grips.concat([u, p, g, f]), a = a.concat([{

                        x: -1,
                        y: 0
                    }, {

                    x: 1,
                    y: 0
                }, {

                x: 0,
                y: 1
            }, {

            x: 0,
            y: -1
        }]), this.gizmoCursors = this.gizmoCursors.concat([0, 0, 2, 2])
}
if (this.element) {

    this._memberBoundElements.length > 0  &&  this._memberBoundElements.forEach((function(e) {

        return e.remove()
    })), this._memberBoundElements.length = 0, this.element.length = 0;
var m = d.HSApp.Util.SvgUtil.toSvgPath(i.getAllCurves()),
h = n.path(m),
v = this._getStroke();
h.attr({

    "stroke-width": 2,
    "fill-opacity": 1,
    "pointer-events": "none",
    "vector-effect": "non-scaling-stroke",
    stroke: v
}), this._memberBoundElements = [h], this.element = [].concat(this._memberBoundElements), this._gripsGroup  &&  (this.element = this.element.concat(this._gripsGroup)), this.element.forEach((function(e) {

return t.layer.appendChild(e)
})), this._cmdMgr.current  &&  this._onCommandRunning()
} else {

var C = d.HSApp.Util.SvgUtil.toSvgPath(i.getAllCurves()),
_ = n.path(C),
S = this._getStroke();
_.attr({

    "stroke-width": 2,
    "fill-opacity": 1,
    "pointer-events": "none",
    "vector-effect": "non-scaling-stroke",
    stroke: S
}), this._memberBoundElements = [_], this.element = [].concat(this._memberBoundElements), this.element.forEach((function(e) {

return t.layer.appendChild(e)
})), this._cmdMgr.current  &&  this._onCommandRunning()
}
}
}
}
}, {

key: "_isCustomizationProduct",
value: function(e) {

    return e.instanceOf(HSConstants.ModelClass.DAssembly)  ||  e.instanceOf(HSConstants.ModelClass.DContent)
}
}, {

key: "_couldCustomizationResizeable",
value: function(e) {

    var t = e.customizationContentType;
    return !["func_HorizontalBoard", "func_VerticalBoard", "func_Drawer", "func_ClothesRail", "func_Unkown", "SlidingDoor", "SideHungDoor", "topLine", "skirting", "lightLine"].some((function(e) {

        return t.includes(e)
    }))
}
}, {

key: "onCleanup",
value: function() {

    this._eventHooks.forEach((function(e) {

        e.dispose()
    })), this._eventHooks.length = 0, this.signalHook.unlistenAll(), this.signalHook.dispose(), this.signalHook = void 0, this._cleanUpElements(this.element), _(t, "onCleanup", this, 3)([])
}
}, {

key: "_buildSVGLine",
value: function(e, t) {

    return "M".concat(e.x, " ").concat(e.y, " L").concat(t.x, " ").concat(t.y)
}
}, {

key: "_getStroke",
value: function() {

    if (this.entity.isFlagOn(g.HSCore.Model.ContentFlagEnum.replace)) return d.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_HIGHLIGHT_REPLACE;
    if (this._isInVliad) return d.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_INVALID;
    if (this.entity instanceof g.HSCore.Model.NCPBackgroundWallBase  &&  this.entity.isCollision()) return d.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_INVALID;
    if (this.entity instanceof g.HSCore.Model.NCPBackgroundWallBase) {

        var e = this.entity,
        t = {

            W: 1e3 * e.XSize,
            H: 1e3 * e.ZSize,
            D: 1e3 * e.YSize
        },
    n = !e.isSizeInRange(t);
    if (!d.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")  &&  n) return d.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_INVALID
}
return d.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_SELECTED
}
}, {

key: "_cleanUpElements",
value: function(e) {

    if (e)
    for (var t = this.layer, n = 0; n < e.length; n++) t.removeChild(e[n]), e[n].remove(), e[n] = void 0
}
}, {

key: "_onCommandRunning",
value: function() {
}
}, {

key: "_onCommandStopped",
value: function(e) {

    this._disposed  ||  (this.hideContentSelectedBound()  ||  this._showGrips(), e  &&  e.data  &&  e.data.cmd  &&  e.data.cmd.type   == =  HSFPConstants.CommandType.ResizeContent  &&  (this._mouseOverDraggingElement  ||  this._draggingElement  &&  this._getVisualElement(this._draggingElement).attr({

        r: 4 * this._fixedSizeFactor
    }), this._mouseOverDraggingElement = !1, this._draggingElement = null, this.context.cursorStatus.releaseStatus()))
}
}, {

key: "_onHostChanged",
value: function() {

    this.element  &&  (this._cleanUpElements(this.element), this.element = null)
}
}, {

key: "_hideGrips",
value: function() {

    var e = this;
    if (this._gripElements) {

        var t = this._getVisualElement(this._draggingElement);
        this._gripElements.filter((function(e) {

            return e  ! ==   t
        })).concat(this._gripResponseElements.filter((function(t) {

        return t  ! ==   e._draggingElement
    }))).forEach((function(e) {

    return e.hide()
}))
}
}
}, {

key: "_getVisualElement",
value: function(e) {

    return this._visualElementByResponseElement.get(e)
}
}, {

key: "_showGrips",
value: function() {

    this._gripElements  &&  (this._isHostWallArc(this.entity)  ||  this._gripElements.concat(this._gripResponseElements).forEach((function(e) {

        return e.show()
    })))
}
}, {

key: "_updateFixedSizeFactor",
value: function() {

    this._fixedSizeFactor = 1 / this.context.getScaleFactor()
}
}, {

key: "_bindCommand",
value: function() {

    var e = this;
    if (this.entity.isScalable  ||  this._isCustomizationProduct(this.entity)) {

        var t = this.context,
        n = this._cmdMgr;
        t.application;
        this._draggingElement = null, this._mouseOverDraggingElement = !1, this._eventHooks = [].concat(this._gizmoTypesByElements.map((function(a) {

            var o = (0, i.default)(a, 2),
            r = o[0],
            l = o[1];
            if (l) {

                var s = new d.HSApp.View.SVG.Events.Hook(r, void 0, e.context);
                return s.drag((function(t, a) {

                    var o = n.current;
                    if (o  &&  o.type   == =  HSFPConstants.CommandType.ResizeContent) {

                        var i = d.HSApp.View.SVG.Util.ScreenVectorToModel([t, a], e.context);
                        n.receive("dragmove", {

                            offset: i
                        })
                }
        }), (function() {

        if (!n.current) {

            var a = d.HSApp.PaintPluginHelper.Util.MixPaintUtil;
            a  &&  !a.disconnectFaceGroupWithPrompt([e.entity])  &&  function() {

                e._draggingElement = r, e._mouseOverDraggingElement = !0;
                var a, o = e.entity;
                (a = o instanceof g.HSCore.Model.NCustomizedStructure  ||  g.HSCore.Util.Content.isSlabOpening(o) ? n.createCommand(HSFPConstants.CommandType.ResizeStructure, [o, l]) : o instanceof g.HSCore.Model.NCustomizedBeam ? n.createCommand(HSFPConstants.CommandType.ResizeBeam, [o, l]) : e._isCustomizationProduct(o) ? n.createCommand(HSFPConstants.CommandType.ResizeCustomizationProduct, [o, HSFPConstants.View.SVG, l]) : n.createCommand(HSFPConstants.CommandType.ResizeContent, [o, (0, f.getResizeRequestType)(o), void 0, l]))  &&  n.execute(a);
                var i = r.attr("cursor");
                t.cursorStatus.holdingStatus("cursor: ".concat(i, ";
                "))
            }()
    }
}), (function() {
})), s
}
})).filter((function(e) {

return e
}))).concat(this._gripResponseElements.map((function(t) {

var n = new d.HSApp.View.SVG.Events.Hook(t, void 0, e.context, !0);
return n.mouseover((function() {

    e._draggingElement  ! ==   t ? (e._mouseOverElement = t, e._getVisualElement(t).attr({

        r: 7 * e._fixedSizeFactor
    })) : e._mouseOverDraggingElement = !0
})).mouseout((function() {

e._draggingElement  ! ==   t ? (e._mouseOverElement = null, e._getVisualElement(t).attr({

    r: 4 * e._fixedSizeFactor
})) : e._mouseOverDraggingElement = !1
})), n
})))
}
}
}, {

key: "_bindCornerWindowCommand",
value: function() {

    var e = this;
    if (this.entity.instanceOf(HSConstants.ModelClass.NgCornerWindow)) {

        var t = this.context,
        n = this._cmdMgr;
        this._draggingElement = null, this._mouseOverDraggingElement = !1, this._eventHooks = [].concat(this._gizmoTypesByElements.map((function(a) {

            var o = (0, i.default)(a, 2),
            r = o[0],
            l = o[1];
            if (l) {

                var s = new d.HSApp.View.SVG.Events.Hook(r, void 0, e.context, !0);
                return s.drag((function(t, a) {

                    var o = n.current;
                    if (o  &&  o.type   == =  HSFPConstants.CommandType.EditCornerWindow) {

                        var i = d.HSApp.View.SVG.Util.ScreenVectorToModel([t, dy], e.context);
                        n.receive("dragmove", {

                            offset: i
                        })
                }
        }), (function() {

        n.current  &&  n.complete(), e.entity.needUpdate = !1, e._draggingElement = r, e._mouseOverDraggingElement = !0;
        var a = n.createCommand(HSFPConstants.CommandType.EditCornerWindow, [e.entity, {
            }, !1, l]);
    n.execute(a);
    var o = r.attr("cursor");
    t.cursorStatus.holdingStatus("cursor: ".concat(o, ";
    "))
}), (function() {

var a = n.current;
a  &&  a.type   == =  HSFPConstants.CommandType.EditCornerWindow  &&  (e.entity.needUpdate = !0, n.receive("dragend"), e._mouseOverDraggingElement  ||  e._getVisualElement(e._draggingElement).attr({

    r: 4 * e._fixedSizeFactor
}), e._mouseOverDraggingElement = !1, e._draggingElement = null, t.cursorStatus.releaseStatus())
})), s
}
})).filter((function(e) {

return e
}))).concat(this._gripResponseElements.map((function(t) {

var n = new d.HSApp.View.SVG.Events.Hook(t, void 0, e.context, !0);
return n.mouseover((function() {

    e._draggingElement  ! ==   t ? (e._mouseOverElement = t, e._getVisualElement(t).attr({

        r: 7 * e._fixedSizeFactor
    })) : e._mouseOverDraggingElement = !0
})).mouseout((function() {

e._draggingElement  ! ==   t ? (e._mouseOverElement = null, e._getVisualElement(t).attr({

    r: 4 * e._fixedSizeFactor
})) : e._mouseOverDraggingElement = !1
})), n
})))
}
}
}, {

key: "_bindParametricWindowCommand",
value: function() {

    var e = this;
    if (this.entity.instanceOf(HSConstants.ModelClass.ParametricOpening)) {

        var t = this.context,
        n = this._cmdMgr;
        this._draggingElement = null, this._mouseOverDraggingElement = !1, this._eventHooks = [].concat(this._gizmoTypesByElements.map((function(a, o) {

            e.grips[o];
            var r = (0, i.default)(a, 2),
            l = r[0],
            s = r[1];
            if (s) {

                var c = new d.HSApp.View.SVG.Events.Hook(l, void 0, e.context, !0);
                return c.drag((function(e, a, o, i, r) {

                    var l = n.current;
                    if (l  &&  l.type   == =  HSFPConstants.CommandType.EditParametricOpening  &&  (0  ! ==   e  ||  0  ! ==   a)) {

                        var c = d.HSApp.View.SVG.Util.ScreenPointToModel([r.x, r.y], t);
                        n.receive("dragMove", {

                            mousePos: c,
                            gizmoType: s
                        })
                }
        }), (function(a, o, i) {

        if (n.current  &&  n.complete(), e.entity.isFlagOn(g.HSCore.Model.EntityFlagEnum.freezed)) LiveHint.show(ResourceManager.getString("livehint_cannot_move_content"), 5e3, null, {

            canclose: !0
        });
    else {

        e.entity.needUpdate = !1, e._draggingElement = l, e._mouseOverDraggingElement = !0;
        var r = d.HSApp.View.SVG.Util.ScreenPointToModel([i.x, i.y], t),
        c = n.createCommand(HSFPConstants.CommandType.EditParametricOpening, [e.entity, {

                startPos: r,
                gizmoType: s
            }, s]);
    n.execute(c);
    var u = l.attr("cursor");
    t.cursorStatus.holdingStatus("cursor: ".concat(u, ";
    "))
}
}), (function(a) {

var o = n.current;
if (o  &&  o.type   == =  HSFPConstants.CommandType.EditParametricOpening) {

    var i = d.HSApp.View.SVG.Util.ScreenPointToModel([a.x, a.y], t);
    e.entity.needUpdate = !0, n.receive("dragEnd", {

        mousePos: i
    }), e._mouseOverDraggingElement  ||  e._getVisualElement(e._draggingElement).attr({

    r: 4 * e._fixedSizeFactor
}), e._mouseOverDraggingElement = !1, e._draggingElement = null, t.cursorStatus.releaseStatus()
}
})), c
}
})).filter((function(e) {

return e
}))).concat(this._gripResponseElements.map((function(t) {

var n = new d.HSApp.View.SVG.Events.Hook(t, void 0, e.context, !0);
return n.mouseover((function() {

    e._draggingElement  ! ==   t ? (e._mouseOverElement = t, e._getVisualElement(t).attr({

        r: 7 * e._fixedSizeFactor
    })) : e._mouseOverDraggingElement = !0
})).mouseout((function() {

e._draggingElement  ! ==   t ? (e._mouseOverElement = null, e._getVisualElement(t).attr({

    r: 4 * e._fixedSizeFactor
})) : e._mouseOverDraggingElement = !1
})), n
})))
}
}
}])
}(d.HSApp.View.Base.Gizmo)
}
