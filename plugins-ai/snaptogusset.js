/**
 * Module: SnapToGusset
 * Original ID: 680089
 * Exports: SnapToGusset
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(518193),
p = n(635589),
d = a(n(601550)),
g = n(815362),
f = n(796005),
m = n(527821);

function h(e, t) {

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
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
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
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var S = {

    invalidCustomizedFeatureWall: "cmdMoveContent.invalidCustomizedFeatureWall.doNotShowLivehint",
    invalidCustomizedPlatform: "cmdMoveContent.invalidCustomizedPlatform.doNotShowLivehint",
    invalidCustomizedFloor: "cmdMoveContent.invalidCustomizedFloor.doNotShowLivehint",
    invalidCustomizedFurniture: "cmdMoveContent.invalidCustomizedFurniture.doNotShowLivehint",
    invalidCustomizedFixedFurniture: "cmdMoveContent.invalidCustomizedFixedFurniture.doNotShowLivehint",
    invalidCustomizedPersonalizedModel: "cmdMoveContent.invalidCustomizedPersonalizedModel.doNotShowLivehint",
    snapUnitToFrame: "CmdMoveBoardInCabinet.SnapUnitToFrame.PressAltToStretchLivehint"
};
t.default = function(e) {

    function t(e, n, a) {

        var i,
        r;
        return (0, o.default)(this, t),
        (i = v(this, t))._app = u.HSApp.App.getApp(),
        i.content = e,
        e  &&  e.refreshBoundInternal  &&  e.refreshBoundInternal(),
        i.moveContentGizmo = null,
        i.output = {

            content: i.content
        },
    i._targetPosition = n,
    i._option = a,
    i.snappedEntity = void 0,
    i.snapScreenOffset = 15,
    i.defaultSnapOffset = p.HSCore.Util.Content.isSwitchSocket(i.content) ? .02 : .1,
    i.snapOffset = i.defaultSnapOffset,
    i.isAutoFit = !1,
    i.canDoAutoFit = !1,
    i.dragged = !1,
    i.dragByMouseMove = !1,
    i.isArrowKey = !!i._option  &&  i._option.isArrowKey,
    i.currentReplaceTarget = void 0,
    i.replaceContents = [],
    a  &&  a.onPasteSequence  &&  (i.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Wainscot)  ||  p.HSCore.Util.Content.isWallOpening(i.content))  &&  (i._targetPosition.z = i.content.z),
    i.signalHostChanged = new p.HSCore.Util.Signal,
    i.signalMoveSnapped = new p.HSCore.Util.Signal,
    i._localStorage = new u.HSApp.Util.Storage("hsw.cmd.content.cmdmovecontent"),
    i.snappingResult = void 0,
    i.mouseTip = void 0,
    i._session = null,
    i.altKeyDown = !1,
    e instanceof p.HSCore.Model.Door ? i.mouseTip = ResourceManager.getString("mousetips_replace_door") : (e instanceof p.HSCore.Model.Window  ||  e instanceof p.HSCore.Model.CornerWindow)  &&  (i.mouseTip = ResourceManager.getString("mousetips_replace_window")),
    e instanceof p.HSCore.Model.Door  ||  e instanceof p.HSCore.Model.Window  &&  !e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.BayWindow) ? r = e.getPocket() : e instanceof p.HSCore.Model.POrdinaryWindow  &&  (r = e.getWindowPockets()[0]),
    i.dirtyPocketSideOnMoveEnd = r  &&  r.side   == =  r.getDefaultSide(),
    i.highLightNCustomizedBackgroundId = void 0,
    i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e) {

            this.content instanceof p.HSCore.Model.CornerWindow  &&  (this.content.needUpdate = !1);
            var t = this.context.transManager;
            if (this._session = t.startSession(), !this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  ||  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  (this.sketch2dInputControlVisible = this._app.appSettings.getViewItem("sketch2dInputControlVisible"), this.sketch2dInputControlVisible  &&  this._app.appSettings.setViewItem("sketch2dInputControlVisible", !1)), this._saveRestoreData(), this._targetPosition) return this.moveto(this._targetPosition), void this._onComplete(this._targetPosition);
            var n = this._app.getActive3DView();
            n  &&  n.setTrackingEntity(this.content), n  &&  n.setDragMoveEntityCenterPos(this._getEntityCenterPos());
            var a = Object.assign(this._option  ||  {
            }, e  ||  {
        });
    this.constraintInRoom = !!a  &&  !!a.constraintInRoom, this.ignoreSnapOffset = a ? a.ignoreSnapOffset : this.ignoreSnapOffset, this.keepZAxis = !a  ||  !1  ! ==   a.keepZAxis;
    var o = !a  ||  !1  ! ==   a.select;
    this.autoFitDirectionEnable = a  &&  void 0  ! ==   a.autoFitDirectionEnable ? !!a.autoFitDirectionEnable : u.HSApp.Util.Content.isContentAutoFitEnable(this.content);
    var i = this.content.z,
    r = this.content.getUniqueParent();
    if (i  +=  this._app.floorplan.scene.getLayerAltitude(r), this.basePoint = {

        x: this.content.x,
        y: this.content.y,
        z: i
    }, this.beginPoint = {

    x: this.content.x,
    y: this.content.y,
    z: i
}, this.content.isSimulated) {

var l = t.createRequest(HSFPConstants.RequestType.RestoreSoftCloth, [this.content]);
t.commit(l)
}
this.snappingHelper = new u.HSApp.Snapping.Helper(this.content);
var s = this._getSnappingStrategies(this.snappingHelper);
if (this.snappingHelper.strategies = s, o) {

    var c = u.HSApp.Selection.Manager;
    u.HSApp.Util.Selection.hasOnlySelected(this.content)  ||  (c.unselectAll(), c.select(this.content))
}
this._onBeginMoveCeilingContent(), this._createGizmo(), this._getReplaceContents(this.content)
}
}, {

key: "onComplete",
value: function() {

    this._setNCPContentDraggingEnd(), this._session  &&  this._session.commit(), this.snappingHelper  &&  this.snappingHelper.strategies.forEach((function(e) {

        e.clean()
    }))
}
}, {

key: "onCancel",
value: function() {

    this._setNCPContentDraggingEnd(), this._session  &&  this._session.end(), this.snappingHelper  &&  this.snappingHelper.strategies.forEach((function(e) {

        e.clean()
    }))
}
}, {

key: "_getEntityCenterPos",
value: function() {

    var e = new THREE.Vector3,
    t = p.HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.content);
    return e.applyMatrix4(t), e.setZ(e.z + p.HSCore.Util.Content.getAltitude(this.content)), e
}
}, {

key: "_createGizmo",
value: function() {

    var e = this._app.getActive2DView(),
    t = e.gizmoManager;
    this.moveContentGizmo = new d.default(e.context, e.displayLayers.temp, this), t.addGizmo(this.moveContentGizmo)
}
}, {

key: "_onBeginMoveCeilingContent",
value: function() {

    if (this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Ceiling)) {

        var e = this._app.floorplan.scene.activeLayer;
        this._startRegionHost = p.HSCore.Util.Content.getCeilingContentIn(this.content, e), this._moveCeilingBegin = !0
    }
}
}, {

key: "moveBoard",
value: function(e, t, n) {

    if (e.contentType) {

        var a = e.detectedObjs.cabinet;
        if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CabinetHorizontalBoard)) {

            if (n[2]) {

                var o = p.HSCore.Util.Layer.getEntityBaseHeight(e);
                e.z = t.z - o + n[2], e.z < a.z + .02  &&  (e.z = a.z + .02)
            }
        return !1
    }
return e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CabinetVerticalBoard)  &&  (e.x = t.x + n[0], e.y = t.y + n[1]), !0
}
}
}, {

key: "move",
value: function(e, t) {

    var n = this.content,
    a = t.shiftKey  &&  this.keepZAxis  ||  this._option  &&  this._option.forceKeepZAxis,
    o = n.z;
    this._updateContentPosition(e, a, t), this.isCanDoSnapping()  &&  this._doSnapping(o, a, t), this.content instanceof p.HSCore.Model.Door  &&  !this.content.getPocket()  &&  this.content.forEachFace((function(e) {

        e.dirtyGeometry()
    }))
}
}, {

key: "_updateContentPosition",
value: function(e, t, n) {

    var a = this.content,
    o = this.basePoint;
    if (!a.detectedObjs  ||  !a.detectedObjs.placed  &&  a.inFrame) {

        if (a.x = o.x + e[0], a.y = o.y + e[1], e[2]  &&  !t) {

            var i = o.z + e[2] - p.HSCore.Util.Content.getAltitude(this.content);
            i < 0  &&  !n.ctrlKey  &&  (i = 0), p.HSCore.Util.Math.nearlyEquals(a.z, i)  ||  (a.z = i)
        }
} else t = this.moveBoard(a, o, e)
}
}, {

key: "_doSnapping",
value: function(e, t, n) {

    var a = this,
    o = this.constraintInRoom,
    i = !1,
    r = void 0;
    if (o  &&  n.pickResults  &&  n.pickResults.length > 0) {

        var l = n.pickResults[0].viewObject.entity;
        if (l instanceof p.HSCore.Model.Face) {

            var s = l.getUniqueParent();
            if (p.HSCore.Util.Content.isWallNiche(s)) {

                o = !1, i = !0;
                var c = u.HSApp.App.getApp().geometryManager,
                d = s.getBottomFace();
                r = (r = c.getGeometryObject(d.id).provider.getFacePath(d)).map((function(e) {

                    return e.multiply(new THREE.Vector3(s.XScale, s.YScale, s.ZScale)), e.applyAxisAngle(new THREE.Vector3(0, 0, 1), THREE.Math.degToRad(-s.rotation)), e.add(s)
                }))
        }
}
}
if (this.snappingHelper) {

    this.snappingHelper.activateLayer(n.pickedLayer);
    var g = this._app.primaryViewMode  ! ==   u.HSApp.View.ViewModeEnum.FirstPerson,
    f = p.HSCore.Util.Room.getRoomContentIn(this.content),
    m = this.snappingHelper.doSnapping({

        snapOffset: this.snapOffset,
        autoFitEnable: this.autoFitDirectionEnable,
        ignoreSnapOffset: this.ignoreSnapOffset,
        vectors: n.vectors,
        notZ: t,
        fixedZValue: t ? e : void 0,
        freeMove: n.ctrlKey,
        stretchInSpace: n.altKey,
        constraintInRoom: o,
        constraintInPolygon: i,
        polygon: r,
        room: f,
        trySnapToAllContents: g,
        defaultGround: n.defaultGround,
        freeMoveSnap: n.freeMoveSnap,
        pickResults: n.pickResults,
        linearMove: n.linearMove,
        mousePosition: n.mousePosition,
        manipulationType: this._option.moveby
    });
this.snappingResult = m;
var h, y = !1;
if (m  &&  m.length > 0)
if (y = m.some((function(e) {

    if (!e  ||  !e.host) return !1;
    var t = e.host;
    return !!u.HSApp.Util.Content.isAppropriateHost(a.content, t)  &&  (a.snappedEntity = t, !0)
}), this), !y  &&  "2d"   == =  (null   == =  (h = this._option)  ||  void 0   == =  h ? void 0 : h.viewType)) {

var v = m.find((function(e) {

    return e.host instanceof p.HSCore.Model.Floor  ||  e.host instanceof p.HSCore.Model.Ceiling
}));
v  &&  (this.snappedEntity = v.host, y = !0)
}
this.signalMoveSnapped.dispatch(m), y  ||  (this.snappedEntity = void 0)
}
}
}, {

key: "moveto",
value: function(e) {

    var t = this.content;
    void 0  ! ==   e.x  &&  (t.x = e.x), void 0  ! ==   e.y  &&  (t.y = e.y), void 0  ! ==   e.z  &&  (t.z = e.z < 0 ? 0 : e.z)
}
}, {

key: "restoreContentParameters",
value: function() {

    if (this.saved  &&  this.saved.parameters) {

        var e = this.content.parameters.indent;
        Object.assign(this.content.parameters, this.saved.parameters), this.content.parameters.indent = e
    }
}
}, {

key: "restoreOpeningDatas",
value: function() {

    this.saved  &&  p.HSCore.Util.Content.isWallOpening(this.content)  &&  (this.content.XScale = this.saved.XScale, this.content.YScale = this.saved.YScale, this.content.ZScale = this.saved.ZScale)
}
}, {

key: "_getHost",
value: function(e) {

    var t;
    if (this.content instanceof p.HSCore.Model.CornerWindow) t = this.snappedEntity;
    else if (this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Ceiling)) {

        if (!(t = this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  !this._app.activeEnvironment.face ? this.snappedEntity  ||  this.content.getHost() : this._app.activeEnvironment.face)) {

            var n = this.content.getUniqueParent(),
            a = n  &&  p.HSCore.Util.Room.getRoomContentIn(this.content, n),
            o = a  &&  this._app.geometryManager.getFaceRoomInfo(a);
            t = o  &&  o.ceilingFace
        }
} else {

var i;
if (!this.snappedEntity  ||  this.snappedEntity.customizationContentType  &&  this.snappedEntity.customizationContentType.includes(f.CustomizationContentType.RoomDoor)) i = this._option  &&  this._option.viewType  &&  "2d"   == =  this._option.viewType  ||  (this.content instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallUnit)  &&  this._option  &&  ("contentmovement"   == =  this._option.moveby  ||  "contentlift"   == =  this._option.moveby) ? this.content.getHost() : p.HSCore.Util.Content.getFloorContentIn(this.content, e.pickedLayer), t = e.host  ||  i;
else t = this.snappedEntity
}
for (; this.content instanceof p.HSCore.Model.Group  &&  null  ! ==   (r = t)  &&  void 0  ! ==   r  &&  r.group;) {

    var r;
    t = t.group
}
return t
}
}, {

key: "_addToHost",
value: function(e) {

    if (!(!this.content instanceof p.HSCore.Model.Content)) {

        var t = this.content.getHost();
        t  !=  e  &&  (e  &&  this.content instanceof p.HSCore.Model.Group  &&  this.content.hasMember  &&  this.content.hasMember(e)  ||  (this.restoreContentParameters(), this.restoreOpeningDatas(), this.content.assignTo  &&  this.content.assignTo(e), this.signalHostChanged.dispatch({

            oldHost: t,
            newHost: e
        })))
}
}
}, {

key: "_showTipView",
value: function(e, t) {

    var n = !1,
    a = this._app.floorplan.scene.activeLayer.structureFaces;
    if (e  &&  a.includes(e)  &&  u.HSApp.Util.Content.isContentAutoFitEnable(this.content, !0, !1)) {

        var o = ResourceManager.getString("livehint_content_stop_snap");
        updateMouseTips(o, {

            x: t.event.clientX,
            y: t.event.clientY
        }), n = !0
} else updateMouseTips(), n = !1;
var i = this._app.cmdManager.current.type;
return i  ! ==   HSFPConstants.CommandType.PasteSequence  &&  i  ! ==   HSFPConstants.CommandType.PlaceProduct  &&  i  ! ==   HSFPConstants.CommandType.DuplicateSequence  ||  !this._app.is3DViewActive() ? this.mouseTip  &&  (updateMouseTips(), n = !1) : (updateMouseTips(this.mouseTip, {

    x: t.event.clientX,
    y: t.event.clientY
}), n = !0), n
}
}, {

key: "_replaceDoorOrWindow",
value: function() {

    var e = this.currentReplaceTarget;
    if (e)
    if (e.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent), e instanceof p.HSCore.Model.CornerWindow) {

        var t = e.getWindowPockets();
        0  ! ==   t.length  &&  t.forEach((function(e) {

            e.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent)
        }))
} else {

var n = e.getPocket();
n  &&  n.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent)
}
if (e = this.currentReplaceTarget = this.findReplaceDoorOrWindow(this.content, e))
if (e.setFlagOn(p.HSCore.Model.ContentFlagEnum.transparent), e instanceof p.HSCore.Model.CornerWindow) {

    var a = e.getWindowPockets();
    0  ! ==   a.length  &&  a.forEach((function(e) {

        e.setFlagOn(p.HSCore.Model.ContentFlagEnum.transparent)
    }))
} else {

var o = e.getPocket();
o  &&  o.setFlagOn(p.HSCore.Model.ContentFlagEnum.transparent)
}
}
}, {

key: "_changeCursorStatus",
value: function() {

    var e = this._app.getActive2DView(),
    t = e.context.cursorStatus;
    e  &&  !this.allowToPlace(this.content) ? (this.oldCursor = !this.oldCursor  &&  t._holdingStatus, t.releaseStatus(), t.holdingStatus(u.HSApp.View.CursorEnum.notallowed)) : (t.releaseStatus(), this.oldCursor  &&  t.holdingStatus(this.oldCursor))
}
}, {

key: "_terminateCmd",
value: function(e, t) {

    var n = this;
    if (this.isContentMoved()) {

        if (!this.allowToPlace(this.content)) return this.dragByMouseMove = !0, this._showInvalidContentPositionLivehint(this.content), !1;
        if (this.isSupportImagePreview(this.content)  &&  this.destroyMiniImagePreview(), this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Ceiling)  &&  !this.content.contentType.isTypeOf([p.HSCatalog.ContentTypeEnum.GypsumCeiling, p.HSCatalog.ContentTypeEnum.CeilingMolding])  &&  this.tryApplyCeiling(t), this.isShowMessageBox) this.isShowMessageBox = !1;
        else if (2   == =  t.event.button  &&  this._app.cmdManager.current.type   == =  HSFPConstants.CommandType.DuplicateSequence  &&  this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_tubeLamp)) this._app.cmdManager.cancel();
        else {

            var a = function() {

                if (n.currentReplaceTarget  &&  n.context.app.is3DViewActive()) n._onComplete(null, null, !1);
                else if (n.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Ceiling)) {

                    var e = n.getTargetPolygonInfo(t),
                    a = e.polygon,
                    o = e.targetFace2d;
                    n._onComplete(null, null, n._checkMoveInValid(t), a, o)
                } else n._onComplete(null, null, n._checkMoveInValid(t))
        },
    o = t.entity instanceof p.HSCore.Model.Opening,
    i = u.HSApp.PaintPluginHelper.Util.MixPaintUtil;
    (!o  ||  i  &&  !i.disconnectFaceGroupWithPrompt([t.entity], void 0, a.bind(this)))  &&  a()
}
this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Ceiling)  &&  setTimeout((function() {

    u.HSApp.Selection.Manager.unselectAll(), u.HSApp.Selection.Manager.select(n.content)
}))
} else {

if (this.isSupportImagePreview(this.content)  &&  this.destroyMiniImagePreview(), "mouseup"   == =  e) return !1;
if ("click"   == =  e) return !0;
this.mgr.cancel(this)
}
}
}, {

key: "_saveRestoreData",
value: function() {

    this.saved = {

        x: this.content.x,
        y: this.content.y,
        z: this.content.z,
        rotation: this.content.rotation,
        XRotation: this.content.XRotation,
        YRotation: this.content.YRotation,
        XScale: this.content.XScale,
        YScale: this.content.YScale,
        ZScale: this.content.ZScale,
        host: this.content.getHost(),
        parent: this.content.getUniqueParent()
    }, this.content.parameters  &&  this.content instanceof p.HSCore.Model.CornerWindow  &&  (this.saved.parameters = Object.assign({
}, this.content.parameters))
}
}, {

key: "isContentMoved",
value: function() {

    return !p.HSCore.Util.Math.nearlyEquals(this.saved.x, this.content.x)  ||  !p.HSCore.Util.Math.nearlyEquals(this.saved.y, this.content.y)  ||  !p.HSCore.Util.Math.nearlyEquals(this.saved.z, this.content.z)  ||  this.saved.host  ! ==   this.content.getHost()
}
}, {

key: "allowToPlace",
value: function(e) {

    if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedFloor)  ||  e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedFixedFurniture)) {

        var t = e.getHost();
        if (!t  ||  !(t instanceof p.HSCore.Model.Face  ||  t instanceof p.HSCore.Model.Wall)) return !1
    } else if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedPlatform)  &&  !e.getHost()) return !1;
return !0
}
}, {

key: "isDraggable",
value: function() {

    if (!this.content) return !1;
    var e = this.content.contentType;
    return !!e  &&  (e.isTypeOf(p.HSCatalog.ContentTypeEnum.Beam) ? !this._app.is3DViewActive() : (!(0, m.envNeedDealCookSinkDimension)()  ||  !(0, m.ContentisCookSink)(this.content))  &&  !e.isTypeOf(p.HSCatalog.ContentTypeEnum.Countertop))
}
}, {

key: "duplicateContent",
value: function() {

    var e = this._app.selectionManager.selected(),
    t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput),
    n = this.mgr.createCommand(HSFPConstants.CommandType.Paste, [{

            userinputPlugin: t,
            floorplan: this._app.floorplan,
            app: this._app,
            selectedContents: e,
            altKey: this.altKeyDown
        }]);
this.mgr.execute(n)
}
}, {

key: "checkALtKeyToDuplicateContent",
value: function(e) {

    e  &&  e.altKey  &&  (this.altKeyDown = e.altKey, this.duplicateContent(), this.altKeyDown = !1)
}
}, {

key: "onReceive",
value: function(e, n) {

    var a;
    switch (this.viewType = n.viewType, e) {

        case "dragstart":
        if (this._startedByMouseMove) return !0;
        if (!this.isDraggable()  ||  !n.position) return this.mgr.cancel(this), !1;
        this.checkALtKeyToDuplicateContent(n.event), this.handlePosition(n);
        var o = n.viewType  &&  "2d"   == =  n.viewType ? n.position  ||  [] : [this.content.x, this.content.y, this.content.z + p.HSCore.Util.Content.getAltitude(this.content)];
        return this.beginPoint = {

            x: o[0],
            y: o[1],
            z: o.length > 2 ? o[2] : 0
        }, p.HSCore.Util.Content.isWallOpening(this.content)  &&  (this.content._preViewParam = !0), this.dragged = !0, !0;
    case "mousemove":
    if (this._renderMiniImagePreviewForSoftCloth(n), this.dragged  &&  !this.dragByMouseMove) return !1;
    this.dragged  ||  (this._startedByMouseMove = !0);
    case "dragmove":
    if (this._setNCPContentDragging(), !n.position) return !1;
    if (this.handlePosition(n), this.isAutoFit) return this.isAutoFit = !1, !1;
    this._renderMiniImagePreviewForSoftCloth(n), this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall)  &&  this.highLightBackground();
    var i = this._getMoveOffsetAndOptions(n);
    a = i.op, this.move(i.offset, a);
    var r = this._getHost(n);
    !a.ctrlKey  &&  r  &&  (this.isAutoFit = this._autoFitContent(r, n.host));
    var l = !0;
    return this.isCanDoSnapping()  &&  (l = !this._showTipView(r, n)), this._option.showDefaultTip  &&  l  &&  updateMouseTips(ResourceManager.getString("content_move_tooltips"), {

        x: n.event.clientX,
        y: n.event.clientY
    }), this._replaceDoorOrWindow(), (r instanceof p.HSCore.Model.DAssembly  ||  r instanceof p.HSCore.Model.DContent  ||  r instanceof p.HSCore.Model.DExtruding)  &&  (r = p.HSCore.Util.Entity.getRootEntity(r)), this._addToHost(r), this._changeCursorStatus(), this.content.inFrame  &&  this._showInvalidContentPositionLivehint(this.content), this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Ceiling)  &&  this._highLightCeiling(n), this.content instanceof p.HSCore.Model.NCustomizedStructure  &&  (this.content.isWallPart()  ||  this.content.refreshFaces()), !0;
case "mousedown":
return !1;
case "mouseup":
case "click":
if (n.event  &&  3   == =  n.event.which) return this.mgr.cancel(), !1;
case "dragend":
return this.clearOpeningPreview(), p.HSCore.Util.Content.isWallOpening(this.content)  &&  this.content.refreshBothWallFaceGeometry(), this.content instanceof p.HSCore.Model.NCustomizedStructure  &&  (this.content.isWallPart() ? this.content.parent.roomBuilder.build() : this.content.refreshFaces(), this.content.dirtyGeometry()), this._terminateCmd(e, n), this._replaceParent(n.pickedLayer), this.dragByMouseMove = !1, this._onEndMoveCeilingContent(), this._option.isAutoHeight  &&  this.autoHeightByLayerHeight(), !n.trackingMouse;
case "moveto":
return this.moveto(n.position), this.isContentMoved() ? this._onComplete() : this.mgr.cancel(this), !0;
case "keydown":
if (this.isArrowKey) {

    var s = n.keyCode,
    c = (this.content instanceof p.HSCore.Model.Opening  ||  this.content instanceof p.HSCore.Model.CustomizedModel  ||  this.content instanceof p.HSCore.Model.CornerWindow  ||  this.content instanceof p.HSCore.Model.Window  ||  this.content instanceof p.HSCore.Model.BayWindow  ||  this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Wainscot))  &&  this.content._host instanceof p.HSCore.Model.Wall,
    u = this.content instanceof p.HSCore.Model.Opening  &&  this.content._host instanceof p.HSCore.Model.Wall,
    d = this._moveContent(s, c),
    g = d ? [d.x, d.y, d.z] : [0, 0, 0];
    a = {

        ctrlKey: !0,
        shiftKey: n.event.shiftKey,
        altKey: n.event.altKey,
        vectors: n.vectors,
        constraintInRoom: !!u
    }, p.HSCore.Util.Content.isWallOpening(this.content)  &&  (this.content._preViewParam = !0), this.move(g, a)
}
case "keyup":
this.isArrowKey  &&  this.mgr.complete(this), n  &&  9   == =  n.keyCode  &&  this.highlightPath  &&  (this.highlightPath.hide(), this.highlightPath.remove(), this.highlightPath = void 0), n  &&  27   == =  n.keyCode  &&  p.HSCore.Util.Content.isWallOpening(this.content)  &&  (this.content._preViewParam = void 0, this.content.refreshBothWallFaceGeometry());
default:
return !!_(t, "onReceive", this, 3)([e, n])
}
}
}, {

key: "_onEndMoveCeilingContent",
value: function() {

    this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Ceiling)  &&  (this._moveCeilingBegin = void 0)
}
}, {

key: "_isTargetRoom",
value: function(e, t) {

    if (!e  &&  this._app.isAuxViewActive  &&  this._app.isAuxViewActive()) {

        var n = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
        a = n  &&  n.getTargetRoom();
        return (a  &&  p.HSCore.Util.Floor.getFloorCeiling(a))   == =  t
    }
return !0
}
}, {

key: "tryApplyCeiling",
value: function(e) {

    var t = this,
    n = this.getTargetPolygonInfo(e),
    a = n.polygon,
    o = n.hasArcLine,
    i = n.extrusionValueNotZero,
    r = n.targetFace2d,
    l = !((!t.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  ||  t.content.metadata.parameters.parametricCeilingType  ! ==   p.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CascadeCeiling  &&  t.content.metadata.parameters.parametricCeilingType  ! ==   p.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.PlaneCeiling)  &&  (!t.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  ||  JSON.parse(t.content.metadata.parametricMeta).parametricCeilingType  ! ==   p.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CascadeCeiling  &&  JSON.parse(t.content.metadata.parametricMeta).parametricCeilingType  ! ==   p.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.PlaneCeiling));
    if (i) return this._showInvalidContentPosition("customized_ceiling_no_zero_space"), void(this.isShowMessageBox = !0);
    if (o  &&  !l) return this._showInvalidContentPosition("customized_ceiling_no_arc_space"), void(this.isShowMessageBox = !0);
    var s = u.HSApp.Util.Content.getAllCeilingsInCurrentLayer(),
    c = [],
    d = {

        operation: p.HSCore.Util.Collision.ClipType.inter
    };
(s.forEach((function(e) {

    if (e.id  !=  t.content.id  &&  e.contentType.isSame(t.content.contentType)) {

        e.refreshBoundInternal  &&  e.refreshBoundInternal();
        var n = a  &&  p.HSCore.Util.Collision.ClipPolygon(ClipperLibInstance.scalePaths([a], 1e3), ClipperLibInstance.scalePaths([e.outline], 1e3), d);
        n  &&  n.length > 0  &&  (c.push(e), t.isShowMessageBox = !0)
    }
})), this.isShowMessageBox)  &&  MessageBox.create(ResourceManager.getString("ceiling_repeat_tip"), [ResourceManager.getString("cancel"), ResourceManager.getString("ceiling_repeat_tip_ok")], 1, {

title: ResourceManager.getString("ceiling_repeat_tip_title")
}).show((function(e) {

0   == =  e ? (t.deleteOldContents(c), u.HSApp.App.getApp().signalContextualtoolRefresh.dispatch(), u.HSApp.App.getApp().signalPropertyBarRefresh.dispatch(), t._onComplete(null, null, !1, a, r)) : t._app.cmdManager.current  &&  t._app.cmdManager.current.type   == =  HSFPConstants.CommandType.MoveContent ? (t.moveto(t.beginPoint), t.isContentMoved() ? t._onComplete() : t.mgr.cancel(t)) : t._app.cmdManager.cancel()
}))
}
}, {

key: "deleteOldContents",
value: function(e) {

    var t = this.context.transManager,
    n = this.context.app.environmentManager.isWallCeilingPlatformEnv(),
    a = [];
    if (e  &&  e.forEach((function(e) {

        if (e instanceof p.HSCore.Model.CustomizedFeatureModel  &&  n) {

            var o = t.createRequest(HSFPConstants.RequestType.CustomizedFeatureModel.ClearAll, [e]);
            a.push(o)
        } else {

        var i = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
        a.push(i)
    }
})), a.length > 1) {

var o = t.createRequest(HSConstants.RequestType.Composite, [a]);
t.commit(o)
} else 1   == =  a.length  &&  t.commit(a[0])
}
}, {

key: "getTargetPolygonInfo",
value: function(e) {

    var t, n, a = this,
    o = this._app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  this._app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel,
    i = p.HSCore.Util.Content.getCeilingContentIn(this.content, e.pickedLayer);
    if (!o  &&  !i) return {
    };
if (!(this.content  &&  this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling))  &&  this.content instanceof p.HSCore.Model.CustomizedModel) return {
};
if (!this._isTargetRoom(o, i)) return {
};
this._getAllSketchCeilingsInCurrentLayer().filter((function(e) {

    if (o) return e   == =  a._app.activeEnvironment.face.customizedFeatureModel;
    var t = e.bound;
    return a.content.x  >=  t.left  &&  a.content.x  <=  t.left + t.width  &&  a.content.y  >=  t.top  &&  a.content.y  <=  t.top + t.height
})).some((function(e) {

e.sketch.faces.some((function(o) {

    var i = p.HSCore.Util.Curve2d.isPointInsideFace2d(a.content, o);
    return i  &&  (t = o, n = e), i
}))
}));
var r = {

    hasArcLine: !1,
    targetFace2d: t
};
if (t) 0  ! ==   n.sketch.getExtrusionValue(t.id) ? r.extrusionValueNotZero = !0 : t.outerLoop.forEachChild((function(e) {

    e instanceof p.HSCore.Model.Line2d  ||  (r.hasArcLine = !0)
})), r.polygon = t.outerLoop.getDiscretePoints();
else {

    var l = i  &&  p.HSCore.Util.Ceiling.getFaceInnerPath(i);
    if (!l  ||  l.length < 3) return {
    };
l.push(l[0]), i.outerLoop.forEachCoEdge((function(e) {

    var t = e.edge;
    t  &&  t.isArcEdge()  &&  (r.hasArcLine = !0)
})), r.polygon = l
}
var s = r.polygon;
return p.HSCore.Util.Math.isSamePoint(s[0], s[s.length - 1])  ||  s.push(s[0]), r
}
}, {

key: "_highLightCeiling",
value: function(e) {

    var t = this.getTargetPolygonInfo(e).polygon;
    if (!t) return this.highlightPath  &&  this.highlightPath.hide(), void(this.highlightPath  &&  this.highlightPath.remove());
    var n = u.HSApp.View.SVG.Util.buildSvgPath(t),
    a = this._app.getActive2DView();
    this.highlightPath  ||  (this.highlightPath = a.context.path().attr({

        "stroke-width": 4,
        stroke: "#327DFF",
        fill: "url(res/view/svg/highlight_ceiling_pattern.svg)",
        "pointer-events": "none"
    })), this.highlightPath.attr({

    d: n
}), this.highlightPath.show()
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null)
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (this.miniImagePreviewCtrl  ||  (this.miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init()), this.miniImagePreviewCtrl  &&  e  &&  e.event) {

        this.miniImagePreviewCtrl.title = e.title;
        var t = e.event,
        n = {

            x: t.clientX,
            y: t.clientY
        };
    return this.miniImagePreviewCtrl.render(n), !0
}
return !1
}
}, {

key: "isSupportImagePreview",
value: function(e, t) {

    return e.contentType  &&  (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  (t  &&  t.isCatalogTrigger  ||  !t)  ||  e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_SoftCloth)  ||  e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.AdjustableArchWallOpening))
}
}, {

key: "_renderMiniImagePreviewForSoftCloth",
value: function(e) {

    if (this.isSupportImagePreview(this.content, e)) {

        if (this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_SoftCloth)) {

            var t = this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SoftClothCurtain) ? "plugin_place_soft_cloth_curtain" : "plugin_place_soft_cloth";
            e.title = ResourceManager.getString(t), this.renderMiniImagePreview(e)
        }
    "fp"  ==  u.HSApp.Config.TENANT  &&  this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.AdjustableArchWallOpening)  &&  (e.title = ResourceManager.getString("plugin_adjustable_arch_wall_opening"), this.renderMiniImagePreview(e))
}
}
}, {

key: "_getMoveOffsetAndOptions",
value: function(e) {

    var t;
    this._startedByMouseMove  ||  (t = e.offset);
    var n = e.position;
    if (!this.beginPoint) {

        var a, o = "2d"   == =  (null  ==  e ? void 0 : e.viewType) ? e.position : this.basePoint;
        this.beginPoint = {

            x: o[0],
            y: o[1],
            z: null  ! ==   (a = o[2])  &&  void 0  ! ==   a ? a : 0
        }
}
if (!t) {

    t = [n[0] - this.beginPoint.x, n[1] - this.beginPoint.y];
    var i = void 0,
    r = 0;
    n.length > 2  &&  (this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_CeilingPanelAttached)  &&  (r = this.content.ZLength), i = n[2] - this.beginPoint.z - r), void 0  ! ==   i  &&  u.HSApp.Util.Content.isZMoveable(this.content)  &&  t.push(i)
}
e.modelToScreen  &&  (this.snapOffset = this.snapScreenOffset / e.modelToScreen);
var l = {

    ctrlKey: e.event.ctrlKey,
    shiftKey: e.event.shiftKey,
    altKey: e.event.altKey,
    vectors: e.vectors,
    linearMove: e.linearMove,
    mousePosition: {

        x: n[0],
        y: n[1],
        z: this.beginPoint.z
    },
pickedLayer: e.pickedLayer ? e.pickedLayer : this._app.floorplan.scene.activeLayer,
pickResults: e.mouseOver
};
return this._replaceParent(e.pickedLayer), this.content.getHost() instanceof p.HSCore.Model.Wall  &&  (t = this._restrictOffsetBeforeMove(t, l)), {

    offset: t,
    op: l
}
}
}, {

key: "_moveContent",
value: function(e, t) {

    var n = this.calcMoveDirection(e, t);
    if (!p.HSCore.Util.Math.isSamePoint3(n, {

        x: 0,
        y: 0,
        z: 0
    })) return this.getMoveParam(n, t, e)
}
}, {

key: "_getReplaceContents",
value: function(e) {

    var t = this,
    n = this._app.cmdManager;
    if (this.context.app.is3DViewActive()  &&  (n.current.type   == =  HSFPConstants.CommandType.PasteSequence  ||  n.current.type   == =  HSFPConstants.CommandType.PlaceProduct  ||  n.current.type   == =  HSFPConstants.CommandType.DuplicateSequence))
    if (e instanceof p.HSCore.Model.Door) this._app.floorplan.forEachOpening((function(n) {

        n instanceof p.HSCore.Model.Door  &&  n.id  ! ==   e.id  &&  n.isContentValid()  &&  t.replaceContents.push(n)
    }));
else {

    if (!(e instanceof p.HSCore.Model.Window  ||  e instanceof p.HSCore.Model.CornerWindow)) return;
    this._app.floorplan.forEachOpening((function(n) {

        n instanceof p.HSCore.Model.Window  &&  n.id  ! ==   e.id  &&  n.isContentValid()  &&  t.replaceContents.push(n)
    })), this._app.floorplan.forEachContent((function(n) {

    n instanceof p.HSCore.Model.CornerWindow  &&  n.id  ! ==   e.id  &&  n.isContentValid()  &&  t.replaceContents.push(n)
}))
}
}
}, {

key: "findReplaceDoorOrWindow",
value: function(e, t) {

    if (0  ! ==   this.replaceContents.length) {

        var n = e.bound,
        a = t  &&  t.bound;
        if (t  &&  e.getUniqueParent()  ==  t.getUniqueParent()  &&  a  &&  p.HSCore.Util.Collision.AABBIntersect(n, a)) return t;
        var o = void 0;
        return this.replaceContents.forEach((function(t) {

            t  &&  e.getUniqueParent()  ==  t.getUniqueParent()  &&  t.bound  &&  p.HSCore.Util.Collision.AABBIntersect(n, t.bound)  &&  (o = t)
        })), o
}
}
}, {

key: "calcMoveDirection",
value: function(e, t) {

    var n = {

        x: 0,
        y: 0,
        z: 0
    };
return 37   == =  e  &&  (t ? (n.y  +=  1, n.x  +=  1) : n.y  +=  1), 39   == =  e  &&  (t ? (n.y  -=  1, n.x  -=  1) : n.y  -=  1), 38   == =  e  &&  (t ? n.z  -=  1 : n.x  +=  1), 40   == =  e  &&  (t ? n.z  +=  1 : n.x  -=  1), n
}
}, {

key: "getMoveParam",
value: function(e, t, n) {

    var a, o = this,
    i = new THREE.Vector3,
    r = this.content,
    l = this._app.floorplan.active_camera,
    s = 38   == =  n  ||  40   == =  n;
    if (function(e) {

        e.x = r.x - l.x, e.y = r.y - l.y, e.z = r.z - l.z
    }(i), i.set(i.x * e.x - i.y * e.y, i.x * e.y + i.y * e.x, t ? i.z * e.z + i.z * e.z : 0), t) {

    a = o.content._host.direction;
    var c = i.x * a.x + i.y * a.y;
    i.set(s ? 0 : c * a.x, s ? 0 : c * a.y, i.z)
}
var u = i.setLength(.01);
return !t  &&  this._app.is2DViewActive()  &&  (0   == =  e.x  &&  (u.y = 0), 0   == =  e.y  &&  (u.x = 0)), u
}
}, {

key: "_showInvalidContentPosition",
value: function(e) {

    LiveHint.show(ResourceManager.getString(e), 2500, void 0, {

        canclose: !0,
        status: LiveHint.statusEnum.warning
    })
}
}, {

key: "_showInvalidContentPositionLivehint",
value: function(e) {

    var t, n, a = void 0;
    if (e.inFrame) {

        var o = this._localStorage.get(S.snapUnitToFrame);
        a = S.SnapUnitToFrame, t = o ? t : "plugin_customizedcabinet_unitwardrobe_stretch"
    } else if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedFeaturewall)) n = this._localStorage.get(S.invalidCustomizedFeatureWall), a = S.invalidCustomizedFeatureWall, t = n ? t : "customized_featurewall_invalid_position";
else if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedPlatform)) n = this._localStorage.get(S.invalidCustomizedPlatform), a = S.invalidCustomizedPlatform, t = n ? t : "customized_platform_invalid_position";
else if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedFloor)) n = this._localStorage.get(S.invalidCustomizedFloor), a = S.invalidCustomizedFloor, t = n ? t : "customized_floor_invalid_position";
else if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedFurniture)) n = this._localStorage.get(S.invalidCustomizedFurniture), a = S.invalidCustomizedFurniture, t = n ? t : "customized_furniture_invalid_position";
else if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedFixedFurniture)) n = this._localStorage.get(S.invalidCustomizedFixedFurniture), a = S.invalidCustomizedFixedFurniture, t = n ? t : "customized_fixedfurniture_invalid_position";
else if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)) n = this._localStorage.get(S.invalidCustomizedPersonalizedModel), a = S.invalidCustomizedPersonalizedModel, t = n ? t : "customized_personalized_model_invalid_position";
else if (p.HSCore.Util.Content.isCeiling(e)) LiveHint.show(ResourceManager.getString("customized_ceiling_no_enough_space"), 2500, void 0, {

    canclose: !0,
    status: LiveHint.statusEnum.warning
});
else if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall)  ||  e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.BackgroundWallUnit)) {

    var i = e.getHost();
    if (i  &&  i instanceof p.HSCore.Model.Face) {

        var r = i.getMaster();
        r  &&  r instanceof p.HSCore.Model.Wall  &&  p.HSCore.Util.Wall.isArcWall(r)  &&  LiveHint.show(ResourceManager.getString("plugin_customizedModeling_livehint_customized_wall_no_support_arc_wall"), 2500, void 0, {

            canclose: !0,
            status: LiveHint.statusEnum.warning
        })
}
}
a  &&  t  &&  LiveHint.show(ResourceManager.getString(t), void 0, function() {

    this._localStorage.set(a, !0), LiveHint.hide()
}.bind(this), {

canclose: !0
})
}
}, {

key: "_getAllSketchCeilingsInCurrentLayer",
value: function() {

    var e = [],
    t = this._app.floorplan.scene.activeLayer;
    return t  &&  t.forEachContent((function(t) {

        (t instanceof p.HSCore.Model.CustomizedCeilingModel  ||  t instanceof p.HSCore.Model.NCustomizedCeilingModel)  &&  e.push(t)
    })), e
}
}, {

key: "_getCeilingDownLights",
value: function(e) {

    var t = [];
    if (!e) return t;
    var n = e.getHost(),
    a = !1;
    return n  &&  (n instanceof p.HSCore.Model.Floor  ||  n instanceof p.HSCore.Model.Ceiling)  &&  (a = !0), e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  a  &&  Object.keys(e.contents).forEach((function(n) {

        var a = e.contents[n];
        a.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.Downlight)  &&  t.push(a)
    }), this), t
}
}, {

key: "_onDragStart",
value: function() {

    var e = this._getCeilingDownLights(this.content),
    t = this.context.transManager,
    n = [];
    if (e  &&  e.forEach((function(e) {

        var a = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
        n.push(a)
    })), n.length > 1) {

    var a = t.createRequest(HSConstants.RequestType.Composite, [n]);
    t.commit(a)
} else 1   == =  n.length  &&  t.commit(n[0])
}
}, {

key: "clearOpeningPreview",
value: function() {

    p.HSCore.Util.Content.isWallOpening(this.content)  &&  (this.content._preViewParam = void 0)
}
}, {

key: "_setNCPContentDragging",
value: function() {

    (this.content instanceof p.HSCore.Model.NCPBackgroundWallContent  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallArray  ||  this.content instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallSubpart  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallUnit)  &&  this.content.setFlagOn(p.HSCore.Model.StructureFlagEnum.dragOn, !0)
}
}, {

key: "_setNCPContentDraggingEnd",
value: function() {

    (this.content instanceof p.HSCore.Model.NCPBackgroundWallContent  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallArray  ||  this.content instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallSubpart  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallUnit)  &&  (this.content.setFlagOff(p.HSCore.Model.StructureFlagEnum.dragOn, !0), this.content.dirtyPosition())
}
}, {

key: "_onComplete",
value: function(e, t, n, a, o) {

    var i = this;
    this._setNCPContentDraggingEnd(), this.content instanceof p.HSCore.Model.CornerWindow  &&  (this.content.needUpdate = !0);
    var r = this.context.transManager;
    e  &&  this.moveto(e);
    for (var l = this._option  &&  this._option.moveMembers, s = l ? this.content.members : [this.content], c = l ? this._option.saved : [this.saved], d = [], g = function() {

        var t = s[f],
        n = t.getHost();
        if (n instanceof p.HSCore.Model.Wall  &&  t instanceof p.HSCore.Model.Opening  &&  !p.HSCore.Util.Math.isPointInPolygon(t, n.outline)) {

            var l = p.HSCore.Util.Geometry.findWallsInLine(n).find((function(e) {

                return p.HSCore.Util.Math.isPointInPolygon(t, e.outline)
            }));
        l  &&  (n = l)
    }
if (e = {

    x: t.x,
    y: t.y,
    z: t.z,
    rotation: t.rotation,
    XRotation: t.XRotation,
    YRotation: t.YRotation,
    host: n
}, t.contentType  &&  (t.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Ceiling)  ||  t.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  ||  t.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedPMCeiling))) {

var g = u.HSApp.App.getApp().cmdManager.current,
m = g ? g.type : void 0,
h = r.createRequest(HSFPConstants.RequestType.MoveCeilingContentRequest, [t, c[f], e, i.canDoAutoFit, !0, a, o, m]);
d.push(h)
} else {

var y = r.createRequest(HSFPConstants.RequestType.MoveContentRequest, [t, c[f], e, i.canDoAutoFit, !0]);
d.push(y)
}
}, f = 0; f < s.length; ++f) g();
t  &&  t.forEach((function(e) {

    var t = r.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
    d.push(t)
}));
var m = this.content;
if (this.dirtyPocketSideOnMoveEnd) {

    var h;
    m instanceof p.HSCore.Model.Door  ||  m instanceof p.HSCore.Model.Window  &&  !m.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.BayWindow) ? h = m.getPocket() : m instanceof p.HSCore.Model.POrdinaryWindow  &&  (h = m.getWindowPockets()[0]);
    var y = r.createRequest(HSFPConstants.RequestType.ChangePocketSide, [h, h.getDefaultSide()]);
    d.push(y)
} else if (m instanceof p.HSCore.Model.Door) {

var v = m.getPocket();
if (v) {

    var C = r.createRequest(HSFPConstants.RequestType.ChangePocketSide, [v, v.side]);
    d.push(C)
}
}
if (d.length > 1) {

    var _ = r.createRequest(HSConstants.RequestType.Composite, [d]);
    this._request = _
} else 1   == =  d.length  &&  (this._request = d[0]);
n ? (this._session  &&  this._session.abort(), this._app.cmdManager.current instanceof u.HSApp.Cmd.SequenceCommand ? r._abortSession() : r.abort(this._request), this.mgr.cancel(this)) : (this.currentReplaceTarget  &&  this._addToHost(this.currentReplaceTarget.getHost()), this.output = {

    content: this.content,
    replaceTarget: this.currentReplaceTarget
}, r.commit(this._request), this._session  &&  this._session.commit(), this.mgr.complete(this)), this._cleanMoveContentGizmo(), this._changeWallSideFaceShape()
}
}, {

key: "_changeWallSideFaceShape",
value: function() {

    if (this.content instanceof p.HSCore.Model.Hole) {

        if (void 0   == =  this.content) return;
        var e, t = this.content.getHost(),
        n = h(t ? p.HSCore.Util.Wall.getConnectedWalls(t) : []);
        try {

            for (n.s(); !(e = n.n()).done;) {

                e.value.dirtyGeometry()
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "_placeCeilingDownLight",
value: function(e) {

    var t = this;
    if (this.content.metadata.parameters.parametricCeilingType   == =  p.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.OlderCascadeCeiling) {

        var n = this.context.transManager,
        a = this._app.catalogManager,
        o = this.content;
        a.getProductBySeekId("91d7aa1f-7048-47f5-bbf7-d592e66c4207").then((function(a) {

            var i = 1;
            t.content.metadata.parameters.lightBands  &&  (i = t.content.metadata.parameters.lightBands.length);
            var r = o.metadata.parameters.useRoomDefaultPolygon,
            l = {

                x: o.x,
                y: o.y
            },
        s = u.HSApp.Util.CustomizedModel.calculateCeilingDownLightPosition(o.getHost(), l, i, r);
        if (s.forEach((function(i) {

            var r = {

                x: i.x,
                y: i.y,
                z: t.content.z - .005
            },
        l = n.createRequest(HSFPConstants.RequestType.AddProduct, [a, r, 0, void 0, o]);
        e.push(l)
    })), e.length > 1) {

    var c = n.createRequest(HSConstants.RequestType.Composite, [e]);
    n.commit(c)
} else 1   == =  e.length  &&  n.commit(e[0]);
t.mgr.complete(t)
}))
}
}
}, {

key: "canSuspend",
value: function() {

    return this.altKeyDown
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "onCleanup",
value: function() {

    this.content instanceof p.HSCore.Model.CornerWindow  &&  (this.content.needUpdate = !0), !this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  ||  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  this._app.appSettings.setViewItem("sketch2dInputControlVisible", this.sketch2dInputControlVisible), this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall)  &&  this.clearBackgroundwallHighLight(), this.isSupportImagePreview(this.content)  &&  this.destroyMiniImagePreview();
    var e = this._app.getActive3DView();
    e  &&  e.setTrackingEntity();
    var n = this.currentReplaceTarget;
    if (this.isSupportImagePreview(this.content)  &&  this.destroyMiniImagePreview(), n)
    if (n.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent), n instanceof p.HSCore.Model.CornerWindow) {

        var a = n.getWindowPockets();
        0  ! ==   a.length  &&  a.forEach((function(e) {

            e.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent)
        }))
} else {

var o = n.getPocket();
o  &&  o.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent)
}
updateMouseTips(), _(t, "onCleanup", this, 3)([]), this.highlightPath  &&  (this.highlightPath.hide(), this.highlightPath.remove()), this.highlightPath = void 0, this.replaceContents.length = 0, this._cleanMoveContentGizmo()
}
}, {

key: "_cleanMoveContentGizmo",
value: function() {

    this.moveContentGizmo  &&  (this.moveContentGizmo.cleanup(), this._app.getActive2DView().gizmoManager.removeGizmo(this.moveContentGizmo))
}
}, {

key: "onSuspend",
value: function() {

    var e = this._app.getActive3DView();
    e  &&  e.setTrackingEntity()
}
}, {

key: "onResume",
value: function() {

    var e = this._app.getActive3DView();
    e  &&  e.setTrackingEntity(this.content)
}
}, {

key: "getSnappingResultOnType",
value: function(e) {

    var t = void 0;
    return this.snappingResult  &&  this.snappingResult.length > 0  &&  (t = this.snappingResult.find((function(t) {

        return t  &&  t.type   == =  e
    }))), t
}
}, {

key: "_autoFitContent",
value: function(e, t) {

    var n = !1;
    if (this.content instanceof p.HSCore.Model.Beam) {

        var a = !0;
        if (t  &&  t instanceof p.HSCore.Model.Wall) {

            var o = this.getSnappingResultOnType(u.HSApp.Snapping.SnappingResultType.WallInnerOuterLine),
            i = this.getSnappingResultOnType(u.HSApp.Snapping.SnappingResultType.WallMidLine);
            o  &&  t   == =  o.host  ||  i  &&  t   == =  i.host ? a = !1 : e = t
        } else a = !1;
    if (!a) return !1
}
if (!this.snappedEntity  &&  this.content instanceof p.HSCore.Model.Beam) {

    var r = [{

            type: u.HSApp.Snapping.SnappingResultType.WallMidLine,
            host: e
        }];
this.signalMoveSnapped.dispatch(r)
}
return this.canDoAutoFit = !0, p.HSCore.Util.Wall.isArcWall(e)  &&  (n = u.HSApp.Util.Content.autoFitContent(e, this.content)), n
}
}, {

key: "_getSnappingStrategies",
value: function(e) {

    var t = {
    },
n = this.content,
a = u.HSApp.Snapping.getContentSnappingStrategies(n, this._option ? this._option.viewType : void 0),
o = n.contentType,
i = p.HSCatalog.ContentTypeEnum,
r = this._app.is3DViewActive();
if (o.isTypeOf(i.Beam)) a.push(u.HSApp.Snapping.SnapToRoom), n.alignToWallType   == =  p.HSCore.Model.AlignToWallTypeEnum.edge ? a.push(u.HSApp.Snapping.SnapToWallInnerOuterLine) : n.alignToWallType   == =  p.HSCore.Model.AlignToWallTypeEnum.center  &&  a.push(u.HSApp.Snapping.SnapToWallMidLine);
else if (o.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_Wainscot)) {

    a.unshift(u.HSApp.Snapping.SnapContentTop);
    t.snapToContent = {

        doSnappingCallback: function(e) {

            n.x  +=  e[0], n.y  +=  e[1]
        }
}
} else o.isTypeOf(i.CornerWindow)  ||  o.isTypeOf(i.CornerFlatWindow)  ||  p.HSCore.Util.Content.isParametricOpening(n.metadata) ? a.push(u.HSApp.Snapping.SnapToWalls) : o.isTypeOf(i.ext_slabOpening) ? a.unshift(u.HSApp.Snapping.SnapToSlab) : o.isTypeOf(i.ext_CeilingAttachedLighting)  &&  450  ! ==   n.zIndex ? a.push(u.HSApp.Snapping.SnapToLightingLines) : o.isTypeOf(i.ext_OnTopCenterOfContent) ? a.unshift(u.HSApp.Snapping.SnapToContentTopCenter) : o.isTypeOf(i.CustomizedCeiling)  ||  o.isTypeOf(i.SmartCustomizedCeiling) ? r ? (a.unshift(u.HSApp.Snapping.SnapToCeiling3D), a.push(u.HSApp.Snapping.SnapToWall3D)) : (a.unshift(u.HSApp.Snapping.SnapToCeiling2D), o.isTypeOf(i.SmartCustomizedCeiling)  ||  a.push(u.HSApp.Snapping.SnapToWall2D)) : o.isTypeOf(i.CustomizedPlatform) ? r ? (a.unshift(u.HSApp.Snapping.SnapToFloor3D), a.push(u.HSApp.Snapping.SnapToWall3D)) : (a.unshift(u.HSApp.Snapping.SnapToFloor2D), a.push(u.HSApp.Snapping.SnapToWall2D)) : (o.isTypeOf(i.CustomizedFeaturewall)  ||  o.isTypeOf(i.CustomizedPersonalizedModel))  &&  (r ? a.push(u.HSApp.Snapping.SnapToWall3D) : a.push(u.HSApp.Snapping.SnapToWall2D));
if (o.isTypeOf(i.ext_CeilingPanelAttached)  &&  a.unshift(u.HSApp.Snapping.SnapToCeilingPanel), o.isTypeOf(i.ext_ElectricalCeilingAppliances)) {

    a.unshift(u.HSApp.Snapping.SnapToGusset);
    t.SnapToGusset = {

        doSnappingCallback: function(e) {

            n.x  +=  e[0], n.y  +=  e[1], n.z  +=  e[2]
        }
}
}
return a = Array.from(new Set(a)), (a = this._filterSnapStrategy(n, a)).map((function(a) {

    var o = t[a.ClassName] ? t[a.ClassName].doSnappingCallback : void 0,
    i = t[a.ClassName] ? t[a.ClassName].vialidatorCallback : void 0;
    return new a(n, e, o, i)
}))
}
}, {

key: "_filterSnapStrategy",
value: function(e, t) {

    if (e.contentType  &&  e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.RangeCooktop)  &&  !e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.Integrated)  &&  t.some((function(t) {

        return "SnapToContentTopCenter"  ==  t.ClassName  &&  0  ! ==   e.z
    }))) return t.filter((function(e) {

    return "SnapToContentTopCenter"  ==  e.ClassName
}));
return t
}
}, {

key: "_replaceParent",
value: function(e) {

    !e  ||  this.content instanceof p.HSCore.Model.CustomizedPMInstanceModel  ||  this.content.replaceParent  &&  this.content.replaceParent(e)
}
}, {

key: "_restrictOffsetBeforeMove",
value: function(e, t) {

    return e
}
}, {

key: "_checkMoveInValid",
value: function(e) {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "移动物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "handlePosition",
value: function(e) {

    if (e.position) {

        var t = u.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall;
        if ((this.content instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallUnit)  &&  t  &&  "2d"   == =  this.viewType) {

            var n = u.HSApp.App.getApp().activeEnvironment.face.customizedFeatureModel.sketch.convert3dMatrix.toArray(),
            a = (new g.Matrix4).fromArray(n),
            o = new g.Vector3(e.position[0], e.position[1], 0).transformed(a),
            i = p.HSCore.Util.Layer.getEntityBaseHeight(this.content),
            r = [o.x, o.y, o.z + i];
            e.position = r, e.offset = void 0
        }
}
}
}, {

key: "isCanDoSnapping",
value: function() {

    if (this.content instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall  ||  this.content instanceof p.HSCore.Model.NCPBackgroundWallUnit) {

        if (this._option  &&  ("contentmovement"   == =  this._option.moveby  ||  "contentlift"   == =  this._option.moveby)) return !1;
        var e = u.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall,
        t = "2d"   == =  this.viewType,
        n = p.HSCore.Util.Content.getHostedFace(this.content),
        a = u.HSApp.App.getApp().activeEnvironment.face;
        if (e  &&  t  &&  n  &&  u.HSApp.Util.Face.getInLineFaceCanAddFeatureModel(n)   == =  a) return !1
    }
return !0
}
}, {

key: "highLightBackground",
value: function() {

    var e;
    if ((this.clearBackgroundwallHighLight(), !1  ! ==   this.content.parameters.isAutoFit)  &&  (u.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall  &&  this.content.host)) {

        var t = p.HSCore.Util.Content.getHostedFace(this.content);
        if (!(!t  ||  t  &&  (t instanceof p.HSCore.Model.Ceiling  ||  t instanceof p.HSCore.Model.Floor))) {

            var n = u.HSApp.App.getApp().activeEnvironment.face,
            a = u.HSApp.Util.Face.getInLineFaceCanAddFeatureModel(t);
            if (a   == =  n) {

                var o, i = p.HSCore.Doc.getDocManager().geometryManager.getFaceGeomInfo(t),
                r = null   == =  (e = g.Plane.makePlaneByPoints(i.faceGeomPath))  ||  void 0   == =  e ? void 0 : e.getNorm();
                a.getUniqueParent().forEachContent((function(e) {

                    if (e instanceof p.HSCore.Model.NCustomizedBackgroundWall) {

                        var t = e.breps[0].getFaces()[0].getSurface().getNorm();
                        r  &&  t.equals(r)  &&  (o = e)
                    }
            }));
        var l = u.HSApp.App.getApp().getActive3DView();
        if (o) {

            var s = o.sketch.faces,
            c = new THREE.Vector3,
            d = p.HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.content);
            c.applyMatrix4(d);
            var f = c.setZ(c.z + p.HSCore.Util.Content.getAltitude(this.content) + this.content.ZSize / 2),
            m = o.sketch.convert3dMatrix.toArray(),
            y = (new g.Matrix4).fromArray(m),
            v = p.HSCore.Util.Layer.getEntityBaseHeight(this.content),
            C = new g.Vector3(f.x, f.y, f.z - v);
            C.transform(y.inversed());
            var _ = s.find((function(e) {

                return p.HSCore.Util.Curve2d.isPointInsideFace2d(C, e)
            })),
        S = null  ==  _ ? void 0 : _.id;
        o.breps[0].getFaces()[0].tag;
        if (S) {

            var b, M = _.outerLoop.getDiscretePoints();
            if (M  &&  M.length > 0) {

                M.push(M[0]);
                var P = u.HSApp.View.SVG.Util.buildSvgPath(M),
                x = this._app.getActive2DView();
                this.highlightPath  ||  (this.highlightPath = x.context.path().attr({

                    "stroke-width": 4,
                    stroke: "#327DFF",
                    fill: "url(res/view/svg/highlight_ceiling_pattern.svg)",
                    "pointer-events": "none"
                })), this.highlightPath.attr({

                d: P
            }), this.highlightPath.show()
    } else this.highlightPath  &&  this.highlightPath.hide(), this.highlightPath  &&  this.highlightPath.remove();
var w, T = l.displayList[o.id],
H = h(T.meshMap.keys());
try {

    for (H.s(); !(w = H.n()).done;) {

        var k = w.value,
        E = T.meshMap.get(k);
        if (E.mName.startsWith("NCustomizedBackgroundWall")) {

            var R = E.mName.split("/");
            S   == =  R[R.length - 1]  &&  (b = k)
        }
}
} catch (e) {

H.e(e)
} finally {

H.f()
}
b  &&  (T.highlightMesh(b), this.highLightNCustomizedBackgroundId = o.id)
}
}
}
}
}
}
}, {

key: "clearBackgroundwallHighLight",
value: function() {

    this.highlightPath  &&  this.highlightPath.hide();
    var e = u.HSApp.App.getApp().getActive3DView();
    this.highLightNCustomizedBackgroundId  &&  e.displayList[this.highLightNCustomizedBackgroundId].highlightMesh()
}
}, {

key: "autoHeightByLayerHeight",
value: function() {

    var e;
    null  ! ==   (e = this.content)  &&  void 0  ! ==   e  &&  null  ! ==   (e = e.contentType)  &&  void 0  ! ==   e  &&  e.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedPMStairs)  &&  this.content.autoHeightByLayerHeight()  &&  this._app.signalPropertyBarRefresh.dispatch()
}
}])
}(u.HSApp.Cmd.Command)
}
