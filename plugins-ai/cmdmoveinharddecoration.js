/**
 * Module: CmdMoveInHardDecoration
 * Original ID: 862898
 * Exports: CmdMoveInHardDecoration
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveInHardDecoration = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(815362),
p = n(518193),
d = n(635589),
g = a(n(601550)),
f = n(934901);

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CmdMoveInHardDecoration = function(e) {

    function t(e, n) {

        var a;
        ((0, o.default)(this, t), (a = m(this, t))._contents = void 0, a._firstContent = void 0, a._saved = void 0, a._basePoint = void 0, a._option = void 0, a._hostFaces = void 0, a._moveRequest = void 0, a._session = void 0, a._snappingHelper = void 0, a._snapOffset = void 0, a._autoFitDirectionEnable = void 0, a._snappedEntity = void 0, a._ignoreSnapOffset = void 0, a._constraintInRoom = void 0, a._altKeyDown = void 0, a._moveContentGizmo = void 0, a._miniImagePreviewCtrl = void 0, a._mouseTip = void 0, a._oldCursor = void 0, a._app = void 0, a._is2D = void 0, a._signalHostChanged = void 0, a._signalMoveSnapped = void 0, a._contents = Array.isArray(e) ? e : [e], a._firstContent = a._contents[0], a._option = n, a._session = null, a._app = p.HSApp.App.getApp(), a._altKeyDown = !1, n.hostFace)  &&  (a._hostFaces = [], a._hostFaces.push(n.hostFace), d.HSCore.Util.SameLineFace.getSameLineConnectedFaces(n.hostFace).forEach((function(e) {

            return !a._hostFaces.includes(e)  &&  a._hostFaces.push(e)
        })));
    return a._is2D = a._app.is2DViewActive(),
    a._saved = [],
    a._signalHostChanged = new d.HSCore.Util.Signal,
    a._signalMoveSnapped = new d.HSCore.Util.Signal,
    a._saveOriginalData(),
    a
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "contents",
        get: function() {

            return this._contents
        }
}, {

key: "onExecute",
value: function(e) {

    var t = this.context.transManager;
    this._session = t.startSession();
    var n = Object.assign(this._option  ||  {
    }, e  ||  {
});
this._constraintInRoom = !!n  &&  !!n.constraintInRoom, this._ignoreSnapOffset = n ? n.ignoreSnapOffset : this._ignoreSnapOffset, this._autoFitDirectionEnable = n  &&  void 0  ! ==   n.autoFitDirectionEnable ? !!n.autoFitDirectionEnable : p.HSApp.Util.Content.isContentAutoFitEnable(this._firstContent), this._initPickInfo(), this._initSnapping(), this._createGizmo()
}
}, {

key: "onComplete",
value: function() {

    this._session  &&  this._session.commit(), this._snappingHelper  &&  this._snappingHelper.strategies.forEach((function(e) {

        e.clean()
    }))
}
}, {

key: "onCancel",
value: function() {

    this._session  &&  this._session.commit(), this._snappingHelper  &&  this._snappingHelper.strategies.forEach((function(e) {

        e.clean()
    }))
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "dragstart":
        return this._movingBegin(n), !0;
        case "dragmove":
        return !this._checkParamValid(n)  ||  (this._preMoving(n), this._move(n), this._postMoving(n), !0);
        case "dragend":
        return this._terminateCmd(), this._movingEnd(n), !n.trackingMouse;
        default:
        return !!(a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
var a, o, i, r, c
}
}, {

key: "_replaceParent",
value: function(e) {

    e  &&  e  ! ==   this._firstContent.getUniqueParent()  &&  this._moveRequest  &&  this._moveRequest.onReceive(f.OptionTypeEnum.ReplaceParent, {

        parentLayer: e
    })
}
}, {

key: "_replaceHost",
value: function(e) {

    var t = this._getHost(e),
    n = this._firstContent.getHost();
    n  !=  t  &&  (this._moveRequest  &&  this._moveRequest.onReceive(f.OptionTypeEnum.ReplaceHost, {

        host: t
    }), this._signalHostChanged.dispatch({

    oldHost: n,
    newHost: t
}))
}
}, {

key: "_checkParamValid",
value: function(e) {

    if (!e.position) return !1;
    if (this._hostFaces  &&  e.pickResults.length) {

        var t = e.pickResults[0].viewObject.entity;
        if (t instanceof d.HSCore.Model.Face  &&  t.getMaster() instanceof d.HSCore.Model.Wall) return this._hostFaces.includes(t)
    }
return !0
}
}, {

key: "_isContentMoved",
value: function() {

    var e = this,
    t = this._saved.find((function(t) {

        return t.content   == =  e._firstContent
    }));
return !t.position.equals(this._firstContent)  ||  t.host  ! ==   this._firstContent.host
}
}, {

key: "_movingBegin",
value: function(e) {

    this._checkALtKeyToDuplicateContent(e.event), this._createMoveRequest();
    var t = this._is2D ? e.position  ||  [] : [this._firstContent.x, this._firstContent.y, this._firstContent.z + d.HSCore.Util.Content.getAltitude(this._firstContent)];
    this._basePoint = new u.Vector3(t[0], t[1], t.length > 2 ? t[2] : 0)
}
}, {

key: "_preMoving",
value: function(e) {
}
}, {

key: "_postMoving",
value: function(e) {

    this._changeCursorStatus()
}
}, {

key: "_movingEnd",
value: function(e) {

    this._cleanMoveContentGizmo()
}
}, {

key: "_move",
value: function(e) {

    var t = this;
    this._replaceParent(e.pickedLayer);
    var n = this._getMoveOffsetAndOptions(e),
    a = n.offset,
    o = n.op;
    this._updatePosition(a, o), this._isCanDoSnapping()  &&  this._doSnapping(o, this._firstContent.z);
    var i = this._saved.find((function(e) {

        return e.content   == =  t._firstContent
    })),
r = new u.Vector3(this._firstContent).subtract(i.position);
this._moveRequest  &&  this._moveRequest.onReceive(f.OptionTypeEnum.Translate, {

    offset: r
}), this._replaceHost(e)
}
}, {

key: "_getMoveOffsetAndOptions",
value: function(e) {

    var t = e.offset,
    n = e.position;
    if (!t) {

        t = [n[0] - this._basePoint.x, n[1] - this._basePoint.y];
        var a = void 0,
        o = 0;
        n.length > 2  &&  (this._firstContent.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingPanelAttached)  &&  (o = this._firstContent.ZLength), a = n[2] - this._basePoint.z - o), void 0  ! ==   a  &&  p.HSApp.Util.Content.isZMoveable(this._firstContent)  &&  t.push(a)
    }
return e.modelToScreen  &&  (this._snapOffset = 15 / e.modelToScreen), {

    offset: t,
    op: {

        ctrlKey: e.event.ctrlKey,
        shiftKey: e.event.shiftKey,
        altKey: e.event.altKey,
        vectors: e.vectors,
        linearMove: e.linearMove,
        mousePosition: {

            x: n[0],
            y: n[1],
            z: this._basePoint.z
        },
    pickedLayer: e.pickedLayer ? e.pickedLayer : this._app.floorplan.scene.activeLayer,
    pickResults: e.pickResults
}
}
}
}, {

key: "_updatePosition",
value: function(e, t) {

    var n = this._firstContent,
    a = u.Vector3.O();
    a.x = e[0], a.y = e[1];
    var o = e[2] - d.HSCore.Util.Content.getAltitude(n);
    o < -n.z  &&  !t.ctrlKey  &&  (o = -this._basePoint.z), a.z = o;
    var i = this._getInvalidDir();
    if (i) {

        var r = i.multiply(a.dot(i));
        a.subtract(r)
    }
n.x = this._basePoint.x + a.x, n.y = this._basePoint.y + a.y, n.z = this._basePoint.z + a.z
}
}, {

key: "_isCanDoSnapping",
value: function() {

    return !0
}
}, {

key: "_getInvalidDir",
value: function() {

    if (this._hostFaces) {

        var e = this._hostFaces[0].surfaceObj.surface;
        return e.isPlane() ? e.getNorm() : void 0
    }
}
}, {

key: "_createMoveRequest",
value: function() {

    this._moveRequest = this.context.transManager.createRequest(HSFPConstants.RequestType.TransformInHardDecoration, [this._saved])
}
}, {

key: "_saveOriginalData",
value: function() {

    var e = this;
    this._contents.forEach((function(t) {

        e._saved.push({

            content: t,
            position: new u.Vector3(t),
            scale: new u.Vector3(t.XScale, t.YScale, t.ZScale),
            rotation: new u.Vector3(t.XRotation, t.YRotation, t.ZRotation),
            host: e._firstContent.getHost(),
            parent: e._firstContent.getUniqueParent()
        })
}))
}
}, {

key: "_checkALtKeyToDuplicateContent",
value: function(e) {

    if (e  &&  e.altKey) {

        var t = this._app.selectionManager.selected(),
        n = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput),
        a = this.mgr.createCommand(HSFPConstants.CommandType.Paste, [{

                userinputPlugin: n,
                floorplan: this._app.floorplan,
                app: this._app,
                selectedContents: t,
                altKey: this._altKeyDown
            }]);
    this.mgr.execute(a)
}
}
}, {

key: "_allowToPlace",
value: function() {

    return !0
}
}, {

key: "_getHost",
value: function(e) {

    var t, n;
    this._snappedEntity ? t = this._snappedEntity : (n = this._is2D ? this._firstContent.getHost() : d.HSCore.Util.Content.getFloorContentIn(this._firstContent, e.pickedLayer), t = e.host  ||  n);
    return t
}
}, {

key: "_showTipView",
value: function(e, t) {

    var n = this._app.floorplan.scene.activeLayer.structureFaces;
    if (e  &&  e instanceof d.HSCore.Model.Face  &&  n.includes(e)  &&  p.HSApp.Util.Content.isContentAutoFitEnable(this._firstContent, !0, !1)) {

        var a = ResourceManager.getString("livehint_content_stop_snap");
        updateMouseTips(a, {

            x: t.event.clientX,
            y: t.event.clientY
        })
} else updateMouseTips();
var o = this._app.cmdManager.current.type;
o  ! ==   HSFPConstants.CommandType.PasteSequence  &&  o  ! ==   HSFPConstants.CommandType.PlaceProduct  &&  o  ! ==   HSFPConstants.CommandType.DuplicateSequence  ||  !this._app.is3DViewActive() ? this._mouseTip  ||  updateMouseTips() : updateMouseTips(this._mouseTip, {

    x: t.event.clientX,
    y: t.event.clientY
})
}
}, {

key: "_changeCursorStatus",
value: function() {

    var e = this._app.getActive2DView(),
    t = e.context.cursorStatus;
    e  &&  !this._allowToPlace() ? (this._oldCursor = !this._oldCursor  &&  t._cursorStatus, t.setCurrentStatus(p.HSApp.View.CursorEnum.notallowed)) : t.releaseStatus()
}
}, {

key: "_isSupportImagePreview",
value: function() {

    return !1
}
}, {

key: "_getRequest",
value: function() {

    var e = [];
    return this._moveRequest  &&  e.push(this._moveRequest), e
}
}, {

key: "_terminateCmd",
value: function() {

    var e = this;
    if (arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0]) return this._session  &&  this._session.abort(), void this.mgr.cancel(this);
    if (this._isContentMoved()) {

        if (!this._allowToPlace()) return;
        var t = this._saved.find((function(t) {

            return t.content   == =  e._firstContent
        })),
    n = new u.Vector3(this._firstContent).subtract(t.position);
    this._firstContent.x = t.position.x, this._firstContent.y = t.position.y, this._firstContent.z = t.position.z, this._moveRequest  &&  this._moveRequest.onReceive(f.OptionTypeEnum.Translate, {

        offset: n
    });
var a = this.context.transManager,
o = this._getRequest();
if (o.length > 1) {

    var i = a.createRequest(HSConstants.RequestType.Composite, [o]);
    a.commit(i)
} else 1   == =  o.length  &&  a.commit(o[0]);
this.mgr.complete(this)
} else this.mgr.cancel(this)
}
}, {

key: "_doSnapping",
value: function(e, t, n) {

    var a = this;
    if (this._snappingHelper) {

        this._snappingHelper.activateLayer(e.pickedLayer);
        var o = this._app.primaryViewMode  ! ==   p.HSApp.View.ViewModeEnum.FirstPerson,
        i = d.HSCore.Util.Room.getRoomContentIn(this._firstContent);
        if (this._hostFaces) {

            var r = e.pickResults.find((function(e) {

                return e.viewObject.entity instanceof d.HSCore.Model.Face
            }));
        if (!r  ||  !this._hostFaces.includes(r.viewObject.entity)) return
    }
var l = {

    snapOffset: this._snapOffset,
    autoFitEnable: this._autoFitDirectionEnable,
    ignoreSnapOffset: this._ignoreSnapOffset,
    vectors: e.vectors,
    notZ: n,
    fixedZValue: n ? t : void 0,
    freeMove: e.ctrlKey,
    stretchInSpace: e.altKey,
    constraintInRoom: this._constraintInRoom,
    constraintInPolygon: !1,
    polygon: void 0,
    room: i,
    trySnapToAllContents: o,
    defaultGround: !1,
    pickResults: e.pickResults,
    linearMove: e.linearMove,
    mousePosition: e.mousePosition,
    manipulationType: this._option.moveby,
    draggingGizmo: !0
},
s = this._snappingHelper.doSnapping(l),
c = !1;
if (s  &&  s.length > 0  &&  (c = s.some((function(e) {

    if (!e  ||  !e.host) return !1;
    var t = e.host;
    return a._hostFaces ? a._hostFaces.includes(t) : !!p.HSApp.Util.Content.isAppropriateHost(a._firstContent, t)  &&  (a._snappedEntity = t, !0)
}), this), !c  &&  this._is2D)) {

var u = s.find((function(e) {

    return e.host instanceof d.HSCore.Model.Floor  ||  e.host instanceof d.HSCore.Model.Ceiling
}));
u  &&  (this._snappedEntity = u.host, c = !0)
}
this._signalMoveSnapped.dispatch(s), c  ||  (this._snappedEntity = void 0)
}
}
}, {

key: "_createGizmo",
value: function() {

    if (this._app.getMouseOnView().is2DView()) {

        var e = this._app.getActive2DView(),
        t = e.gizmoManager;
        this._moveContentGizmo = new g.default(e.context, e.displayLayers.temp, this), t.addGizmo(this._moveContentGizmo)
    }
}
}, {

key: "_cleanMoveContentGizmo",
value: function() {

    this._moveContentGizmo  &&  (this._moveContentGizmo.cleanup(), this._app.getActive2DView().gizmoManager.removeGizmo(this._moveContentGizmo))
}
}, {

key: "_initPickInfo",
value: function() {

    if (!this._is2D) {

        var e = this._app.getActive3DView();
        e  &&  e.setDragMoveEntityCenterPos(this._getEntityCenterPos())
    }
}
}, {

key: "_getEntityCenterPos",
value: function() {

    var e = new THREE.Vector3,
    t = d.HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this._firstContent);
    return e.applyMatrix4(t), e.setZ(e.z + d.HSCore.Util.Content.getAltitude(this._firstContent)), e
}
}, {

key: "_initSnapping",
value: function() {

    var e = this;
    this._snappingHelper = new p.HSApp.Snapping.Helper(this._firstContent);
    var t = this._getSnappingStrategies(),
    n = t.strategies,
    a = t.option,
    o = n.map((function(t) {

        var n = a[t.ClassName] ? a[t.ClassName].doSnappingCallback : void 0,
        o = a[t.ClassName] ? a[t.ClassName].vialidatorCallback : void 0;
        return new t(e._firstContent, e._snappingHelper, n, o)
    }));
this._snappingHelper.strategies = o
}
}, {

key: "_getSnappingStrategies",
value: function() {

    return {

        strategies: p.HSApp.Snapping.getContentSnappingStrategies(this._firstContent, this._option ? this._option.viewType : void 0),
        option: {
        }
}
}
}])
}(p.HSApp.Cmd.Command)
}
