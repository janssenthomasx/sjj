/**
 * Module: Furnituredimension
 * Original ID: 282597
 * Exports: WebGLLinearDimensionType, Furnituredimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WebGLLinearDimensionType = t.Furnituredimension = void 0;
var o = i(n(416996)),
a = i(n(420799)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(367441),
h = i(n(390715)),
f = n(796005);

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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

    var o = (0, u.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var y = t.WebGLLinearDimensionType = {

    topToStructure: "top",
    backToStructure: "back",
    leftToStructure: "left",
    rightToStructure: "right",
    bottomToStructure: "bottom",
    frontToStructure: "front",
    topToContent: "topToContent",
    backToContent: "backToContent",
    leftToContent: "leftToContent",
    rightToContent: "rightToContent",
    bottomToContent: "bottomToContent",
    frontToContent: "frontToContent"
},
b = [HSCore.Model.Obstacle,
    HSCore.Model.Beam,
    HSCore.Model.Column,
    HSCore.Model.Flue],
_ = [HSFPConstants.CommandType.MoveContent,
    HSFPConstants.CommandType.MoveContents,
    HSFPConstants.CommandType.PlaceProduct,
    "hsw.plugin.customization.DuplicateSequence",
    HSFPConstants.CommandType.DuplicateSequence,
    "hsw.plugin.customization.AddModelCollection",
    "hsw.plugin.customization.PlaceModelCollection"],
C = [HSFPConstants.CommandType.CmdPasteOnlyCustomization,
    HSFPConstants.CommandType.CmdPasteOnlyCustomizations,
    HSFPConstants.CommandType.CmdPasteSideHungDoor,
    HSFPConstants.CommandType.CmdAddProductBase,
    HSFPConstants.CommandType.CmdAddSideHungDoor];
t.Furnituredimension = function(e) {

    function t(e, n, i, o) {

        var a;
        (0, r.default)(this, t),
        a = g(this, t, [e, n, void 0, i]);
        var s = e.application;
        return a.isEnabled = s.appSettings.getViewItem("contentPrecisionLocation3d"),
        a.transManager = s.transManager,
        a.isEditableInput = o,
        a.isDragging = !1,
        a.lastMoveTime = 0,
        a.isPositionDirty = !0,
        a.isRoomDirty = !0,
        a
    }
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "init",
        value: function(e) {

            this.target = e, this.lineDimensions = new Map, this.pointMarkers = new Map, this.contentsMap = new Map, this.outlineMap = new Map, this._initChildenGizmo(this.context, this.layer, e), this._resetDraggingStatus()
        }
}, {

key: "_resetDraggingStatus",
value: function() {

    var e = HSApp.App.getApp().cmdManager.getRunningCommands();
    e[0]  &&  e[0].type  &&  C.includes(e[0].type)  &&  (this.isDragging = !0)
}
}, {

key: "setRules",
value: function(e) {

    this.rules = e
}
}, {

key: "setConfig",
value: function(e) {

    this.config = e
}
}, {

key: "onCleanup",
value: function() {

    this.lineDimensions.forEach((function(e) {

        e.cleanup()
    })), this.pointMarkers.forEach((function(e) {

    e.cleanup()
})), this.lineDimensions.clear(), this.pointMarkers.clear(), this.unlistenAllEvents(), v(t, "onCleanup", this, 3)([])
}
}, {

key: "onActivate",
value: function() {

    this.signalHook.listen(this.context.application.appSettings.signalValueChanged, this._onSettingChanged), this.signalHook.listen(this.context.application.signalViewActivated, this._onViewActivated), this.signalHook.listen(this.context.signalCanvasRectChanged, this._onViewChange), this.signalHook.listen(this.context.signalCameraChanged, this._onViewChange);
    var e = HSApp.App.getApp().cmdManager;
    this.signalHook.listen(e.signalCommandStarted, this.onCmdStarted), this.signalHook.listen(e.signalCommandTerminated, this.onCmdTerminated)
}
}, {

key: "onDeactivate",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "onCmdStarted",
value: function(e) {

    var t = HSCore.Util.Object.getValueByPaths(["target", "current", "type"], e);
    _.includes(t)  &&  (this.setLinerdimensionTextEditState(!1), this.isDragging = !0, this.lastMoveTime = (new Date).getTime())
}
}, {

key: "onCmdTerminated",
value: function(e) {

    var t = HSCore.Util.Object.getValueByPaths(["data", "cmd", "type"], e);
    _.includes(t)  &&  (this.setLinerdimensionTextEditState(!0), this.isDragging = !1)
}
}, {

key: "setLinerdimensionTextEditState",
value: function(e) {

    var t = e ? UnitInputWidgetStateEnum.editable : UnitInputWidgetStateEnum.disabled;
    this.lineDimensions.forEach((function(n) {

        n.isEditableInput = !e, n.gizmoInput  &&  (n.gizmoInput.isEditableInput = !e, n.gizmoInput._inputControl  &&  n.gizmoInput._inputControl.setState(t))
    }))
}
}, {

key: "_onViewActivated",
value: function(e) {

    e.data.newView   == =  this.canvas ? this.show() : this.hide()
}
}, {

key: "forEachCollisionContent",
value: function(e) {

    var t = this;
    this.context.application.floorplan.forEachContent((function(n) {

        HSApp.Util.Entity.isEntityInvisible(n)  ||  t._isStructureContent(n)  ||  e(n)
    }))
}
}, {

key: "getContents",
value: function() {

    var e = this;
    if (this.room) {

        if (this.contentsMap.has(this.room)) return this.contentsMap.get(this.room);
        var t = [],
        n = [],
        i = function(i) {

            HSApp.Util.Entity.isEntityInvisible(i)  ||  e._checkContentValid(i)  &&  (e._isStructureContent(i) ? t.push(i) : n.push(i))
        },
    o = function(e) {

        e.Class  ! ==   HSConstants.ModelClass.DHole  &&  t.push(e)
    };
if (this.room.forEachContent(i), this.room.roomInfo) this.room.roomInfo.faces.forEach((function(e) {

    e.forEachContent(i), Object.values(e.openings  ||  {
    }).forEach(o)
}));
else {

    var a, r = HSCore.Util.Face.findWallsLoopWithFloor(this.room);
    r  &&  (a = r.walls), a  &&  a.forEach((function(e) {

        e.forEachContentExceptOpenings(i), e.forEachOpening(o)
    }), this)
}
return this.contentsMap.set(this.room, [t, n]), [t, n]
}
return [
    [],
    []
]
}
}, {

key: "_isStructureContent",
value: function(e) {

    var t;
    return "IOpening"   == =  (null  ==  e  ||  null   == =  (t = e.master)  ||  void 0   == =  t ? void 0 : t.className)  ||  !!b.find((function(t) {

        return e instanceof t
    }))
}
}, {

key: "_onSettingChanged",
value: function(e) {

    var t = e.data;
    "contentPrecisionLocation3d"   == =  t.fieldName  &&  t.oldValue  ! ==   t.value  &&  (this.isEnabled = t.value, this.isEnabled ? this.show() : this.hide())
}
}, {

key: "_getBoundingPoints",
value: function(e) {

    var t = e.XSize / 2,
    n = e.YSize / 2;
    return {

        leftTop: this._localSpaceToModelSpace(e, {

            x: -t,
            y: n
        }),
    leftBottom: this._localSpaceToModelSpace(e, {

        x: -t,
        y: -n
    }),
rightTop: this._localSpaceToModelSpace(e, {

    x: t,
    y: n
}),
rightBottom: this._localSpaceToModelSpace(e, {

    x: t,
    y: -n
})
}
}
}, {

key: "_localSpaceToModelSpace",
value: function(e, t) {

    var n = this._getTransformMatrix4(e),
    i = new THREE.Vector3(t.x, t.y, t.z ? t.z : 0);
    return i.applyMatrix4(n), i
}
}, {

key: "_getTransformMatrix4",
value: function(e) {

    var t = e.x,
    n = void 0   == =  t ? 0 : t,
    i = e.y,
    o = void 0   == =  i ? 0 : i,
    a = e.z,
    r = void 0   == =  a ? 0 : a,
    s = e.XRotation,
    l = void 0   == =  s ? 0 : s,
    c = e.YRotation,
    u = void 0   == =  c ? 0 : c,
    d = e.ZRotation,
    p = void 0   == =  d ? 0 : d,
    h = (e.XScale, e.YScale, e.ZScale, new THREE.Vector3(n, o, r)),
    f = (new THREE.Quaternion).setFromEuler(new THREE.Euler(-l * THREE.Math.DEG2RAD, -u * THREE.Math.DEG2RAD, -p * THREE.Math.DEG2RAD)),
    g = new THREE.Vector3(1, 1, 1),
    m = new THREE.Matrix4;
    return m.compose(h, f, g), m
}
}, {

key: "_initChildenGizmo",
value: function(e, t, n) {

    var i = this;
    this.lineDimensions.clear(), this.pointMarkers.clear();
    var o = !1,
    a = HSCore.Util.Object.getValueByPaths(["controller", "_cmdMgr", "current"], e);
    a  &&  _.includes(a.type)  &&  (o = !0), this._initGizmoToStructures(e, t, n, o), this._initGizmoToContents(e, t, n, o), this.lineDimensions.forEach((function(o) {

        var a = new h.default(e, t, n, o.type);
        i.pointMarkers.set(a.type, a)
    })), this.lineDimensions.forEach((function(e) {

    i.signalHook.listen(e.valueChanged, i.onValueChanged)
}))
}
}, {

key: "_initGizmoToStructures",
value: function(e, t, n) {

    var i = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
    o = this.rules,
    a = new HSApp.View.T3d.LinearDimension(e, t, n, y.topToStructure, i, void 0, o, this.config);
    this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.bottomToStructure, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.backToStructure, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.leftToStructure, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.rightToStructure, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.frontToStructure, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a)
}
}, {

key: "_initGizmoToContents",
value: function(e, t, n) {

    var i = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
    o = this.rules,
    a = new HSApp.View.T3d.LinearDimension(e, t, n, y.topToContent, i, void 0, o, this.config);
    this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.bottomToContent, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.backToContent, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.leftToContent, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.rightToContent, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a), a = new HSApp.View.T3d.LinearDimension(e, t, n, y.frontToContent, i, void 0, o, this.config), this.lineDimensions.set(a.type, a), this.addChildGizmo(a)
}
}, {

key: "_getCollisionContents",
value: function(e, t) {

    var n = this;
    if (this.room) {

        var i = this.getOutline(this.target),
        o = new Array;
        return t.forEach((function(t) {

            if (!(n.target.z + n.target.ZSize < t.z  ||  n.target.z > t.z + t.ZSize)) {

                var a = n.getOutlineFromCache(t);
                if (a  &&  a.length > 0) {

                    if (!HSCore.Util.Math.isPolygonOverlapped(e, a)) return;
                    if (HSCore.Util.Math.isPolygonOverlapped(i, a)) return;
                    o.push(t)
                }
        }
})), o
}
return []
}
}, {

key: "_getContentsAbove",
value: function(e) {

    var t = this;
    if (this.room) {

        var n = this.getOutline(this.target),
        i = new Array;
        return e.forEach((function(e) {

            if (t.target.z + t.target.ZSize < e.z) {

                var o = t.getOutlineFromCache(e);
                if (o  &&  o.length > 0) {

                    if (!HSCore.Util.Math.isPolygonOverlapped(n, o)) return;
                    i.push(e)
                }
        }
})), i
}
return []
}
}, {

key: "_getContentsBelow",
value: function(e) {

    var t = this;
    if (this.room) {

        var n = this.getOutline(this.target),
        i = new Array;
        return e.forEach((function(e) {

            if (e.z + e.ZSize < t.target.z) {

                var o = t.getOutlineFromCache(e);
                if (o  &&  o.length > 0) {

                    if (!HSCore.Util.Math.isPolygonOverlapped(n, o)) return;
                    i.push(e)
                }
        }
})), i
}
return []
}
}, {

key: "_checkContentValid",
value: function(e) {

    return !1
}
}, {

key: "_isContentInRoom",
value: function(e, t) {

    return e instanceof HSCore.Model.Opening ? HSApp.Util.Room.getRoomsOpeningIn(e, HSCore.Util.Layer.getActiveLayer()).includes(t) : e.isContentInRoom(t)
}
}, {

key: "_isPerpendicular",
value: function(e, t) {

    var n = this._getBoundingPoints(e);
    return HSCore.Util.Math.isParallel(n.leftTop, n.leftBottom, t.start, t.end)  ||  HSCore.Util.Math.isParallel(n.leftTop, n.rightTop, t.start, t.end)
}
}, {

key: "_getClosestCollisionLine",
value: function(e, t) {

    var n = this,
    i = Number.MAX_SAFE_INTEGER,
    o = void 0;
    return e.forEach((function(e) {

        var a = n.getOutlineFromCache(e),
        r = a[a.length - 1],
        s = a.map((function(e) {

            var t = new THREE.Vector3(e.x, e.y, 0),
            n = new THREE.Vector3(r.x, r.y, 0);
            return r = e, new THREE.Line3(n, t)
        })),
    l = n._isPerpendicular(e, t),
    c = T3Dx.Three2T3d.convertT3DLine3ToThree(t);
    s.forEach((function(t) {

        var n = GeLib.LineUtils.getIntersectionInfo2(c, t);
        if (n  &&  n.intersect  &&  n.param1  >=  1 - HSCore.Util.Math.defaultTolerance  &&  n.param1 < i) {

            if (!l  &&  !HSCore.Util.Math.isInRange(n.param2, 0, 1)) return;
            i = n.param1, o = {

                intersect: (new p.Vector3).copyFrom(n.intersect),
                line: t,
                param1: n.param1,
                param2: n.param2,
                type: "content",
                content: e
            }
    }
}))
})), o
}
}, {

key: "_getCollisionPointToWall",
value: function(e) {

    var t = void 0;
    if (this.room) {

        var n = Number.MAX_SAFE_INTEGER,
        i = this.context.application.geometryManager.getGeometry(this.room),
        o = i.floor ? i.floor : Array.isArray(i) ? i : [],
        a = o[o.length - 1],
        r = T3Dx.Three2T3d.convertT3DLine3ToThree(e);
        o.forEach((function(e) {

            var i = new THREE.Vector3(a.x, a.y, 0),
            o = new THREE.Vector3(e.x, e.y, 0),
            s = new THREE.Line3(i, o),
            l = GeLib.LineUtils.getIntersectionInfo2(r, s);
            l  &&  l.intersect  &&  l.param1  >=  1 - HSCore.Util.Math.defaultTolerance  &&  HSCore.Util.Math.isInRange(l.param2, 0, 1)  &&  n > l.param1  &&  (n = l.param1, t = {

                intersect: (new p.Vector3).copyFrom(l.intersect),
                param1: l.param1,
                line: s,
                param2: l.param2,
                type: "wall"
            }), a = o.clone()
    }))
}
return t
}
}, {

key: "_getRoomHeight",
value: function(e) {

    return HSCore.Util.Layer.getEntityLayer(e).height
}
}, {

key: "getLinearDimensionDataByType",
value: function(e, t, n) {

    var i, o, r, s, l, c, u, d, h, f, g, m = this,
    v = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0
    },
b = this.target.XSize / 2,
_ = this.target.YSize / 2,
C = this.target.z,
k = C + this.target.ZSize,
x = .15;
switch (e) {

    case y.topToStructure:
    d = this._localSpaceToModelSpace(this.target, {

        x: -b,
        y: _
    }), i = new p.Vector3(d.x, d.y, k), o = new p.Vector3(i.x, i.y, this._getRoomHeight(this.room));
break;
case y.bottomToStructure:
d = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), i = new p.Vector3(d.x, d.y, C), o = new p.Vector3(d.x, d.y, 0);
break;
case y.leftToStructure:
if (r = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), l = this._localSpaceToModelSpace(this.target, {

x: b,
y: _
}), i = new p.Vector3(r.x, r.y, k), c = new p.Line3(new p.Vector3(l.x, l.y, 0), new p.Vector3(r.x, r.y, 0)), h = (h = [{

    x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
    y: _
}, {

x: -b,
y: _
}, {

x: -b,
y: -_
}, {

x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -_
}]).map((function(e) {

return m._localSpaceToModelSpace(m.target, e)
})), u = this._getCollisionContents(h, t), !(f = this._getCollisionPointToWall(c))) break;
(g = this._getClosestCollisionLine(u, c))  &&  g.param1 < f.param1  &&  (f = g), v.collisionType = f.type, v.line = f.line, v.param2 = f.param2, v.content = f.content, o = new p.Vector3(f.intersect.x, f.intersect.y, i.z);
break;
case y.backToStructure:
if (r = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), s = this._localSpaceToModelSpace(this.target, {

x: -b,
y: -_
}), i = new p.Vector3(r.x, r.y, C), c = new p.Line3(new p.Vector3(s.x, s.y, 0), new p.Vector3(r.x, r.y, 0)), h = (h = [{

    x: -b,
    y: _
}, {

x: b,
y: _
}, {

x: b,
y: HSFPConstants.Constants.MAX_INPUT_INTEGER
}, {

x: -b,
y: HSFPConstants.Constants.MAX_INPUT_INTEGER
}]).map((function(e) {

return m._localSpaceToModelSpace(m.target, e)
})), u = this._getCollisionContents(h, t), !(f = this._getCollisionPointToWall(c))) break;
(g = this._getClosestCollisionLine(u, c))  &&  g.param1 < f.param1  &&  (f = g), v.collisionType = f.type, v.line = f.line, v.param2 = f.param2, v.content = f.content, o = new p.Vector3(f.intersect.x, f.intersect.y, i.z);
break;
case y.rightToStructure:
if (r = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), l = this._localSpaceToModelSpace(this.target, {

x: b,
y: _
}), i = new p.Vector3(l.x, l.y, k), c = new p.Line3(new p.Vector3(r.x, r.y, 0), new p.Vector3(l.x, l.y, 0)), h = (h = [{

    x: b,
    y: _
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: _
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -_
}, {

x: b,
y: -_
}]).map((function(e) {

return m._localSpaceToModelSpace(m.target, e)
})), u = this._getCollisionContents(h, t), !(f = this._getCollisionPointToWall(c))) break;
(g = this._getClosestCollisionLine(u, c))  &&  g.param1 < f.param1  &&  (f = g), v.collisionType = f.type, v.line = f.line, v.param2 = f.param2, v.content = f.content, o = new p.Vector3(f.intersect.x, f.intersect.y, i.z);
break;
case y.frontToStructure:
if (r = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), s = this._localSpaceToModelSpace(this.target, {

x: -b,
y: -_
}), i = new p.Vector3(s.x, s.y, C), c = new p.Line3(new p.Vector3(r.x, r.y, 0), new p.Vector3(s.x, s.y, 0)), h = (h = [{

    x: -b,
    y: -_
}, {

x: b,
y: -_
}, {

x: b,
y: -HSFPConstants.Constants.MAX_INPUT_INTEGER
}, {

x: -b,
y: -HSFPConstants.Constants.MAX_INPUT_INTEGER
}]).map((function(e) {

return m._localSpaceToModelSpace(m.target, e)
})), u = this._getCollisionContents(h, t), !(f = this._getCollisionPointToWall(c))) break;
(g = this._getClosestCollisionLine(u, c))  &&  g.param1 < f.param1  &&  (f = g), v.collisionType = f.type, v.line = f.line, v.param2 = f.param2, v.content = f.content, o = new p.Vector3(f.intersect.x, f.intersect.y, i.z);
break;
case y.topToContent:
if (0  ==  (u = this._getContentsAbove(n)).length) break;
var S = Math.min.apply(Math, (0, a.default)(u.map((function(e) {

    return e.z
}))));
d = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _ - x
}), i = new p.Vector3(d.x, d.y, k), o = new p.Vector3(i.x, i.y, S);
break;
case y.bottomToContent:
if (0  ==  (u = this._getContentsBelow(n)).length) break;
var w = Math.max.apply(Math, (0, a.default)(u.map((function(e) {

    return e.z + e.ZSize
}))));
d = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _ - x
}), i = new p.Vector3(d.x, d.y, C), o = new p.Vector3(d.x, d.y, w);
break;
case y.leftToContent:
if (r = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), l = this._localSpaceToModelSpace(this.target, {

x: b,
y: _
}), i = new p.Vector3(r.x, r.y, k - x), c = new p.Line3(new p.Vector3(l.x, l.y, 0), new p.Vector3(r.x, r.y, 0)), h = (h = [{

    x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
    y: _
}, {

x: -b,
y: _
}, {

x: -b,
y: -_
}, {

x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -_
}]).map((function(e) {

return m._localSpaceToModelSpace(m.target, e)
})), u = this._getCollisionContents(h, n), !(f = this._getClosestCollisionLine(u, c))) break;
v.collisionType = f.type, v.line = f.line, v.param2 = f.param2, v.content = f.content, o = new p.Vector3(f.intersect.x, f.intersect.y, i.z);
break;
case y.backToContent:
if (r = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), s = this._localSpaceToModelSpace(this.target, {

x: -b,
y: -_
}), i = new p.Vector3(r.x, r.y, C + x), c = new p.Line3(new p.Vector3(s.x, s.y, 0), new p.Vector3(r.x, r.y, 0)), h = (h = [{

    x: -b,
    y: _
}, {

x: b,
y: _
}, {

x: b,
y: HSFPConstants.Constants.MAX_INPUT_INTEGER
}, {

x: -b,
y: HSFPConstants.Constants.MAX_INPUT_INTEGER
}]).map((function(e) {

return m._localSpaceToModelSpace(m.target, e)
})), u = this._getCollisionContents(h, n), !(f = this._getClosestCollisionLine(u, c))) break;
v.collisionType = f.type, v.line = f.line, v.param2 = f.param2, v.content = f.content, o = new p.Vector3(f.intersect.x, f.intersect.y, i.z);
break;
case y.rightToContent:
if (r = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), l = this._localSpaceToModelSpace(this.target, {

x: b,
y: _
}), i = new p.Vector3(l.x, l.y, k - x), c = new p.Line3(new p.Vector3(r.x, r.y, 0), new p.Vector3(l.x, l.y, 0)), h = (h = [{

    x: b,
    y: _
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: _
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -_
}, {

x: b,
y: -_
}]).map((function(e) {

return m._localSpaceToModelSpace(m.target, e)
})), u = this._getCollisionContents(h, n), !(f = this._getClosestCollisionLine(u, c))) break;
v.collisionType = f.type, v.line = f.line, v.param2 = f.param2, v.content = f.content, o = new p.Vector3(f.intersect.x, f.intersect.y, i.z);
break;
case y.frontToContent:
if (r = this._localSpaceToModelSpace(this.target, {

    x: -b,
    y: _
}), s = this._localSpaceToModelSpace(this.target, {

x: -b,
y: -_
}), i = new p.Vector3(s.x, s.y, C + x), c = new p.Line3(new p.Vector3(r.x, r.y, 0), new p.Vector3(s.x, s.y, 0)), h = (h = [{

    x: -b,
    y: -_
}, {

x: b,
y: -_
}, {

x: b,
y: -HSFPConstants.Constants.MAX_INPUT_INTEGER
}, {

x: -b,
y: -HSFPConstants.Constants.MAX_INPUT_INTEGER
}]).map((function(e) {

return m._localSpaceToModelSpace(m.target, e)
})), u = this._getCollisionContents(h, n), !(f = this._getClosestCollisionLine(u, c))) break;
v.collisionType = f.type, v.line = f.line, v.param2 = f.param2, v.content = f.content, o = new p.Vector3(f.intersect.x, f.intersect.y, i.z)
}
var T = HSCore.Util.Layer.getEntityBaseHeight(this.contents[0]);
return i  &&  o  &&  (i.z  +=  T, o.z  +=  T, v.start = i, v.end = o), v
}
}, {

key: "onValueChanged",
value: function(e) {

    this.controller  &&  this.controller.dispatch(e)
}
}, {

key: "updateDimensionData",
value: function() {

    var e = this,
    t = this.getContents(),
    n = (0, o.default)(t, 2),
    i = n[0],
    a = n[1];
    this.lineDimensions.forEach((function(t, n) {

        var o = e.getLinearDimensionDataByType(n, i, a);
        o  &&  t.updateDimensionData(o);
        var r = e.pointMarkers.get(n);
        o  &&  o.start  &&  o.end ? r.init(o.start) : (r.init(void 0), r.hide())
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

    this.isEnabled  &&  (v(t, "show", this, 3)([]), this.context.needsRendering = !0)
}
}, {

key: "hide",
value: function() {

    v(t, "hide", this, 3)([]), this.pointMarkers.forEach((function(e) {

        e.hide()
    })), this.context ? this.context.needsRendering = !0 : log.warning("".concat(this.constructor.name, ".hide(): undefined context!"), "View.Error")
}
}, {

key: "_onViewChange",
value: function() {

    this.dirty = !0
}
}, {

key: "redraw",
value: function() {

    this.onPreRedraw(), v(t, "redraw", this, 3)([])
}
}, {

key: "onPreRedraw",
value: function() {

    if (this.isEnabled) {

        var e;
        this.isPositionDirty  &&  (e = (new Date).getTime(), this.lastMoveTime = e, this.isRoomDirty = !0);
        var t = !0;
        if (this.isDragging)(e = e  ||  (new Date).getTime()) - this.lastMoveTime < 150  &&  (t = !1);
        t  &&  this.isRoomDirty  &&  (this.isRoomDirty = !1, this.room = this.getRoomContentIn()), (t = !!t  &&  !!this.room) ? !1   == =  this.visible  &&  this.show() : this.visible  &&  this.hide()
    }
this.isPositionDirty = !1
}
}, {

key: "canDraw",
value: function() {

    return !1  ! ==   this.isEnabled  &&  !1  ! ==   this.visible  &&  v(t, "canDraw", this, 3)([])
}
}, {

key: "onDraw",
value: function() {

    (this.geometryDirty  ||  this.positionDirty)  &&  this.updateDimensionData(), this.room  &&  (this.lineDimensions.forEach((function(e, t) {

        e.onContentFieldChange()
    })), this.pointMarkers.forEach((function(e) {

    e.origin  &&  e.updateMesh()
})))
}
}, {

key: "getOutlineFromCache",
value: function(e) {

    if (this.outlineMap.has(e)) return this.outlineMap.get(e);
    var t = this.getOutline(e);
    return this.outlineMap.set(e, t), t
}
}, {

key: "getOutline",
value: function(e) {

    var t;
    if (e instanceof HSCore.Model.Opening) return this.getCommonOpeingOutline(e);
    if (null  ! ==   (t = e.customizationContentType)  &&  void 0  ! ==   t  &&  t.includes(f.CustomizationContentType.RoomDoor)) return this.getIOpeningOutline(e);
    var n = this._getBoundingPoints(e);
    return [n.leftBottom, n.rightBottom, n.rightTop, n.leftTop]
}
}, {

key: "getIOpeningOutline",
value: function(e) {

    var t, n = e.XSize,
    i = e.YSize,
    o = (e.ZSize, e.rotation),
    a = e.x,
    r = e.y,
    s = n + 2 * ((null   == =  (t = e.getPocket)  ||  void 0   == =  t  ||  null   == =  (t = t.call(e))  ||  void 0   == =  t ? void 0 : t.XSize)  ||  0),
    l = i;
    return HSCore.Util.Math.computeOutline({

        x: a,
        y: r
    }, s, l, o)
}
}, {

key: "getCommonOpeingOutline",
value: function(e) {

    var t = e.XSize,
    n = e.YTotalSize,
    i = (e.ZSize, e.rotation),
    o = e.x,
    a = e.y,
    r = t,
    s = e.getPocket();
    return s  &&  (r  +=  2 * s.XSize, s.XSize), HSCore.Util.Math.computeOutline({

        x: o,
        y: a
    }, r, n, i)
}
}, {

key: "_entityDirtied",
value: function(e) {

    if (e.data.type   == =  HSCore.Model.EntityEventType.Position) this.isPositionDirty = !0;
    v(t, "_entityDirtied", this, 3)([e])
}
}])
}(HSApp.View.Base.Gizmo)
}
