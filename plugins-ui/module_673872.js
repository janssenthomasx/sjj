/**
 * Module: module_673872
 * Original ID: 673872
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(367441),
p = function(e, t) {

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
}(n(390715)),
h = i(n(626776)),
f = n(496933);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function v(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, i, o) {

        var r;
        (0, a.default)(this, t),
        (r = g(this, t, [e, n, void 0, new y(i, e)])).isAddedBoard = !1;
        var s = e.application;
        return r.content = i,
        r.init(),
        r.boundInfo = r.getDrawerBoundInfo(r.content),
        r._candidateBoxes = [],
        r.isEditableInput = o,
        Object.values(i.parents)[0] instanceof HSCore.Model.Floorplan ? (r.parentPassembly = i.detectedObjs.cabinet, r._collectBoardInCabinet(r.parentPassembly, r.content), r.isAddedBoard = !0) : (r.parentPassembly = h.default.getTopPAssemblyInFp(i), r._collectBoardInCabinet(r.parentPassembly, r.content), r.isAddedBoard = !1),
        r.mat = T3Dx.Three2T3d.convertToMatrix(HSCore.Util.Matrix3DHandler.getGlobalMatrix4(i)),
        r.isEnabled = s.appSettings.getViewItem("contentPrecisionLocation3d"),
        r.transManager = s.transManager,
        r.room = HSCore.Util.Room.getRoomContentIn(r.content),
        r.gizmoManager = s.activeView.gizmoManager,
        r.pointMarkers = r._initPointMarkers(e, n, r.content),
        r.lineDimensions = new Map,
        r._initChildenGizmo(e, n, r.content),
        r.layer = n,
        r.room  &&  s.isActiveView(r.canvas)  &&  (r.updateDimensionData(), r.show()),
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "init",
        value: function() {

            this._getSwingDoorClearance()
        }
}, {

key: "_getSwingDoorClearance",
value: function() {

    var e = this;
    Object.values(this.content.children).forEach((function(t) {

        t instanceof HSCore.Model.PAssembly  &&  t.getStateById("ID_door_clearance")  &&  (e.swingDoorClearance = t.getStateById("ID_door_clearance").__value)
    }))
}
}, {

key: "onCleanup",
value: function() {

    this.lineDimensions.forEach((function(e) {

        e.cleanup()
    })), this.lineDimensions.clear(), this.pointMarkers.forEach((function(e) {

    e.cleanup()
})), this.pointMarkers.clear(), this.unlistenAllEvents(), v(t, "onCleanup", this, 3)([])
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

    var t = this;
    e.forEach((function(n, i) {

        switch (i) {

            case p.WebGLPointMarkerType.centerTop:
            var o = t[p.WebGLPointMarkerType.centerTop],
            a = new d.Vector3(o.x, o.y, o.z),
            r = e.get(p.WebGLPointMarkerType.centerTop);
            r  &&  r.init(a);
            break;
            case p.WebGLPointMarkerType.centerBottom:
            var s = t[p.WebGLPointMarkerType.centerBottom],
            l = new d.Vector3(s.x, s.y, s.z),
            c = e.get(p.WebGLPointMarkerType.centerBottom);
            c  &&  c.init(l);
            break;
            case p.WebGLPointMarkerType.centerToFloor:
            var u = t._getCenterToFloor(t.content),
            h = new d.Vector3(u.x, u.y, u.z),
            f = e.get(p.WebGLPointMarkerType.centerToFloor);
            f  &&  f.init(h)
        }
}))
}
}, {

key: "_getBorderCenterPoints",
value: function(e, t) {

    var n, i = {

        x: null,
        y: null,
        z: null
    },
o = this.parentPassembly;
return this.isAddedBoard ? (i.x = e.x, i.y = e.y - e.YLength / 2 + .03, i.z = this.boundInfo.max.position) : (i.x = e.x + o.x, i.y = e.y + o.y - e.YLength / 2 + .03, i.z = this.boundInfo.max.position + o.z, n = new d.Vector3(o.x, o.y - e.YLength / 2 + .03, this.boundInfo.max.position + o.z - e.z)), this.isAddedBoard ? i : T3Dx.Three2T3d.convertToMatrix(HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e)).transformVectorToRef(n)
}
}, {

key: "_getCenterToFloor",
value: function(e) {

    var t, n = {

        x: null,
        y: null,
        z: null
    };
this.parentPassembly;
return this.isAddedBoard ? (n.x = e.x + .05, n.y = e.y, n.z = this.boundInfo.min.position) : t = new d.Vector3(.05, 0, this.boundInfo.min.position - e.z), this.isAddedBoard ? n : T3Dx.Three2T3d.convertToMatrix(HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e)).transformVectorToRef(t)
}
}, {

key: "_getCenterPoints",
value: function(e, t) {

    this[t] = void 0;
    var n, i = {

        x: null,
        y: null,
        z: null
    };
this.parentPassembly;
switch (t) {

    case p.WebGLPointMarkerType.centerBottom:
    this.isAddedBoard ? (i.x = e.x, i.y = e.y, i.z = this.boundInfo.min.position) : n = new d.Vector3(0, 0, this.boundInfo.min.position - e.z);
    break;
    case p.WebGLPointMarkerType.centerTop:
    this.isAddedBoard ? (i.x = e.x, i.y = e.y, i.z = this.boundInfo.max.position) : n = new d.Vector3(0, 0, this.boundInfo.max.position - e.z)
}
if (this.isAddedBoard) return this[t] = i, i;
var o = T3Dx.Three2T3d.convertToMatrix(HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e)).transformVectorToRef(n);
return this[t] = o, o
}
}, {

key: "_initPointMarkers",
value: function(e, t, n) {

    var i, o, a, r, s = new Map;
    a = this._getCenterPoints(this.content, p.WebGLPointMarkerType.centerBottom), r = this._getCenterPoints(this.content, p.WebGLPointMarkerType.centerTop);
    var l = this._getBorderCenterPoints(this.content, p.WebGLPointMarkerType.centerTop);
    if (i = this._getCollisionInfo(this.content, this.parentPassembly, a, "top"), o = this._getCollisionInfo(this.content, this.parentPassembly, r, "bottom"), i.point) {

        var c = new p.default(e, t, n, p.WebGLPointMarkerType.centerTop);
        s.set(c.type, c)
    } else if ((i = this._getCollisionInfo(this.content, this.parentPassembly, l, "top")).point) {

    var u = new p.default(e, t, n, p.WebGLPointMarkerType.centerTop);
    s.set(u.type, u), this[p.WebGLPointMarkerType.centerTop] = l
}
if (o.point) {

    var d = new p.default(e, t, n, p.WebGLPointMarkerType.centerBottom);
    s.set(d.type, d)
}
var h = new p.default(e, t, n, p.WebGLPointMarkerType.centerToFloor);
return s.set(h.type, h), this._updatePointMarkers(s), s
}
}, {

key: "_initChildenGizmo",
value: function(e, t, n) {

    var i = this;
    o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.toFloor, this.isEditableInput), this.lineDimensions.set(o.type, o), this.addChildGizmo(o);
    var o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.top, this.isEditableInput);
    this.lineDimensions.set(o.type, o), this.addChildGizmo(o), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.bottom, this.isEditableInput), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), this.lineDimensions.forEach((function(e) {

        i.signalHook.listen(e.valueChanged, i.onValueChanged)
    })), this.pointMarkers.forEach((function(e) {

    i.addChildGizmo(e)
}))
}
}, {

key: "getDrawerBoundInfo",
value: function(e) {

    var t = {

        max: {

            entity: void 0,
            position: void 0
        },
    min: {

        entity: void 0,
        position: void 0
    }
};

function n(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    i = e.getParentsInPath(),
    o = n;
    return i.forEach((function(e) {

        o  +=  e[t]  ||  0
    })), o
}

function i(e, t, n) {

    for (var i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 0, o = e.getParentsInPath(), a = i, r = 0; r < o.length; r++)
    if (o[r]   == =  n) {

        o = o.slice(r);
        break
    }
return o.forEach((function(e) {

    a  +=  e[t]  ||  0
})), a
}
return function e(t, i) {

    Object.values(t.children).forEach((function(t) {

        if (t instanceof HSCore.Model.Content  &&  !(t instanceof HSCore.Model.PAssembly)) {

            var o = n(t, "z") + t.ZScale ? t.ZLength * t.ZScale : t.ZLength;
            i.max.entity  ||  (i.max.entity = t, i.max.position = o), i.max.position < o  &&  (i.max.entity = t, i.max.position = o)
        }
    e(t, i)
}))
}(e, t),
function e(t, i) {

    Object.values(t.children).forEach((function(t) {

        if (t instanceof HSCore.Model.Content  &&  !(t instanceof HSCore.Model.PAssembly)) {

            var o = n(t, "z");
            i.min.entity  ||  (i.min.entity = t, i.min.position = o), i.min.position > o  &&  (i.min.entity = t, i.min.position = o)
        }
    e(t, i)
}))
}(e, t), t.max.position = i(t.max.entity, "z", this.content) + t.max.entity.ZLength * t.max.entity.ZScale, t.min.position = i(t.min.entity, "z", this.content), t
}
}, {

key: "localToGlobal",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    i = e.getParentsInPath(),
    o = n;
    return i.forEach((function(e) {

        o  +=  e[t]  ||  0
    })), o
}
}, {

key: "directionInView",
value: function(e, t, n, i) {

    var o = HSCore.Util.Math.rotatePointCW({

        x: e.x,
        y: e.y
    }, t, n);
o.z = t.z;
var a = new d.Vector3(o.x, o.y, o.z).subtractInPlace(e).normalize(),
r = HSApp.View.T3d.Util.ModelSpaceToViewSpace(a);
return new d.Vector3(r.x, r.y, r.z)
}
}, {

key: "getDetectedEntity",
value: function(e, t, n, i) {

    var o = new d.Raycaster({

        origin: e,
        direction: t.normalize()
    }).hitNodes(n);
if (o.length > 0) return o
}
}, {

key: "_getCollisionInfo",
value: function(e, t, n, i) {

    if (n) {

        var o = this,
        a = new Map,
        r = [],
        s = [],
        l = this.canvas.displayList;
        o._candidateBoxes.forEach((function(e) {

            r.push(l[e.id])
        })), r.forEach((function(e) {

        e.node  &&  (s = s.concat(e.node.mChildren), e.node.mChildren.forEach((function(t) {

            a.set(t, e)
        })))
}));
var c, u, p, h, g, m = t.rotation,
v = n.x,
y = n.y,
b = n.z,
_ = new d.Vector3(v, y, b),
C = HSApp.View.T3d.Util.ModelSpaceToViewSpace(_),
k = new d.Vector3(C.x, C.y, C.z);
switch (i) {

    case "top":
    c = (g = x("top")).entity, u = g.point, p = g.distance;
    break;
    case "bottom":
    c = (g = x("bottom")).entity, u = g.point, p = g.distance
}
return {

    entity: c,
    point: u,
    distance: p
}
}

function x(e) {

    var t, n = {

        entity: null,
        point: null,
        distance: null
    };
"top"   == =  e ? t = new d.Vector3(v, y, b + .01) : "bottom"   == =  e  &&  (t = new d.Vector3(v, y, b - .01));
var i, r = o.directionInView(_, t, m, k);
if (h = o.getDetectedEntity(k, r, s, a)) {

    for (var l = 0; l < h.length; l++)
    if (h[l].distance > 1e-4  &&  (0, f.getParentPAssembly)(a.get(h[l].node).entity)  ! ==   o.content) {

        i = h[l];
        break
    }
i  &&  (n.entity = a.get(i.node).entity, n.point = HSApp.View.T3d.Util.ViewSpaceToModelSpace(i.point), n.distance = i.distance)
}
return n
}
}
}, {

key: "_collectBoardInCabinet",
value: function(e, t) {

    var n = this;
    Object.values(e.children).forEach((function(e) {

        (e instanceof HSCore.Model.PBox  ||  e instanceof HSCore.Model.PExtruding)  &&  (0, f.getParentPAssembly)(e)  ! ==   t  &&  e  ! ==   t ? n._candidateBoxes.push(e) : e  ! ==   t  &&  n._collectBoardInCabinet(e)
    }))
}
}, {

key: "_getTopDrawerPassembly",
value: function(e) {

    if (e) {

        var t = e.getUniqueParent();
        return t  &&  t.metadata  &&  t.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamDrawer) ? t : this._getTopDrawerPassembly(t)
    }
}
}, {

key: "getLinearDimensionDataByType",
value: function(e) {

    var t, n, i = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0
    };
switch (e) {

    case HSApp.View.T3d.LinearDimensionType.top:
    var o = this._getCenterPoints(this.content, p.WebGLPointMarkerType.centerTop),
    a = this._getCollisionInfo(this.content, this.parentPassembly, o, "top");
    if (!a  ||  !a.point  ||  !o) return;
    if (t = new d.Vector3(o.x, o.y, o.z), this._getTopDrawerPassembly(a.entity)) {

        var r = this._getTopDrawerPassembly(a.entity),
        s = this.getDrawerBoundInfo(r);
        n = new d.Vector3(a.point.x, a.point.y, s.min.position)
    } else n = new d.Vector3(a.point.x, a.point.y, a.point.z);
break;
case HSApp.View.T3d.LinearDimensionType.bottom:
var l = this._getCenterPoints(this.content, p.WebGLPointMarkerType.centerBottom),
c = this._getCollisionInfo(this.content, this.parentPassembly, l, "bottom");
if (!c  ||  !c.point  ||  !l) return;
if (t = new d.Vector3(l.x, l.y, l.z), this._getTopDrawerPassembly(c.entity)) {

    var u = this._getTopDrawerPassembly(c.entity),
    h = this.getDrawerBoundInfo(u);
    n = new d.Vector3(c.point.x, c.point.y, h.max.position)
} else n = new d.Vector3(c.point.x, c.point.y, c.point.z);
break;
case HSApp.View.T3d.LinearDimensionType.toFloor:
var f = this._getCenterToFloor(this.content);
t = new d.Vector3(f.x, f.y, f.z), n = new d.Vector3(f.x, f.y, 0)
}
return i.start = t, i.end = n, i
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

    this.isEnabled  &&  (this.room = HSCore.Util.Room.getRoomContentIn(this.content), this.room  &&  (this.updateDimensionData(), v(t, "show", this, 3)([]), this.context.needsRendering = !0))
}
}, {

key: "hide",
value: function() {

    v(t, "hide", this, 3)([]), this.context.needsRendering = !0
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    if (this.content  &&  "DrawerDimension ".concat(this.content.id), (this.content.detectedObjs  ||  Object.values(this.content.parents)[0] instanceof HSCore.Model.PAssembly)  &&  this.isEnabled  &&  this.dirty  &&  this.content) {

        if (this._initPointMarkers(this.context, this.layer, this.content), !this.content.getUniqueParent()) return void this.parent.hide();
        this.room = HSCore.Util.Room.getRoomContentIn(this.content), this.room ? (this.updateDimensionData(), this.lineDimensions.forEach((function(e, t) {

            e.onContentFieldChange()
        }))) : this.hide(), this._updatePointMarkers(this.pointMarkers), this.pointMarkers.forEach((function(e) {

        return e.updateMesh()
    }))
}
}
}])
}(HSApp.View.Base.Gizmo);
var y = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = g(this, t, [e, n])).content = e,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_move",
        value: function(e) {

            if (e.x  ||  e.y  ||  e.z) {

                var t = this.context.application.cmdManager,
                n = t.createCommand(HSFPConstants.CommandType.CmdChangeDrawerPosition, [this.content, e, this.dim]);
                t.execute(n), t.complete()
            }
    }
}, {

key: "dispatch",
value: function(e) {

    var t = e.data.value,
    n = e.data.dim;
    if (this.dim = n, n) {

        var i = {

            x: null,
            y: null,
            z: null
        };
    switch (n.type) {

        case HSApp.View.T3d.LinearDimensionType.top:
        i.x = this.content.x, i.y = this.content.y, i.z = n.getValue() - t + this.content.z;
        break;
        case HSApp.View.T3d.LinearDimensionType.bottom:
        case HSApp.View.T3d.LinearDimensionType.toFloor:
        i.x = this.content.x, i.y = this.content.y, i.z = t - n.getValue() + this.content.z
    }
this._move(i)
}
}
}])
}(HSApp.View.Base.DisplayController)
}
