/**
 * Module: CmdAddCatalogMolding
 * Original ID: 990225
 * Exports: CmdAddCatalogMolding
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddCatalogMolding = void 0;
var a = i(n(416996)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = i(n(78591)),
p = n(10448),
g = n(393293),
h = n(635589),
f = n(518193),
m = n(880007);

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
var o,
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
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function A(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var S = f.HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".cmd")),
w = t.CmdAddCatalogMolding = function(e) {

    function t(e, n, i) {

        var a,
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
        return (0, o.default)(this, t),
        (a = A(this, t))._productMeta = void 0,
        a._iconImg = void 0,
        a.applyToAll = void 0,
        a._mouseStateChangedHandler = void 0,
        a._drawOutlineHandler = void 0,
        a._hideOutlineHandler = void 0,
        a._lastHoveredFace = void 0,
        a._lastHoveredEntity = void 0,
        a._previewPaintObj = void 0,
        a._moldingType = void 0,
        a._miniImagePreviewCtrl = void 0,
        a._startPos = void 0,
        a._faceMeshNormal = void 0,
        a.app = void 0,
        a._isCustomizedEditEnv = void 0,
        a._highlightCustomizedModel3d = void 0,
        a._customizedEntities = void 0,
        a._isLineSelecting = void 0,
        a._lastPickResults = void 0,
        a.backgroundNormal_molding = void 0,
        a._cursors = void 0,
        a._addMoldingRequest = void 0,
        a._applyToAllWallFaceMoldingRequest = void 0,
        a._graphicsDatasMap = void 0,
        a._entity3dMap = void 0,
        a._appliedMoldingMeshes = void 0,
        a._duplicateMolding = void 0,
        a._ctrlPressed = void 0,
        a._strategies = void 0,
        a.duplicateMolding = void 0,
        a.data = void 0,
        a.lastSelectedEntity = void 0,
        a._productMeta = e,
        a._iconImg = i,
        a.applyToAll = !0,
        a._mouseStateChangedHandler = void 0,
        a._drawOutlineHandler = void 0,
        a._hideOutlineHandler = void 0,
        a._lastHoveredFace = void 0,
        a._lastHoveredEntity = void 0,
        a._previewPaintObj = [],
        a._moldingType = n,
        a._miniImagePreviewCtrl = null,
        a._startPos = new THREE.Vector2,
        a._faceMeshNormal = new Map,
        a.app = f.HSApp.App.getApp(),
        a._isCustomizedEditEnv = !1,
        a._highlightCustomizedModel3d = void 0,
        a._customizedEntities = [],
        a._isLineSelecting = !1,
        a._lastPickResults = void 0,
        a.backgroundNormal_molding = void 0,
        a._cursors = {

            line_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.line_select_cursor, ") 3 10, auto;
            "),
            face_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.face_select_cursor, ") 6 5, auto;
            ")
        },
    a._addMoldingRequest = void 0,
    a._applyToAllWallFaceMoldingRequest = void 0,
    a._graphicsDatasMap = new Map,
    a._entity3dMap = new Map,
    a._appliedMoldingMeshes = [],
    a._duplicateMolding = r,
    a._ctrlPressed = !1,
    a._strategies = [],
    a
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "cancel",
        value: function(e) {

            this.onCleanup(e)
        }
}, {

key: "complete",
value: function(e) {

    this.onCleanup(e)
}
}, {

key: "onCleanup",
value: function() {

    this.app.selectionManager.unselectAll(), this.app.selectionManager.select(this.lastSelectedEntity), this.onMouseStateChanged(void 0), this._updateViewCursor(f.HSApp.View.CursorEnum.default), this.destroyMiniImagePreview(), this.onDrawOutline(void 0), this._hideOutlineHandler  &&  (this._hideOutlineHandler(), this.onHideOutline(void 0)), this._removeHighlight(), this._highlightCustomizedModel3d = void 0, this._customizedEntities = [];
    var e = this.app.getActive3DView().selector.picker;
    e  &&  (e.sortTolerance = 1e-5), this._isLineSelecting = !1, this.backgroundNormal_molding = void 0, this._graphicsDatasMap.clear(), this._entity3dMap.clear(), this._appliedMoldingMeshes = [], this.duplicateMolding = !1, this._strategies.forEach((function(e) {

        e.onCleanup()
    })), this._strategies.length = 0
}
}, {

key: "onExecute",
value: function() {

    var e = this,
    t = this.app.activeEnvironmentId,
    n = [HSFPConstants.Environment.CustomizedCeilingModel, HSFPConstants.Environment.CustomizedPlatform, HSFPConstants.Environment.CustomizedBackgroundWall];
    HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedPlatform, HSFPConstants.Environment.NCustomizedBackgroundWall;
    if (this._isCustomizedEditEnv = !1, n.includes(t)) {

        this._isCustomizedEditEnv = !0, this._isLineSelecting = !1, this._updateViewCursor(), this.app.selectionManager.unselectAll();
        var i = [];
        if (this.app.floorplan.forEachContent((function(e) {

            e instanceof h.HSCore.Model.CustomizedModel  &&  !e.isFlagOn(h.HSCore.Model.EntityFlagEnum.freezed)  &&  i.push(e)
        })), 0  ! ==   i.length) {

        var a = this.app.getActive3DView();
        i.forEach((function(t) {

            var n = a.displayList[t.id];
            n  &&  e._customizedEntities.push(n)
        }));
    var o = a.selector.picker;
    o  &&  (o.sortTolerance = .012)
}
this._setBackgroundNormal(i)
}
this._initStrategies()
}
}, {

key: "_recordEntityInfo",
value: function(e, t) {

    var n = e  &&  this._graphicsDatasMap.get(e.id);
    n  ||  (n = e.getGraphicsData(), this._graphicsDatasMap.set(e.id, n));
    var i = t  &&  t.mouseOver  &&  t.mouseOver.length > 0 ? t.mouseOver[0] : void 0;
    i  &&  i.viewObject  &&  this._entity3dMap.set(e.id, i.viewObject)
}
}, {

key: "_stopPreviewWallMolding",
value: function() {

    this._applyToAllWallFaceMoldingRequest  &&  this._applyToAllWallFaceMoldingRequest.abort(), this._addMoldingRequest  &&  this._addMoldingRequest.abort(), this._addMoldingRequest = void 0, this._applyToAllWallFaceMoldingRequest = void 0
}
}, {

key: "_isEntityCustomizedModel",
value: function(e) {

    return e  &&  (e instanceof h.HSCore.Model.CustomizedModel  ||  e instanceof h.HSCore.Model.CustomizedModelLightSlot)
}
}, {

key: "_highlightMeshes",
value: function(e, t, n) {

    var i = f.HSApp.View.T3d.Constants.CUSTOMIZEDMODEL_SELECTION_YELLOW_HIGHLIGHT_COLOR;
    if (this._highlightCustomizedModel3d  &&  t  ! ==   this._highlightCustomizedModel3d  &&  this._highlightCustomizedModel3d.highlightMeshs(this._appliedMoldingMeshes, !1, i), t) {

        n  &&  (this._appliedMoldingMeshes = this._appliedMoldingMeshes.concat(e));
        var a = this._appliedMoldingMeshes;
        this._highlightCustomizedModel3d = t, t.highlightMeshs(a, !1, i), n  ||  t.highlightMeshs(e, !0)
    }
}
}, {

key: "_removeHighlight",
value: function() {

    this._appliedMoldingMeshes = [], this._entity3dMap.forEach((function(e) {

        e.highlightMesh()
    }))
}
}, {

key: "_updateViewCursor",
value: function(e) {

    var t = this.context.app.getActive3DView();
    e  ||  (e = this._isLineSelecting ? this._cursors.line_cursor : this._cursors.face_cursor), t  &&  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, o, r, l, u, d = v(this._strategies);
    try {

        for (d.s(); !(i = d.n()).done;) {

            var p = i.value;
            if (p.strategyIsCando()  &&  (p.isStrategyInit  ||  p.init(this._productMeta, this._moldingType, this._duplicateMolding), p.onReceive(e, n))) return !0
        }
} catch (e) {

d.e(e)
} finally {

d.f()
}
switch (e) {

    case HSFPConstants.CommandMessage.Content:
    return !!(n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_material)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Baseboard)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Decoline)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Cornice));
    case "mouseClick":
    return n.title = this._stringFace(this._getEntityFaceWhenMouseOn(n), this._lastHoveredEntity), this.createMiniImagePreview(n);
    case "mousemove":
    if (!n  ||  !n.entity) return;
    var g = n.entity;
    this.data = n, this._ctrlPressed = n.event  &&  (f.HSApp.Util.UserAgent.isMAC() ? n.event.ctrlKey  ||  n.event.metaKey : n.event.ctrlKey), !this._ctrlPressed  ! ==   this.applyToAll  &&  this._stopPreviewWallMolding();
    var m = g instanceof h.HSCore.Model.Face,
    y = !this._lastHoveredEntity  ||  g  &&  g  ! ==   this._lastHoveredEntity;
    this.applyToAll = !this._ctrlPressed;
    var A = this._getEntityFaceWhenMouseOn(n);
    return n.title = this._stringFace(A, this._lastHoveredEntity), this._isCustomizedEditEnv  &&  this._updateViewCursor(), this._isCustomizedEditEnv  &&  this._isEntityCustomizedModel(g) ? (this._recordEntityInfo(g, n), this._previewCustomizedModelMolding(n), y  &&  (this._lastHoveredEntity = g)) : this._isCustomizedEditEnv  &&  m ? this._highlightMeshes() : y  &&  !this._isCustomizedEditEnv  &&  (this._lastHoveredEntity = g, this._lastHoveredFace = A, this._highlightFace(A, g), this.updateCursorStatus(g, A)), this._previewMolding(n.pickResults), this.renderMiniImagePreview(n);
    case "hotkey":
    n  &&  this._ctrlPressed  &&  (this._ctrlPressed = !1);
    break;
    case "keydown":
    this._ctrlPressed = this._isCtrl(n.keyCode);
    break;
    case "keyup":
    var C = this._isCtrl(n.keyCode);
    if (this._ctrlPressed  &&  C) return this._ctrlPressed = !1, this._isCustomizedEditEnv  &&  (this._removeHighlight(), this._isLineSelecting = !this._isLineSelecting, this._updateViewCursor()), this.onReceive("mousemove", this.data), !0;
    break;
    case "mouseover":
    var S = this._getEntityFaceWhenMouseOn(n),
    w = n.entity;
    return this._ctrlPressed = n.event  &&  (f.HSApp.Util.UserAgent.isMAC() ? n.event.ctrlKey  ||  n.event.metaKey : n.event.ctrlKey), this.applyToAll = !this._ctrlPressed, (!this._lastHoveredEntity  ||  w  &&  w  ! ==   this._lastHoveredEntity)  &&  (this._lastHoveredFace = S, this._lastHoveredEntity = w, this._onMouseOver(S, w), this.updateCursorStatus(w, S), this._previewMolding(n.mouseOver)), !0;
    case "click":
    n.event  &&  (f.HSApp.Util.UserAgent.isMAC() ? n.event.ctrlKey  ||  n.event.metaKey : n.event.ctrlKey)  &&  (this.applyToAll = !1);
    var _ = n.event,
    M = n.entity;
    if (0   == =  _.button) {

        if (this._lastHoveredEntity  &&  this._isEntityCustomizedModel(M)) return this._isLineSelecting ? this._selectCustomizedModelLine(n) : this._applyFaceMoldingToCustomizedModel(n), !0;
        if (this._lastHoveredFace  &&  this.canAddMolding(this._lastHoveredEntity, this._lastHoveredFace)  &&  this._productMeta.profile  &&  !this._isLineSelecting  &&  !this._isCustomizedEditEnv  &&  !this._productMeta.profile.contentType.isTypeOf(HSCatalog.ContentTypeEnum.WaistlineTiles)) return this._applyMolding(), this.mgr.complete(this), !0
    } else if (2   == =  _.button) return this.mgr.cancel(this), !0;
break;
case "dragStart":
n.title = this._stringFace(this._getEntityFaceWhenMouseOn(n), this._lastHoveredEntity), this.createMiniImagePreview(n);
break;
case "dragMove":
return n.title = this._stringFace(this._getEntityFaceWhenMouseOn(n), this._lastHoveredEntity), this.renderMiniImagePreview(n);
case "dragEnd":
if (new THREE.Vector2(n.event.screenX, n.event.screenY).distanceTo(this._startPos)  <=  50) return !1;
if (n.event  &&  (f.HSApp.Util.UserAgent.isMAC() ? n.event.ctrlKey  ||  n.event.metaKey : n.event.ctrlKey)  &&  (this.applyToAll = !1), this._lastHoveredFace  &&  this.canAddMolding(this._lastHoveredEntity, this._lastHoveredFace)) return this._applyMolding(), this.mgr.complete(this), !0;
break;
case f.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.options:
return void 0  ! ==   n.applytoall  &&  (this.applyToAll = n.applytoall), !0;
case HSFPConstants.CommandMessage.ViewActivating:
case HSFPConstants.CommandMessage.ViewActivated:
var b, P = v(this._strategies);
try {

    for (P.s(); !(b = P.n()).done;) {

        var x = b.value;
        x.isStrategyInit  &&  x.onCleanup()
    }
} catch (e) {

P.e(e)
} finally {

P.f()
}
return !1;
default:
return (a = t, o = "onReceive", r = this, l = 3, u = (0, c.default)((0, s.default)(1 & l ? a.prototype : a), o, r), 2 & l  &&  "function"  ==  typeof u ? function(e) {

    return u.apply(r, e)
} : u)([e, n])
}
return !1
}
}, {

key: "_isCtrl",
value: function(e) {

    return f.HSApp.Util.UserAgent.isMAC() ? e   == =  f.HSApp.Util.Keyboard.KeyCodes.CTRL  ||  e   == =  f.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_LEFT  ||  e   == =  f.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_RIGHT : e   == =  f.HSApp.Util.Keyboard.KeyCodes.CTRL
}
}, {

key: "_onMouseOver",
value: function(e, t) {

    var n = [];
    switch (this._previewPaintObj = [], e) {

        case h.HSCore.Model.WallSurfaceTypeEnum.inner:
        case h.HSCore.Model.WallFaceType.left:
        case h.HSCore.Model.WallFaceType.right:
        if (this._ctrlPressed) n.push(t), this._previewPaintObj.push({

            entity: t,
            face: e
        });
    else {

        n = (n = this.getAllEntitiesInRoom(t, e)).map((function(e) {

            return e.entity
        }));
    for (var i = 0; i < n.length; i++) this._previewPaintObj.push({

        entity: n[i],
        face: e
    })
}
this._isCustomizedEditEnv  ||  this._drawOutlineHandler  &&  this._drawOutlineHandler(n, e);
break;
default:
this._hideOutlineHandler  &&  this._hideOutlineHandler()
}
}
}, {

key: "onDrawOutline",
value: function(e) {

    this._drawOutlineHandler = e
}
}, {

key: "onHideOutline",
value: function(e) {

    this._hideOutlineHandler = e
}
}, {

key: "onMouseStateChanged",
value: function(e) {

    this._mouseStateChangedHandler = e
}
}, {

key: "_highlightFace",
value: function(e, t) {

    var n = [];
    switch (this._previewPaintObj = [], e) {

        case h.HSCore.Model.WallSurfaceTypeEnum.inner:
        case h.HSCore.Model.WallFaceType.left:
        case h.HSCore.Model.WallFaceType.right:
        if (this._ctrlPressed ? (this.applyToAll = !1, n[n.length] = {

            entity: t,
            face: e
        }, this._previewPaintObj = n) : (this.applyToAll = !0, n = this.getAllEntitiesInRoom(t, e), this._previewPaintObj = n), this._drawOutlineHandler) {

        var i = n.map((function(e) {

            return e.entity
        }));
    this._drawOutlineHandler(i, e)
}
break;
default:
this._hideOutlineHandler  &&  this._hideOutlineHandler()
}
}
}, {

key: "updateCursorStatus",
value: function(e, t) {

    this._mouseStateChangedHandler  &&  (this.canAddMolding(e, t) ? this._mouseStateChangedHandler(p.MouseStateEnum.Paint) : this._mouseStateChangedHandler(p.MouseStateEnum.Unpaint))
}
}, {

key: "canAddMolding",
value: function(e, t) {

    return t   == =  h.HSCore.Model.WallSurfaceTypeEnum.inner  ||  t   == =  h.HSCore.Model.WallFaceType.left  ||  t   == =  h.HSCore.Model.WallFaceType.right
}
}, {

key: "_previewMolding",
value: function(e) {

    this._isCustomizedEditEnv  &&  e  &&  0  ! ==   e.length  &&  !this._isCustomizedEditEnv  &&  this._lastHoveredFace  &&  this.canAddMolding(this._lastHoveredEntity, this._lastHoveredFace)  &&  this._productMeta.profile  &&  (this._isCustomizedEditEnv  &&  this._productMeta.profile.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Cornice)  ||  !this._isCustomizedEditEnv  &&  !this._productMeta.profile.contentType.isTypeOf(HSCatalog.ContentTypeEnum.WaistlineTiles))  &&  this._applyMolding(!0)
}
}, {

key: "_addMoldingToCustomizedModel",
value: function(e, t) {

    var n = this;
    if (this._productMeta.profile  &&  (this._productMeta.material  ||  this._productMeta.profile.userFreeData  &&  this._productMeta.profile.userFreeData.materialMeta)  &&  e) {

        var i, o = e.customizedModel;
        o instanceof h.HSCore.Model.CustomizedModelLightSlot  &&  (o = o.getUniqueParent());
        var r = this.context.transManager;
        t  ||  (i = r.createRequest(HSFPConstants.RequestType.EditCustomizedMolding, [o]));
        var l = e.paths,
        s = e.faceMeshInfo,
        c = e.entity3d,
        u = e.isOnInnerLoop,
        d = e.type,
        p = s.meshId,
        g = s.meshName,
        f = s.faceMeshNormal,
        m = !!s.needNegate;
        if (p  &&  g) {

            var y = c.entity,
            A = y  &&  this._graphicsDatasMap.get(y.id),
            C = A  &&  A.faces,
            S = C  &&  c.getValidateMeshNormal(p, C);
            m  &&  S  &&  (S = S.negate());
            var w = l,
            M = "manualAddMolding_".concat(h.HSCore.Util.String.randomGUID()),
            b = {

                data: _.cloneDeep(this._productMeta.profile),
                materialData: this._duplicateMolding ? this._productMeta.material : h.HSCore.Material.Util.getMaterialData(this._productMeta.material),
                normalTexture: this._productMeta.profile.normalTexture,
                normalTextureHigh: this._productMeta.profile.normalTextureHigh,
                considerYRayNegate: !0,
                contentType: this._moldingType
            };
        if (!this._isPathsPerpendicularBackground(w)) {

            var P = !!this.backgroundNormal_molding;
            if ((o instanceof h.HSCore.Model.CustomizedCeilingModel  ||  o instanceof h.HSCore.Model.CustomizedBackgroundWall  ||  o instanceof h.HSCore.Model.CustomizedModel)  &&  "cornice"   == =  this._moldingType  ||  (P = !1), delete o.webCADDocument.cachedID, "line"   == =  d) {

                var x = this._getCorrectAttachedFace(g, f, w, e.customizedModel),
                E = (0, a.default)(x, 2);
                g = E[0], f = E[1]
            }
        var k, H = {

            points: l,
            validateNormal: S,
            faceMeshName: g
        },
    T = void 0;
    if (!t) {

        var I, R = o.getMoldingEntities().filter((function(e) {

            var t = _.cloneDeep(e.getParameters());
            return !!(t  &&  t.materialData  &&  t.profileData  &&  t.materialData.seekId   == =  n._productMeta.material.seekId  &&  t.profileData.seekId   == =  n._productMeta.profile.seekId)
        })),
    F = R.concat(),
    L = v(R);
    try {

        for (L.s(); !(I = L.n()).done;) {

            var D = I.value;
            if (this._containPaths(D.path, w)  ||  this._isSameLine(D.path, w)) return void(T = D);
            if (this._containPaths(w, D.path)) o.removeMoldingEntity(D), F.splice(F.indexOf(D), 1);
            else if (e.candidateFaceMeshInfo  &&  D  &&  e.candidateFaceMeshInfo.meshName   == =  D.options.faceMeshName  &&  (e.candidateFaceMeshInfo.meshName = H.faceMeshName, H.faceMeshName = D.options.faceMeshName), WebCADModelAPI.canMoldingsConnect(o.webCADDocument, D.moldingId, H))
            if (T) {

                var B = {

                    points: D.path,
                    validateNormal: D.options.validateNormals ? D.options.validateNormals : D.options.validateNormal,
                    faceMeshName: D.options.faceMeshNames ? D.options.faceMeshNames : D.options.faceMeshName
                };
            o.removeMoldingEntity(D), o.removeMoldingEntity(T), F.splice(F.indexOf(D), 1), F.splice(F.indexOf(T), 1);
            var W = this._getConnectMoldingMeta(T, B, M),
            U = h.HSCore.Util.CustomizedModel.createCustomizedModelMolding(W);
            o.addMoldingEntity(U), F.push(U), T = U
        } else {

        o.removeMoldingEntity(D), F.splice(F.indexOf(D), 1);
        var O = this._getConnectMoldingMeta(D, H, M),
        N = h.HSCore.Util.CustomizedModel.createCustomizedModelMolding(O);
        o.addMoldingEntity(N), F.push(N), T = N
    }
}
} catch (e) {

L.e(e)
} finally {

L.f()
}
}
if (!T) {

    var z, V = v(o.getLightSlotEntities());
    try {

        for (V.s(); !(z = V.n()).done;) {

            var G = z.value;
            if (this._containPaths(G.path, w)  ||  this._isSameLine(G.path, w)) {

                P = !1;
                break
            }
    }
} catch (e) {

V.e(e)
} finally {

V.f()
}
if (e.customizedModel instanceof h.HSCore.Model.CustomizedModelLightSlot  &&  P  &&  this.backgroundNormal_molding) "face"   == =  d ? (b.flipHorizontal = !0, b.flip = !0, b.data.offsetX = 100 * (b.data.profileSizeX > b.data.profileSizeY ? b.data.profileSizeX : b.data.profileSizeY)) : "line"   == =  d  &&  (b.data.offsetX = 100 * (b.data.profileSizeX > b.data.profileSizeY ? b.data.profileSizeX : b.data.profileSizeY), b.flipHorizontal = !0, b.flip = !0);
else if (P  &&  this.backgroundNormal_molding) {

    var j;
    if (b.backgroundNormal_molding = this.backgroundNormal_molding, "face"   == =  d ? j = this._isSelectConvexFace(g, c, w, u) : "line"   == =  d  &&  (j = this._isSelectLineOnConvexFace(g, c, w)), "line"   == =  d  &&  !0   == =  j) {

        var q = w[0].clone().sub(w[w.length - 1]).normalize();
        f  &&  GeLib.VectorUtils.isPerpendicular(this.backgroundNormal_molding, q)  &&  GeLib.VectorUtils.isPerpendicular(this.backgroundNormal_molding, f) ? (b.flipHorizontal = !0, b.data.offsetX = 100 * (b.data.profileSizeX > b.data.profileSizeY ? b.data.profileSizeX : b.data.profileSizeY)) : (b.data.offsetX = 100 * (b.data.profileSizeX > b.data.profileSizeY ? b.data.profileSizeX : b.data.profileSizeY), b.flipHorizontal = !0, b.flip = !0)
    } else "line"   == =  d  &&  !1   == =  j  ||  "line"   == =  d  &&  "isBackgroundLine"   == =  j ? (b.flipHorizontal = !0, b.flipVertical = !0, b.flip = !0) : "face"   == =  d  &&  j ? (b.flipHorizontal = !0, b.flip = !0, b.data.offsetX = 100 * (b.data.profileSizeX > b.data.profileSizeY ? b.data.profileSizeX : b.data.profileSizeY)) : "face"  ! ==   d  ||  j  ||  (b.flip = !1, b.flipHorizontal = !1, b.flipVertical = !1)
} else u  &&  P  &&  (b.flipHorizontal = !!u, b.flip = !0, b.data.offsetX = 100 * (b.data.profileSizeX > b.data.profileSizeY ? b.data.profileSizeX : b.data.profileSizeY));
if (this._duplicateMolding) {

    var Q = b.data.profileSizeY > b.data.profileSizeX ? b.data.profileHeight : b.data.profileWidth;
    b.data.offsetX / 100 > 0  &&  (b.data.offsetX = b.data.offsetX / b.data.offsetX * Q * 100)
}
var K = h.HSCore.Model.CustomizedModelMolding.constructMetaData(w, w, b, !1, !1, !1, M, {

    faceMeshName: g,
    validateNormal: S
});
k = h.HSCore.Util.CustomizedModel.createCustomizedModelMolding(K), o.addMoldingEntity(k)
}
return !t  &&  i  &&  (r.commit(i), this.lastSelectedEntity = k), k
}
}
}
}
}, {

key: "_containPaths",
value: function(e, t) {

    var n = this,
    i = !0;
    return t.forEach((function(t) {

        0   == =  e.filter((function(e) {

            return n._isSamePoint(e, t)
        })).length  &&  (i = !1)
})), e.length > 2  &&  (this._isSamePoint(e[0], t[0])  &&  this._isSamePoint(e[e.length - 1], t[t.length - 1])  ||  this._isSamePoint(e[e.length - 1], t[0])  &&  this._isSamePoint(e[0], t[t.length - 1]))  &&  (i = !1), i
}
}, {

key: "_isSameLine",
value: function(e, t) {

    var n = this;
    if (!e  ||  !t  ||  e.length  ! ==   t.length) return !1;
    var i = !0;
    return e.forEach((function(e, a) {

        n._isSamePoint(e, t[a])  ||  (i = !1)
    })), i
}
}, {

key: "_isSamePoint",
value: function(e, t) {

    return h.HSCore.Util.Math.nearlyEquals(e.x, t.x)  &&  h.HSCore.Util.Math.nearlyEquals(e.y, t.y)  &&  h.HSCore.Util.Math.nearlyEquals(e.z, t.z)
}
}, {

key: "_getConnectMoldingMeta",
value: function(e, t, n) {

    var i = [],
    a = [],
    o = [],
    r = void 0,
    l = void 0,
    s = e.options,
    c = e.getProfileFullData(),
    u = e.path.concat(),
    d = t.points.concat(),
    p = s.faceMeshNames ? s.faceMeshNames : s.faceMeshName,
    g = s.validateNormals ? s.validateNormals : s.validateNormal,
    f = t.faceMeshNames ? t.faceMeshNames : t.faceMeshName,
    m = t.validateNormals ? t.validateNormals : t.validateNormal;
    if (this._isSamePoint(u[0], d[0]) ? (d.splice(0, 1), i = d.reverse().concat(u), "string"  ==  typeof f  &&  m instanceof THREE.Vector3  &&  f   == =  p ? (r = f, l = m) : (a = [].concat(f).concat(p), o = [].concat(m).concat(g))) : this._isSamePoint(u[u.length - 1], d[0]) ? (d.splice(0, 1), i = u.concat(d), "string"  ==  typeof f  &&  m instanceof THREE.Vector3  &&  f   == =  p ? (r = f, l = m) : (a = [].concat(p).concat(f), o = [].concat(g).concat(m))) : this._isSamePoint(u[0], d[d.length - 1]) ? (d.splice(d.length - 1, 1), i = d.concat(u), "string"  ==  typeof f  &&  m instanceof THREE.Vector3  &&  f   == =  p ? (r = f, l = m) : (a = [].concat(f).concat(p), o = [].concat(m).concat(g))) : this._isSamePoint(u[u.length - 1], d[d.length - 1])  &&  (d.splice(d.length - 1, 1), i = u.concat(d.reverse()), "string"  ==  typeof f  &&  m instanceof THREE.Vector3  &&  f   == =  p ? (r = f, l = m) : (a = [].concat(p).concat(f), o = [].concat(g).concat(m))), this.backgroundNormal_molding  &&  a  &&  o  &&  this._isPathParallelBackgroundFace(i)) {

        for (var v = void 0, y = void 0, A = 0; A < a.length; ++A) {

            var C = this._faceMeshNormal.get(a[A]);
            if (C  &&  GeLib.VectorUtils.isNormalParallel(C.normalize(), this.backgroundNormal_molding.normalize(), .001)) {

                v = a[A], y = o[A];
                break
            }
    }
if (v  &&  y)
for (var S = 0; S < a.length  &&  S < o.length; ++S) a[S] = v, y[S] = y.clone()
}
var w = {
};
return r  &&  l ? (w.faceMeshName = r, w.validateNormal = l) : (w.faceMeshNames = a, w.validateNormals = o), h.HSCore.Model.CustomizedModelMolding.constructMetaData(i, i, c, !1, !1, !1, n, w)
}
}, {

key: "_selectCustomizedModelLine",
value: function(e) {

    var t = e.pickResults,
    n = this._lastHoveredEntity,
    i = t ? t[0] : void 0;
    if (i) {

        var a = i.viewObject;
        if (a) {

            var o = n  &&  this._graphicsDatasMap.get(n.id),
            r = o  &&  o.faces,
            l = void 0;
            if (a  &&  a.isFaceMeshByName  &&  a.isFaceMeshByName(i.meshName, r)) {

                if (!(i = this._getPickedLine(t, r))) return
            } else if (n.sketch)
        for (var s = 1; s < t.length; ++s) {

            var c = t[s],
            u = d.default.getDocIdByMeshName(i.meshName);
            if (d.default.getDocIdByMeshName(c.meshName)  ! ==   u  &&  Math.abs(c.distance - i.distance) < h.HSCore.Util.Math.defaultTolerance  &&  a  &&  a.isFaceMeshByName  &&  !a.isFaceMeshByName(c.meshName, r)) {

                l = c;
                break
            }
    }
var p = a.getPathsByMeshId  &&  a.getPathsByMeshId(i.meshId, void 0, o);
if (p) {

    var g = this._getPickedFaceMeshInfoForLineSelect(t, r),
    f = this._getCorrectFaceMeshByEdgeMesh(i.meshName, p.paths, a),
    m = void 0;
    if ((g = f  ||  g)  &&  g.meshName) {

        var v = r.get(g.meshName);
        if (v  &&  v.facePaths) {

            var y = h.HSCore.Util.Math.closestDistanceToPolygon3D(p.paths[0], v.facePaths[0]);
            if (!(Math.abs(y) > h.HSCore.Util.Math.defaultTolerance)  &&  l) {

                var A = this._getCorrectFaceMeshByEdgeMesh(l.meshName, p.paths, a);
                if (A  &&  A.meshName) {

                    var C = r.get(A.meshName),
                    S = h.HSCore.Util.Math.closestDistanceToPolygon3D(p.paths[0], C.facePaths[0]);
                    Math.abs(S) > h.HSCore.Util.Math.defaultTolerance ? g = A : m = A
                }
        }
}
}
var w = {

    customizedModel: this._lastHoveredEntity,
    paths: p.paths,
    faceMeshInfo: g,
    candidateFaceMeshInfo: m,
    entity3d: a,
    type: "line"
};
if (this._addMoldingToCustomizedModel(w, !1)) {

    var _ = p.paths[0].clone().sub(p.paths[p.paths.length - 1]).normalize();
    "line"   == =  w.type  &&  this.backgroundNormal_molding  &&  GeLib.VectorUtils.isPerpendicular(this.backgroundNormal_molding, _)  &&  this._faceMeshNormal.set(w.faceMeshInfo.meshName, w.faceMeshInfo.faceMeshNormal)
}
this._highlightMeshes([i.meshId], a, !0)
}
}
}
}
}, {

key: "_applyFaceMoldingToCustomizedModel",
value: function(e) {

    var t = e.pickResults,
    n = this._lastHoveredEntity,
    i = n  &&  this._graphicsDatasMap.get(n.id),
    a = i  &&  i.faces,
    o = t ? t[0] : void 0;
    if (o) {

        var r = o.viewObject;
        if (r  &&  r.isFaceMeshById  &&  !r.isFaceMeshByName(o.meshName, a)  &&  (r = (o = this._getPickedFaceData(t))  &&  o.viewObject), o) {

            i  ||  (a = (i = r  &&  r.entity  &&  this._graphicsDatasMap.get(r.entity.id))  &&  i.faces);
            var l = r  &&  r.getPathsByMeshId(o.meshId, o.point, i);
            if (l) {

                var s = this._lastHoveredEntity,
                c = this._getPickedFaceMeshInfo(t, a),
                u = {

                    customizedModel: s,
                    paths: l.paths,
                    isOnInnerLoop: l.isOnInnerLoop,
                    faceMeshInfo: c,
                    entity3d: r,
                    type: "face"
                };
            if (this._addMoldingToCustomizedModel(u, !1)) {

                var d = r.getFaceEdgesMeshesByPath(l.paths, o.meshId);
                this._highlightMeshes(d, r, !0)
            }
    }
}
}
}
}, {

key: "_getPickedFaceMeshInfo",
value: function(e, t) {

    var n, i = {
    },
a = v(e);
try {

    for (a.s(); !(n = a.n()).done;) {

        var o = n.value,
        r = o.viewObject;
        if (r  &&  r.isFaceMeshById  &&  r.isFaceMeshByName(o.meshName, t)) {

            i.meshName = o.meshName, i.meshId = o.meshId;
            break
        }
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
}
}, {

key: "_getPickedFaceMeshInfoForLineSelect",
value: function(e, t) {

    var n, i = {
    },
a = v(e);
try {

    for (a.s(); !(n = a.n()).done;) {

        var o = n.value,
        r = o.viewObject;
        if (r  &&  r.isFaceMeshById  &&  r.isFaceMeshByName(o.meshName, t)) {

            i.meshName = o.meshName, i.meshId = o.meshId, i.faceMeshNormal = o.normal;
            break
        }
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
}
}, {

key: "_getPickedFaceData",
value: function(e) {

    var t, n = v(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = i.viewObject,
            o = a  &&  a.entity;
            if (o  &&  (o.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  o.instanceOf(HSConstants.ModelClass.CustomizedModelLightSlot))) {

                var r = this._graphicsDatasMap.get(o.id);
                r  ||  (r = o.getGraphicsData(), this._graphicsDatasMap.set(o.id, r));
                var l = r.faces;
                if (a  &&  a.isFaceMeshById  &&  a.getPathsByMeshId  &&  a.isFaceMeshById(i.meshId, l)) return i
            }
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "_getPickedLine",
value: function(e) {

    var t, n = v(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = i.viewObject,
            o = a  &&  a.entity;
            if (o  &&  (o.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  o.instanceOf(HSConstants.ModelClass.CustomizedModelLightSlot))) {

                var r = this._graphicsDatasMap.get(o.id);
                r  ||  (r = o.getGraphicsData(), this._graphicsDatasMap.set(o.id, r));
                var l = r.faces;
                if (a.isFaceMeshById  &&  a.getPathsByMeshId  &&  !a.isFaceMeshById(i.meshId, l)) return i
            }
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "_getCorrectFaceMeshByEdgeMesh",
value: function(e, t, n) {

    var i = !1;
    return "baseboard"   == =  this._moldingType  &&  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedBackgroundWall  &&  (i = !0), d.default.getFaceParallelToBackgroundFace(e, t, n, this.backgroundNormal_molding, i)
}
}, {

key: "_previewCustomizedModelMolding",
value: function(e) {

    var t = e.pickResults;
    this._lastPickResults  ! ==   t  &&  (this._lastPickResults = t);
    var n = t ? t[0] : void 0;
    if (this._isLineSelecting) {

        if (n  &&  this._isEntityCustomizedModel(this._lastHoveredEntity)) {

            var i = n.viewObject;
            if (!i) return !1;
            var a = i.entity,
            o = a  &&  this._graphicsDatasMap.get(a.id),
            r = o  &&  o.faces;
            if (i.isFaceMeshById  &&  i.isFaceMeshByName(n.meshName, r)) this._highlightMeshes();
            else i.getPathsByMeshId  &&  i.getPathsByMeshId(n.meshId, void 0, o)  &&  this._highlightMeshes([n.meshId], i)
        }
    return !0
}
var l = n.viewObject;
if (!l) return !1;
var s = l.entity,
c = s  &&  this._graphicsDatasMap.get(s.id),
u = c  &&  c.faces;
if (l  &&  l.isFaceMeshById  &&  !l.isFaceMeshByName(n.meshName, u)  &&  (n = this._getPickedFaceData(t)), n) {

    l = n.viewObject, c  ||  (u = (c = l  &&  l.entity  &&  this._graphicsDatasMap.get(l.entity.id)).faces);
    var d = l  &&  l.getPathsByMeshId  &&  l.getPathsByMeshId(n.meshId, n.point, c);
    if (d  &&  this._isEntityCustomizedModel(this._lastHoveredEntity)) {

        if (!this._isPathsPerpendicularBackground(d.paths)) {

            var p = l.getFaceEdgesMeshesByPath(d.paths, n.meshId);
            return p.push(n.meshId), this._highlightMeshes(p, l), !0
        }
    this._highlightMeshes([], l)
}
}
return !1
}
}, {

key: "_applyMolding",
value: function(e) {

    if ((!e  ||  !this._addMoldingRequest)  &&  (!e  &&  this._addMoldingRequest  &&  this._stopPreviewWallMolding(), 0  ! ==   this.getAllEntitiesInRoom(this._lastHoveredEntity, this._lastHoveredFace).length))
    if (e) this._addMoldingRequest = this.context.transManager.createRequest(HSFPConstants.RequestType.AddWallFaceMolding, [this._productMeta, this._lastHoveredEntity, this._moldingType]), this.applyToAll  &&  (this._applyToAllWallFaceMoldingRequest = this.context.transManager.createRequest(HSFPConstants.RequestType.ApplyToAllWallFaceMolding, [this._lastHoveredEntity, this._moldingType])), this._addMoldingRequest.addMolding(), this.applyToAll  &&  this._applyToAllWallFaceMoldingRequest.applyToAllWallMolding();
    else {

        var t = this.context.transManager.startSession();
        this._addMoldingRequest = this.context.transManager.createRequest(HSFPConstants.RequestType.AddWallFaceMolding, [this._productMeta, this._lastHoveredEntity, this._moldingType]), this.context.transManager.commit(this._addMoldingRequest, !0), this.applyToAll  &&  (this._applyToAllWallFaceMoldingRequest = this.context.transManager.createRequest(HSFPConstants.RequestType.ApplyToAllWallFaceMolding, [this._lastHoveredEntity, this._moldingType]), this.context.transManager.commit(this._applyToAllWallFaceMoldingRequest, !0)), t.commit(), this.lastSelectedEntity = this._addMoldingRequest.entity, this.applyToAll  &&  this._applyToAllWallFaceMoldingRequest.entity  &&  (this.lastSelectedEntity = this._applyToAllWallFaceMoldingRequest.entity.getMolding(this._moldingType)), this._addMoldingRequest = void 0, this._applyToAllWallFaceMoldingRequest = void 0
    }
}
}, {

key: "getAllEntitiesInRoom",
value: function(e, t) {

    var n = [];
    if (e  &&  t)
    if (e instanceof h.HSCore.Model.Face  &&  e.getMaster() instanceof h.HSCore.Model.Wall) {

        var i = h.HSCore.Util.Face.findFaceLoop(e);
        i  &&  (n = i.faces)
    } else n = [e];
return n.map((function(e) {

    return {

        entity: e,
        face: t
    }
}))
}
}, {

key: "_getEntityFaceWhenMouseOn",
value: function(e) {

    if (e.entity instanceof h.HSCore.Model.Face) return h.HSCore.Util.Face.getFaceType(e.entity)
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    this._miniImagePreviewCtrl  &&  (this._miniImagePreviewCtrl.destroy(), this._miniImagePreviewCtrl = null)
}
}, {

key: "createMiniImagePreview",
value: function(e) {

    this.destroyMiniImagePreview(), this._miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this._miniImagePreviewCtrl.init(), this._startPos.set(e.event.screenX, e.event.screenY)
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (this._miniImagePreviewCtrl  ||  (e.icon  ||  (e.icon = this._iconImg), this.createMiniImagePreview(e)), this._miniImagePreviewCtrl  &&  e  &&  e.event) {

        this._miniImagePreviewCtrl.title = e.title;
        var t, n = e.event,
        i = this._isCustomizedEditEnv ? 10 : 0;
        return n.clientX  &&  (t = {

            x: n.clientX + i,
            y: n.clientY + i
        }), this._miniImagePreviewCtrl.render(t), !0
}
return !1
}
}, {

key: "_stringFace",
value: function(e, t) {

    var n;
    if (this._strategies.forEach((function(i) {

        if (i.strategyIsCando()) {

            var a = i.stringFace(e, t);
            a  &&  (n = a)
        }
})), n) return n;
if (this._isCustomizedEditEnv) n = t  &&  t instanceof h.HSCore.Model.CustomizedModel  ||  t instanceof h.HSCore.Model.CustomizedModelMolding  ||  t instanceof h.HSCore.Model.CustomizedModelLightSlot ? this._isLineSelecting ? ResourceManager.getString("plugin_ceilingstyle_face_ctrl_press_hint_for_cornice") : ResourceManager.getString("plugin_ceilingstyle_ctrl_press_hint_for_cornice") : ResourceManager.getString("plugin_ceilingstyle_select_entity_line_for_cornice");
else switch (e) {

    case h.HSCore.Model.WallFaceType.left:
    case h.HSCore.Model.WallFaceType.right:
    case h.HSCore.Model.WallSurfaceTypeEnum.inner:
    n = ResourceManager.getString("plugin_walldecoration_default_paint_all_walls");
    break;
    default:
    switch (this._moldingType) {

        case HSCatalog.ContentTypeEnum.Cornice:
        n = ResourceManager.getString("plugin_wallstyle_select_wall_for_cornice");
        break;
        case HSCatalog.ContentTypeEnum.Baseboard:
        case HSCatalog.ContentTypeEnum.Decoline:
        default:
        n = ResourceManager.getString("plugin_wallstyle_select_wall_for_baseboard")
    }
}
return n
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_isSelectConvexFace",
value: function(e, t, n, i) {

    if (!e  ||  !t  ||  !n) return !1;
    var a = e.indexOf("/"),
    o = e.indexOf("/", a + 1),
    r = e.slice(a + 1, o);
    if (!(t.entity instanceof h.HSCore.Model.CustomizedFeatureModel)) return !1;
    var l = t.entity.sketch;
    if (!l) return !1;
    if (!i  &&  d.default.isPathOnBackgroundPolyline(n, l, t.entity)) return !1;
    if (d.default.isSelectingMinExtrusionValueFace(l, r)) return !!t.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ExtrusionCustomizedPlatform);
    if (i) {

        var s, c = void 0,
        u = v(l.faces);
        try {

            for (u.s();
            !(s = u.n()).done;
        ) {

            var p = s.value;
            if (p.id   == =  r) {

                var g = Object.values(p.innerLoops);
                if (1   == =  g.length) c = g[0];
                else if (g.length > 1) {

                    var f = n.slice(0, 2),
                    m = d.default.getPathCorrespondSketchLoopInfo(l, r, f, t.entity);
                    if (m  &&  "innerLoop"   == =  m.loopType  &&  (c = m.loop), !c) {

                        var y, A = .01,
                        C = Math.abs(GeLib.PolygonUtils.getArea(n)),
                        S = v(g);
                        try {

                            for (S.s(); !(y = S.n()).done;) {

                                var w = y.value;
                                if (w.points.length  ! ==   w.discretePoints.length) A = C / 50 > .01 ? C / 50 : .01;
                                else if (w.points.length  ! ==   n.length - 1) continue;
                                var _ = w.discretePoints.map((function(e) {

                                    return new THREE.Vector3(e.x, e.y, 0)
                                })),
                            M = Math.abs(GeLib.PolygonUtils.getArea(_));
                            h.HSCore.Util.Math.nearlyEquals(C, M, A)  &&  (c = w)
                        }
                } catch (e) {

                S.e(e)
            } finally {

            S.f()
        }
}
}
break
}
}
} catch (e) {

u.e(e)
} finally {

u.f()
}
if (!c) return !0;
var b, P = void 0,
x = v(l.faces);
try {

    for (x.s(); !(b = x.n()).done;) {

        var E = b.value;
        if (E.id  ! ==   r) {

            var k = E.outerLoop;
            if (h.HSCore.Util.Math.isSamePolygon(k.discretePoints, c.discretePoints, .001)) {

                P = E.id;
                break
            }
    }
}
} catch (e) {

x.e(e)
} finally {

x.f()
}
if (!P) return !0;
var H = l.getExtrusionValue(P),
T = l.getExtrusionValue(r);
if (!GeLib.MathUtils.smaller(H, T)) return !1
} else {

var I, R = void 0,
F = v(l.faces);
try {

    for (F.s(); !(I = F.n()).done;) {

        var L = I.value;
        if (L.id   == =  r) {

            R = L.outerLoop;
            break
        }
}
} catch (e) {

F.e(e)
} finally {

F.f()
}
if (!R) return !0;
var D, B = void 0,
W = v(l.faces);
try {

    for (W.s(); !(D = W.n()).done;) {

        var U = D.value;
        if (U.id  ! ==   r) {

            for (var O = Object.values(U.innerLoops), N = 0, z = O; N < z.length; N++) {

                var V = z[N];
                if (h.HSCore.Util.Math.isSamePolygon(R.discretePoints, V.discretePoints)) {

                    B = U.id;
                    break
                }
        }
    if (B) break
}
}
} catch (e) {

W.e(e)
} finally {

W.f()
}
if (!B) {

    var G = n.slice(0, 2);
    return this._isSelectLineOnConvexFace(e, t, G)
}
var j = l.getExtrusionValue(r),
q = l.getExtrusionValue(B);
if (!GeLib.MathUtils.smaller(q, j)) return !1
}
return !0
}
}, {

key: "_isSelectLineOnConvexFace",
value: function(e, t, n) {

    if (e  &&  t  &&  n  &&  !(n.length < 2)  &&  t.entity) {

        var i = e.indexOf("/"),
        a = e.indexOf("/", i + 1),
        o = e.slice(i + 1, a);
        if (t.entity instanceof h.HSCore.Model.CustomizedFeatureModel) {

            var r = t.entity.sketch;
            if (r) {

                if (d.default.isSelectingMinExtrusionValueFace(r, o)) return !1;
                var l = d.default.getPathCorrespondSketchLoopInfo(r, o, n, t.entity);
                if (l) {

                    if ("innerLoop"   == =  l.loopType) {

                        var s, c = l.loop,
                        u = void 0,
                        p = v(r.faces);
                        try {

                            for (p.s(); !(s = p.n()).done;) {

                                var g = s.value;
                                if (g.id  ! ==   o) {

                                    var f = g.outerLoop;
                                    if (h.HSCore.Util.Math.isSamePolygon(f.discretePoints, c.discretePoints, .001)) {

                                        u = g.id;
                                        break
                                    }
                            }
                    }
            } catch (e) {

            p.e(e)
        } finally {

        p.f()
    }
if (!u) return;
var m = r.getExtrusionValue(u),
y = r.getExtrusionValue(o);
return !GeLib.MathUtils.largerOrEqual(m, y, .01)
}
if ("outerLoop"   == =  l.loopType) {

    var A, C = l.loop,
    S = void 0,
    w = v(r.faces);
    try {

        for (w.s(); !(A = w.n()).done;) {

            var _ = A.value;
            if (_.id  ! ==   o) {

                for (var M = Object.values(_.innerLoops), b = 0, P = M; b < P.length; b++) {

                    var x = P[b];
                    if (h.HSCore.Util.Math.isSamePolygon(C.discretePoints, x.discretePoints, .001)) {

                        S = _.id;
                        break
                    }
            }
        if (S) break
    }
}
} catch (e) {

w.e(e)
} finally {

w.f()
}
if (!S) {

    var E, k = v(r.faces);
    try {

        for (k.s(); !(E = k.n()).done;) {

            var H = E.value;
            if (H.id  ! ==   o) {

                var T, I = v(H.outerLoop.curves);
                try {

                    for (I.s(); !(T = I.n()).done;) {

                        var R = T.value;
                        if (this._isThisCurveCorrespondSelectingLine(n, R, r, t.entity)) {

                            var F = r.getExtrusionValue(o),
                            L = r.getExtrusionValue(H.id);
                            return !GeLib.MathUtils.largerOrEqual(L, F, .01)
                        }
                }
        } catch (e) {

        I.e(e)
    } finally {

    I.f()
}
}
}
} catch (e) {

k.e(e)
} finally {

k.f()
}
return "isBackgroundLine"
}
var D = r.getExtrusionValue(o),
B = r.getExtrusionValue(S);
return !GeLib.MathUtils.largerOrEqual(B, D, .01)
}
}
}
}
}
}
}, {

key: "_isThisCurveCorrespondSelectingLine",
value: function(e, t, n, i) {

    var a = n.getBackgroundOuter();
    if (!a  ||  a.length < 3) return !1;
    var o = a.map((function(e) {

        return new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(n.convert3dMatrix)
    })),
r = (new THREE.Plane).setFromCoplanarPoints(o[0], o[1], o[o.length - 1]),
l = h.HSCore.Util.Matrix3DHandler.getMatrix4(i),
s = e.map((function(e) {

    var t = new THREE.Vector3(e.x, e.y, e.z);
    return t.applyMatrix4(l), r.projectPoint(t)
}));
return !!d.default.isThisCurveCorrespondPath(t, s, n)
}
}, {

key: "_isPathParallelBackgroundFace",
value: function(e) {

    if (!this.backgroundNormal_molding) return !1;
    var t = e.map((function(e) {

        return new THREE.Vector3(e.x, e.y, e.z)
    })),
n = GeLib.PolygonUtils.getPolygonNormal(t);
return !(!n  ||  !GeLib.VectorUtils.isNormalParallel(n.normalize(), this.backgroundNormal_molding.normalize(), .01))
}
}, {

key: "_setBackgroundNormal",
value: function() {

    var e = this.app.activeEnvironmentId;
    if (!this.backgroundNormal_molding)
    if (e   == =  HSFPConstants.Environment.CustomizedCeilingModel) {

        var t = new THREE.Vector3(0, 0, -1);
        this.backgroundNormal_molding = t
    } else if (e   == =  HSFPConstants.Environment.CustomizedPlatform) {

    var n = new THREE.Vector3(0, 0, 1);
    this.backgroundNormal_molding = n
} else if (e   == =  HSFPConstants.Environment.CustomizedBackgroundWall) {

var i = this.app.activeEnvironment.face.getOuterLoopPolygon().map((function(e) {

    return new THREE.Vector3(e.x, e.y, e.z)
})),
a = GeLib.PolygonUtils.getPolygonNormal(i);
this.backgroundNormal_molding = a
}
}
}, {

key: "_isPathsPerpendicularBackground",
value: function(e) {

    if (!this.backgroundNormal_molding) return !1;
    var t = [];
    e  &&  e.length > 2  &&  !(e[0] instanceof THREE.Vector3)  &&  (t = e.map((function(e) {

        return new THREE.Vector3(e.x, e.y, e.z)
    })));
var n = t.length > 0 ? t : e;
if (e = n, !this._isLineSelecting  &&  e  &&  e.length > 2) {

    var i = GeLib.PolygonUtils.getPlaneFromPolygon(n);
    if (GeLib.VectorUtils.isPerpendicular(this.backgroundNormal_molding, i.normal)) return !0
}
return !1
}
}, {

key: "_getCorrectAttachedFace",
value: function(e, t, n, i) {

    var o = n[0].clone().sub(n[n.length - 1]).normalize(),
    r = d.default.getDocIdByMeshName(e, i);
    i instanceof h.HSCore.Model.CustomizedModelLightSlot  &&  (i = i.getUniqueParent());
    var l = WebCADModelAPI.getSegmentSubPath(i.webCADDocument, n, r);
    if (t  &&  GeLib.VectorUtils.isPerpendicular(this.backgroundNormal_molding, o)  &&  GeLib.VectorUtils.isPerpendicular(this.backgroundNormal_molding, t)  &&  l  &&  l.size > 1) {

        var s, c = v(l.entries());
        try {

            for (c.s(); !(s = c.n()).done;) {

                var u = (0, a.default)(s.value, 2),
                p = u[0],
                g = u[1];
                if (p  &&  p  !=  e  &&  (g  &&  GeLib.VectorUtils.isNormalParallel(this.backgroundNormal_molding, g, .001))) {

                    e = p, t = g;
                    break
                }
        }
} catch (e) {

c.e(e)
} finally {

c.f()
}
}
if ("baseboard"   == =  this._moldingType  &&  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedBackgroundWall) {

    var f = new THREE.Vector3(0, 0, -1);
    if (t  &&  GeLib.VectorUtils.isPerpendicular(f, o)  &&  GeLib.VectorUtils.isNormalParallel(f, t)  &&  l  &&  l.size > 1) {

        var m, y = v(l.entries());
        try {

            for (y.s(); !(m = y.n()).done;) {

                var A = (0, a.default)(m.value, 2),
                C = A[0],
                S = A[1];
                if (C  &&  C  !=  e  &&  (S  &&  GeLib.VectorUtils.isPerpendicular(f, S, .001))) {

                    e = C, t = S;
                    break
                }
        }
} catch (e) {

y.e(e)
} finally {

y.f()
}
}
}
return [e, t]
}
}, {

key: "_initStrategies",
value: function() {

    f.HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  (this._strategies.push(new m.NCustomizedMolding2DStrategy), this._strategies.push(new g.NCustomizedMoldingStrategy))
}
}])
}(f.HSApp.Cmd.Command);
S.CmdAddCatalogMolding = w
}
