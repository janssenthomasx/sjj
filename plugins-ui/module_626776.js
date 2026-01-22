/**
 * Module: module_626776
 * Original ID: 626776
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(420799)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(367441),
h = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(390715));

function f(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}

function m(e, t, n, i) {

    var o = (0, u.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}(t.default = function(e) {

function t(e, n, i, o) {

    var a;
    (0, r.default)(this, t), a = f(this, t, [e, n, void 0, new v(i, e)]);
    i instanceof HSCore.Model.PAssembly ? (! function(e) {

        var t = e.getUniqueParent();
        return t instanceof HSCore.Model.Floorplan  ||  t instanceof HSCore.Model.Layer
    }(i) ? (a.isAddedBoard = !1, a.parentPassembly = t.getTopPAssemblyInFp(i)) : (a.isAddedBoard = !0, a.parentPassembly = t.getTopPAssemblyInFp(i.detectedObjs.cabinet), a.addedBoxPassembly = i), a.content = Object.values(i.children)[0]) : (a.isAddedBoard = !1, a.content = i, a.parentPassembly = t.getTopPAssemblyInFp(i));
var s = e.application;
return a.mat = T3Dx.Three2T3d.convertToMatrix(HSCore.Util.Matrix3DHandler.getGlobalMatrix4(i)), a.isEditableInput = o, a.isEnabled = s.appSettings.getViewItem("contentPrecisionLocation3d"), a.transManager = s.transManager, a.room = HSCore.Util.Room.getRoomContentIn(a.content), a.pointMarkers = a._initPointMarkers(e, n, a.content), a.lineDimensions = new Map, a._initChildenGizmo(e, n, a.content), a.layer = n, a.room  &&  s.isActiveView(a.canvas)  &&  (a.updateDimensionData(), a.show()), a
}
return (0, d.default)(t, e), (0, s.default)(t, [{

        key: "onCleanup",
        value: function() {

            this.lineDimensions.forEach((function(e) {

                e.cleanup()
            })), this.lineDimensions.clear(), this.pointMarkers.forEach((function(e) {

            e.cleanup()
        })), this.pointMarkers.clear(), this.unlistenAllEvents(), m(t, "onCleanup", this, 3)([])
}
}, {

key: "onActivate",
value: function() {

    this.signalHook.listen(this.content.signalDirty, this._onContentFieldChange), this.signalHook.listen(this.context.application.appSettings.signalValueChanged, this._onSettingChanged), this.signalHook.listen(this.context.application.signalViewActivated, this._onViewActivated), this.context.signalCanvasRectChanged.listen(this._onContentFieldChange, this), this.context.signalCameraChanged.listen(this._onContentFieldChange, this)
}
}, {

key: "onDeactivate",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "_onViewActivated",
value: function(e) {

    e.data.newView   == =  this.canvas ? this.show() : this.hide()
}
}, {

key: "_onSettingChanged",
value: function(e) {

    var t = e.data;
    "contentPrecisionLocation3d"   == =  t.fieldName  &&  t.oldValue  ! ==   t.value  &&  (this.isEnabled = t.value, this.isEnabled ? this.show() : this.hide())
}
}, {

key: "_updatePointMarkers",
value: function(e) {

    var t = this,
    n = HSCore.Util.Layer.getEntityBaseHeight(this.content);
    e.forEach((function(i, o) {

        switch (o) {

            case h.WebGLPointMarkerType.centerTop:
            var a = t[h.WebGLPointMarkerType.centerTop],
            r = new p.Vector3(a.x, a.y, a.z + n),
            s = e.get(h.WebGLPointMarkerType.centerTop);
            s  &&  s.init(r);
            break;
            case h.WebGLPointMarkerType.centerBottom:
            var l = t[h.WebGLPointMarkerType.centerBottom],
            c = new p.Vector3(l.x, l.y, l.z + n),
            u = e.get(h.WebGLPointMarkerType.centerBottom);
            u  &&  u.init(c);
            break;
            case h.WebGLPointMarkerType.centerLeft:
            var d = t[h.WebGLPointMarkerType.centerLeft],
            f = new p.Vector3(d.x, d.y, d.z + n),
            g = e.get(h.WebGLPointMarkerType.centerLeft);
            g  &&  g.init(f);
            break;
            case h.WebGLPointMarkerType.centerRight:
            var m = t[h.WebGLPointMarkerType.centerRight],
            v = new p.Vector3(m.x, m.y, m.z + n),
            y = e.get(h.WebGLPointMarkerType.centerRight);
            y  &&  y.init(v);
            break;
            case h.WebGLPointMarkerType.centerToFloor:
            var b = t._getCenterToFloor(t.content),
            _ = new p.Vector3(b.x, b.y, b.z + n),
            C = e.get(h.WebGLPointMarkerType.centerToFloor);
            C  &&  C.init(_)
        }
}))
}
}, {

key: "_getBorderCenterPoints",
value: function(e, n) {

    var i, o, a = {

        x: null,
        y: null,
        z: null
    },
r = this.parentPassembly,
s = this._getCenterTopAndBottom(e),
l = (s.addedbottom, s.addedtop, s.selfbottom, s.selftop);
s.addedcenter, s.selfcenter;
if (e.Class   == =  t.PExtrudingClassName() ? (o = -1  ! ==   e.localId.indexOf("shelfBoard") ? 0 : e.paths[0].children[0].z, i = new p.Vector3(0, r.YLength / 2 - .03, o + e.height)) : e.Class   == =  t.PBoxClassName()  &&  (this.isAddedBoard ? (a.x = this.addedBoxPassembly.x, a.y = this.addedBoxPassembly.y + this.addedBoxPassembly.YLength / 2 - .03, a.z = this.addedBoxPassembly.z + this.addedBoxPassembly.ZLength) : i = new p.Vector3(0, e.YLength / 2 - .03, l)), i) return this.mat.transformVectorToRef(i)
}
}, {

key: "_getCenterToFloor",
value: function(e) {

    var n, i, o = .05,
    a = {

        x: null,
        y: null,
        z: null
    };
this.parentPassembly;
if (e.Class   == =  t.PExtrudingClassName()) {

    i = -1  ! ==   e.localId.indexOf("shelfBoard") ? 0 : e.paths[0].children[0].z;
    var r = [];
    this.content.paths[0].__children.forEach((function(e) {

        var t = {
        };
    t.x = e.x, t.y = e.y, r.push(t)
}));
var s = HSCore.Util.Math.polygonCenter(r);
n = new p.Vector3(o + s[0], s[1], i)
} else if (e.Class   == =  t.PBoxClassName()) {

var l = this._getCenterTopAndBottom(e),
c = l.addedbottom,
u = l.selfbottom;
this._isPerpendicularPBox(this.content) ? this.isAddedBoard ? (a.x = this.addedBoxPassembly.x, a.y = this.addedBoxPassembly.y, a.z = this.addedBoxPassembly.z) : n = new p.Vector3(0, 0, 0) : this.isAddedBoard ? (a.x = this.addedBoxPassembly.x + o, a.y = this.addedBoxPassembly.y, a.z = c) : n = new p.Vector3(o, 0, u)
}
return this.isAddedBoard ? a : n ? this.mat.transformVectorToRef(n) : void 0
}
}, {

key: "_getCenterPoints",
value: function(e, n) {

    this[n] = void 0;
    var i, o, a = {

        x: null,
        y: null,
        z: null
    };
this.parentPassembly;
if (e.Class   == =  t.PExtrudingClassName()) {

    o = -1  ! ==   e.localId.indexOf("shelfBoard") ? 0 : e.paths[0].children[0].z;
    var r = [];
    this.content.paths[0].__children.forEach((function(e) {

        var t = {
        };
    t.x = e.x, t.y = e.y, r.push(t)
}));
var s = HSCore.Util.Math.polygonCenter(r);
switch (n) {

    case h.WebGLPointMarkerType.centerBottom:
    i = new p.Vector3(s[0], s[1], o);
    break;
    case h.WebGLPointMarkerType.centerTop:
    i = new p.Vector3(s[0], s[1], o + e.height)
}
} else if (e.Class   == =  t.PBoxClassName()) {

var l = this._isPerpendicularPBox(e),
c = this._getCenterTopAndBottom(e),
u = c.addedbottom,
d = c.addedtop,
f = c.selfbottom,
g = c.selftop;
c.addedcenter, c.selfcenter;
if (l) switch (n) {

    case h.WebGLPointMarkerType.centerLeft:
    this.isAddedBoard ? (a.x = this.addedBoxPassembly.x - this.addedBoxPassembly.XLength / 2, a.y = this.addedBoxPassembly.y, a.z = this.addedBoxPassembly.z + this.addedBoxPassembly.ZLength / 2) : i = new p.Vector3(-e.XLength / 2, 0, e.ZLength / 2);
    break;
    case h.WebGLPointMarkerType.centerRight:
    this.isAddedBoard ? (a.x = this.addedBoxPassembly.x + this.addedBoxPassembly.XLength / 2, a.y = this.addedBoxPassembly.y, a.z = this.addedBoxPassembly.z + this.addedBoxPassembly.ZLength / 2) : i = new p.Vector3(e.XLength / 2, 0, e.ZLength / 2)
} else switch (n) {

case h.WebGLPointMarkerType.centerBottom:
this.isAddedBoard ? (a.x = this.addedBoxPassembly.x, a.y = this.addedBoxPassembly.y, a.z = u) : i = new p.Vector3(0, 0, f);
break;
case h.WebGLPointMarkerType.centerTop:
this.isAddedBoard ? (a.x = this.addedBoxPassembly.x, a.y = this.addedBoxPassembly.y, a.z = d) : i = new p.Vector3(0, 0, g)
}
}
if (this.isAddedBoard) return this[n] = a, a;
if (i) {

    var m = this.mat.transformVectorToRef(i);
    return this[n] = m, m
}
}
}, {

key: "_getCenterTopAndBottom",
value: function(e) {

    var t = e.getUniqueParent(),
    n = 0,
    i = 0,
    o = 0,
    a = 0,
    r = 0,
    s = 0;
    if (t instanceof HSCore.Model.PAssembly  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetBoardWithLights)) {

        var l = t.states.id_horizontal_board_h.__value,
        c = (t.ZLength - l) / 2;
        n = t.z + c, a = c, i = t.z + c + l, r = c + l, o = n + l / 2, s = a + l / 2
    } else n = t.z, a = 0, i = t.z + t.ZLength, r = e.ZLength, o = n + e.ZLength / 2, s = a + e.ZLength / 2;
return {

    addedbottom: n,
    addedtop: i,
    selfbottom: a,
    selftop: r,
    addedcenter: o,
    selfcenter: s
}
}
}, {

key: "_isPerpendicularPBox",
value: function(e) {

    var t = [e.XLength, e.YLength, e.ZLength];
    t.sort();
    var n = !1;
    switch (t[0]) {

        case e.ZLength:
        n = !1;
        break;
        case e.XLength:
        case e.YLength:
        n = !0
    }
return n
}
}, {

key: "_initPointMarkers",
value: function(e, n, i) {

    var o, a, r, s, l = new Map;
    if (i.Class   == =  t.PExtrudingClassName()) {

        var c = this._getCenterPoints(this.content, h.WebGLPointMarkerType.centerBottom),
        u = this._getCenterPoints(this.content, h.WebGLPointMarkerType.centerTop),
        d = this._getBorderCenterPoints(this.content, h.WebGLPointMarkerType.centerTop);
        if (o = this._getCollisionInfo(this.content, this.parentPassembly, c, "top"), a = this._getCollisionInfo(this.content, this.parentPassembly, u, "bottom"), o  &&  o.point) {

            var p = new h.default(e, n, i, h.WebGLPointMarkerType.centerTop);
            l.set(p.type, p)
        } else if ((o = this._getCollisionInfo(this.content, this.parentPassembly, d, "top"))  &&  o.point) {

        var f = new h.default(e, n, i, h.WebGLPointMarkerType.centerTop);
        l.set(f.type, f), this[h.WebGLPointMarkerType.centerTop] = d
    }
if (a  &&  a.point) {

    var g = new h.default(e, n, i, h.WebGLPointMarkerType.centerBottom);
    l.set(g.type, g)
}
} else if (i.Class   == =  t.PBoxClassName()) {

var m = this._getCenterPoints(this.content, h.WebGLPointMarkerType.centerBottom),
v = this._getCenterPoints(this.content, h.WebGLPointMarkerType.centerTop),
y = this._getCenterPoints(this.content, h.WebGLPointMarkerType.centerLeft),
b = this._getCenterPoints(this.content, h.WebGLPointMarkerType.centerRight),
_ = this._getBorderCenterPoints(this.content, h.WebGLPointMarkerType.centerTop);
if (o = this._getCollisionInfo(this.content, this.parentPassembly, m, "top"), a = this._getCollisionInfo(this.content, this.parentPassembly, v, "bottom"), r = this._getCollisionInfo(this.content, this.parentPassembly, y, "left"), s = this._getCollisionInfo(this.content, this.parentPassembly, b, "right"), o  &&  o.point) {

    var C = new h.default(e, n, i, h.WebGLPointMarkerType.centerTop);
    l.set(C.type, C)
} else if ((o = this._getCollisionInfo(this.content, this.parentPassembly, _, "top"))  &&  o.point) {

var k = new h.default(e, n, i, h.WebGLPointMarkerType.centerTop);
l.set(k.type, k), this[h.WebGLPointMarkerType.centerTop] = _
}
if (a  &&  a.point) {

    var x = new h.default(e, n, i, h.WebGLPointMarkerType.centerBottom);
    l.set(x.type, x)
}
if (r  &&  r.point) {

    var S = new h.default(e, n, i, h.WebGLPointMarkerType.centerLeft);
    l.set(S.type, S)
}
if (s  &&  s.point) {

    var w = new h.default(e, n, i, h.WebGLPointMarkerType.centerRight);
    l.set(w.type, w)
}
}
var T = new h.default(e, n, i, h.WebGLPointMarkerType.centerToFloor);
return l.set(T.type, T), this._updatePointMarkers(l), l
}
}, {

key: "_initChildenGizmo",
value: function(e, t, n) {

    var i = this,
    o = !1;
    this.parentPassembly.metadata.userFreeData  &&  "id_cabinet_std_12"   == =  this.parentPassembly.metadata.userFreeData.localId  &&  (o = !0), (HSCore.Util.PAssemblyBody.isSkeleton(this.content)  ||  o)  &&  (this.isEditableInput = !0), a = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.toFloor, this.isEditableInput), this.lineDimensions.set(a.type, a), this.addChildGizmo(a);
    var a = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.top, this.isEditableInput);
    this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.bottom, this.isEditableInput), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.left, this.isEditableInput), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.right, this.isEditableInput), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), this.lineDimensions.forEach((function(e) {

        i.signalHook.listen(e.valueChanged, i.onValueChanged)
    })), this.pointMarkers.forEach((function(e) {

    i.addChildGizmo(e)
}))
}
}, {

key: "directionInView",
value: function(e, t, n, i) {

    var o = HSCore.Util.Math.rotatePointCW({

        x: e.x,
        y: e.y
    }, t, n);
o.z = t.z;
var a = new p.Vector3(o.x, o.y, o.z).subtractInPlace(e).normalize(),
r = HSApp.View.T3d.Util.ModelSpaceToViewSpace(a);
return new p.Vector3(r.x, r.y, r.z)
}
}, {

key: "getDetectedEntity",
value: function(e, t, n, i) {

    var o = [];
    n.forEach((function(e) {

        o.push.apply(o, (0, a.default)(e.mComponentsList))
    }));
var r = new p.Raycaster({

    origin: e,
    direction: t.normalize()
}).hitMeshComponents(o);
if (r.length > 0) return r
}
}, {

key: "_getCollisionInfo",
value: function(e, t, n, i) {

    if (n) {

        var o = this,
        a = HSCore.Util.Layer.getEntityBaseHeight(this.content),
        r = [],
        s = new Map;
        ! function t(n) {

            n  &&  n.children  &&  Object.values(n.children).forEach((function(n) {

                (function(e) {

                    return "HSCore.Model.PBox"   == =  e.Class  ||  "HSCore.Model.PExtruding"   == =  e.Class
                })(n)  &&  n  ! ==   e  &&  r.push(n), t(n)
        }))
}(t);
var l = [],
c = [],
u = this.canvas.displayList;
r.forEach((function(e) {

    l.push(u[e.id])
})), l.forEach((function(e) {

e.node  &&  (c = c.concat(e.node.mChildren), e.node.mChildren.forEach((function(t) {

    s.set(t, e)
})))
}));
var d, h, f, g, m = t.rotation,
v = n.x,
y = n.y,
b = n.z,
_ = new p.Vector3(v, y, b),
C = HSApp.View.T3d.Util.ModelSpaceToViewSpace(_),
k = new p.Vector3(C.x, C.y, C.z);
switch (i) {

    case "top":
    d = (g = x("top")).entity, h = g.point, f = g.distance;
    break;
    case "bottom":
    d = (g = x("bottom")).entity, h = g.point, f = g.distance;
    break;
    case "left":
    d = (g = x("left")).entity, h = g.point, f = g.distance;
    break;
    case "right":
    d = (g = x("right")).entity, h = g.point, f = g.distance
}
return {

    entity: d,
    point: h,
    distance: f
}
}

function x(e) {

    var t, n = {

        entity: null,
        point: null,
        distance: null
    };
"top"   == =  e ? t = new p.Vector3(v, y, b + .01) : "bottom"   == =  e ? t = new p.Vector3(v, y, b - .01) : "left"   == =  e ? t = new p.Vector3(v - .01, y, b) : "right"   == =  e  &&  (t = new p.Vector3(v + .01, y, b));
var i, r = o.directionInView(_, t, m, k),
l = o.getDetectedEntity(k, r, c, s);
if (l) {

    for (var u = 0; u < l.length; u++)
    if (l[u].distance > 1e-4) {

        i = l[u];
        break
    }
i  &&  (n.entity = s.get(i.node).entity, n.point = HSApp.View.T3d.Util.ViewSpaceToModelSpace(i.point), n.point.z  -=  a, n.distance = i.distance)
}
return n
}
}
}, {

key: "getLinearDimensionDataByType",
value: function(e) {

    var t, n, i = HSCore.Util.Layer.getEntityBaseHeight(this.content),
    o = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0
    };
switch (e) {

    case HSApp.View.T3d.LinearDimensionType.top:
    var a = this[h.WebGLPointMarkerType.centerTop],
    r = this._getCollisionInfo(this.content, this.parentPassembly, a, "top");
    if (!r  ||  !r.point  ||  !a) return;
    t = new p.Vector3(a.x, a.y, a.z), n = new p.Vector3(r.point.x, r.point.y, r.point.z);
    break;
    case HSApp.View.T3d.LinearDimensionType.bottom:
    var s = this[h.WebGLPointMarkerType.centerBottom],
    l = this._getCollisionInfo(this.content, this.parentPassembly, s, "bottom");
    if (!l  ||  !l.point  ||  !s) return;
    t = new p.Vector3(s.x, s.y, s.z), n = new p.Vector3(l.point.x, l.point.y, l.point.z);
    break;
    case HSApp.View.T3d.LinearDimensionType.left:
    var c = this[h.WebGLPointMarkerType.centerLeft],
    u = this._getCollisionInfo(this.content, this.parentPassembly, c, "left");
    if (!u  ||  !u.point  ||  !c) return;
    t = new p.Vector3(c.x, c.y, c.z), n = new p.Vector3(u.point.x, u.point.y, u.point.z);
    break;
    case HSApp.View.T3d.LinearDimensionType.right:
    var d = this[h.WebGLPointMarkerType.centerRight],
    f = this._getCollisionInfo(this.content, this.parentPassembly, d, "right");
    if (!f  ||  !f.point  ||  !d) return;
    t = new p.Vector3(d.x, d.y, d.z), n = new p.Vector3(f.point.x, f.point.y, f.point.z);
    break;
    case HSApp.View.T3d.LinearDimensionType.toFloor:
    var g = this._getCenterToFloor(this.content);
    t = new p.Vector3(g.x, g.y, g.z), n = new p.Vector3(g.x, g.y, 0)
}
return t.z  +=  i, n.z  +=  i, o.start = t, o.end = n, o
}
}, {

key: "onValueChanged",
value: function(e) {

    this.controller.dispatch(e)
}
}, {

key: "updateDimensionData",
value: function() {

    var e = this;
    this.lineDimensions.forEach((function(t, n) {

        var i = e.getLinearDimensionDataByType(n);
        i  &&  t.updateDimensionData(i)
    }))
}
}, {

key: "update",
value: function() {

    this.dirty = !0
}
}, {

key: "show",
value: function() {

    this.isEnabled  &&  (this.room = HSCore.Util.Room.getRoomContentIn(this.content), this.room  &&  (this.updateDimensionData(), m(t, "show", this, 3)([]), this.context.needsRendering = !0))
}
}, {

key: "hide",
value: function() {

    m(t, "hide", this, 3)([]), this.context.needsRendering = !0
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    if (this.isEnabled  &&  this.dirty  &&  this.content) {

        if (this._initPointMarkers(this.context, this.layer, this.content), !this.content.getUniqueParent()) return void this.parent.hide();
        this.room = HSCore.Util.Room.getRoomContentIn(this.content), this.room ? (this.updateDimensionData(), this.lineDimensions.forEach((function(e, t) {

            e.onContentFieldChange()
        }))) : this.hide(), this._updatePointMarkers(this.pointMarkers), this.pointMarkers.forEach((function(e) {

        return e.updateMesh()
    }))
}
}
}], [{

key: "PExtrudingClassName",
value: function() {

    return HSConstants.ModelClass.NgPExtruding
}
}, {

key: "PBoxClassName",
value: function() {

    return HSConstants.ModelClass.NgPBox
}
}])
}(HSApp.View.Base.Gizmo)).getTopPAssemblyInFp = function(e) {

return HSCore.Util.Entity.getRootEntity(e)
};
var v = function(e) {

    function t(e, n) {

        var i;
        return (0, r.default)(this, t),
        (i = f(this, t, [e, n])).content = e,
        i
    }
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "_move",
        value: function(e) {

            if (e.x  ||  e.y  ||  e.z) {

                var t = this.context.application.cmdManager,
                n = t.createCommand(HSFPConstants.CommandType.CmdChangeComponentPosition, [this.content, e, this.dim]);
                t.execute(n), t.complete()
            }
    }
}, {

key: "dispatch",
value: function(e) {

    var t = this;
    if (!HSCore.Util.PAssemblyBody.isSkeleton(this.content)) {

        var n = e.data.value,
        i = e.data.dim;
        if (this.dim = i, i) {

            var o = {

                x: null,
                y: null,
                z: null
            },
        a = ["shelfBoard", "id_horizontal"].some((function(e) {

            return -1  ! ==   t.content.localId.indexOf(e)
        }));
    switch (i.type) {

        case HSApp.View.T3d.LinearDimensionType.top:
        o.x = this.content.x, o.y = this.content.y, a  ||  this.content instanceof HSCore.Model.PBox  ||  this.content instanceof HSCore.Model.PAssembly ? o.z = i.getValue() - n + this.content.z : o.z = i.getValue() - n + this.content.paths[0].children[0].z;
        break;
        case HSApp.View.T3d.LinearDimensionType.bottom:
        o.x = this.content.x, o.y = this.content.y, a  ||  this.content instanceof HSCore.Model.PBox  ||  this.content instanceof HSCore.Model.PAssembly ? o.z = n - i.getValue() + this.content.z : o.z = n - i.getValue() + this.content.paths[0].children[0].z;
        break;
        case HSApp.View.T3d.LinearDimensionType.left:
        o.x = n - i.getValue() + this.content.x, o.y = this.content.y, o.z = this.content.z;
        break;
        case HSApp.View.T3d.LinearDimensionType.right:
        o.x = i.getValue() - n + this.content.x, o.y = this.content.y, o.z = this.content.z;
        break;
        case HSApp.View.T3d.LinearDimensionType.toFloor:
        o.x = this.content.x, o.y = this.content.y, o.z = n - i.getValue() + this.content.z
    }
this._move(o)
}
}
}
}])
}(HSApp.View.Base.DisplayController)
}
