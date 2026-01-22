/**
 * Module: CmdAddMitreMolding
 * Original ID: 474537
 * Exports: CmdAddMitreMolding
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddMitreMolding = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(815362);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CmdAddMitreMolding = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        (o = p(this, t)).app = void 0,
        o.iconImg = void 0,
        o.productMeta = void 0,
        o.miniImagePreviewCtrl = void 0,
        o.lastHoveredEntity = void 0,
        o.lastClickEntity = void 0,
        o.addMoldingFaces = void 0,
        o.lastHighlightEdgeMeshName = void 0,
        o.app = HSApp.App.getApp(),
        o.productMeta = e,
        o.iconImg = i,
        o.lastHoveredEntity = void 0,
        o.lastClickEntity = void 0,
        o.miniImagePreviewCtrl = null,
        o.addMoldingFaces = void 0,
        o.lastHighlightEdgeMeshName = void 0,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            this.app.selectionManager.unselectAll(), this.app.is3DViewActive()  ||  this.app.switchPrimaryViewMode(HSApp.View.ViewModeEnum.OrbitView)
        }
}, {

key: "onReceive",
value: function(e, n) {

    if (null  ==  n  ||  !n.entity) return h(t, "onReceive", this, 3)([e, n]);
    var i = n.entity,
    a = n.event,
    o = n.pickResults,
    r = void 0   == =  o ? [] : o;
    switch (e) {

        case "mousemove":
        var l = r[0]  ||  {
        };
    return this.addMoldingFaces = void 0, this.canAddMitreMolding(l) ? this.highlightMeshes(l) : this.clearHighlightMeshes(this.lastHoveredEntity), this.renderMiniImagePreview(n);
    case "mouseover":
    return this.clearHighlightMeshes(this.lastHoveredEntity), this.lastHoveredEntity = i, !0;
    case "click":
    if (this.lastHoveredEntity = i, this.lastClickEntity = i, 0   == =  a.button) this.applyMolding();
    else if (2   == =  a.button) return this.mgr.cancel(this), !0;
    break;
    default:
    return h(t, "onReceive", this, 3)([e, n])
}
return !1
}
}, {

key: "canAddMitreMolding",
value: function(e) {

    var t, n = e.viewObject,
    i = e.meshName,
    a = null  ==  n  ||  null   == =  (t = n.meshEdgeMap)  ||  void 0   == =  t ? void 0 : t.get(i),
    o = null  ==  n ? void 0 : n.entity;
    if (o instanceof u.HSCore.Model.Face  &&  a) {

        var r, l, s = new d.Line3d(a.from, a.to),
        c = [],
        p = o.getMaster();
        if (p instanceof u.HSCore.Model.Opening) return !1;
        if (null  ! ==   (r = p.auxFaceList)  &&  void 0  ! ==   r  &&  r.find((function(e) {

            return e.id   == =  o.id
        }))) return !1;
    var g = [];
    return (p instanceof u.HSCore.Model.NCustomizedBeam  ||  (p instanceof u.HSCore.Model.Wall  ||  p instanceof u.HSCore.Model.NCustomizedStructure)  &&  p.height3d  >=  this.app.floorplan.scene.activeLayer.height)  &&  g.push("top"), p instanceof u.HSCore.Model.NCustomizedBeam  ||  g.push("bottom"), g.includes(p.getFaceType(o)) ? !1 : (null   == =  (l = p.faceList)  ||  void 0   == =  l  ||  l.forEach((function(e) {

        g.includes(p.getFaceType(e))  ||  e.id  ! ==   o.id  &&  c.push([o, e])
    })), this.addMoldingFaces = c.find((function(e) {

    var t = u.HSCore.Util.Face.calcVertPositiveCorner(e[0], e[1]);
    return 1   == =  t.length  &&  1   == =  d.MathAlg.CalculateOverlap.curve3ds(s, t[0][0]).length
})), !!this.addMoldingFaces)
}
return !1
}
}, {

key: "highlightMeshes",
value: function(e) {

    var t = e.viewObject,
    n = e.meshName,
    i = t.entity;
    (i instanceof u.HSCore.Model.Face  ||  n  ||  this.lastHighlightEdgeMeshName  ! ==   n)  &&  (this.clearHighlightMeshes(i), this.app.getActive3DView().displayList[i.id].highlightEdge(n), this.lastHighlightEdgeMeshName = n)
}
}, {

key: "applyMolding",
value: function() {

    if (this.lastClickEntity instanceof u.HSCore.Model.Face  &&  this.addMoldingFaces) {

        var e = [];
        this.addMoldingFaces.forEach((function(t) {

            return e.push(t.id)
        }));
    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.AddMiterMolding, [this.productMeta, e]);
    this.context.transManager.commit(t), this.clearHighlightMeshes(this.lastHoveredEntity)
} else this.showDialogMessageOpenOtherEnv()
}
}, {

key: "showDialogMessageOpenOtherEnv",
value: function() {

    var e = this,
    t = "",
    n = function() {
    };
if (this.lastClickEntity instanceof u.HSCore.Model.CustomizedPMInstanceModel  &&  (t = "plugin_walldecoration_add_face_corner_DIY", n = function() {

    HSApp.Selection.Manager.select(e.lastClickEntity, void 0);
    var t = e.app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom);
    null  ==  t  ||  t.cancelSingleRoom(), e.app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedPm).onUIEditBtnClk()
}), this.lastClickEntity instanceof u.HSCore.Model.CustomizedPlatform  &&  (t = "plugin_walldecoration_add_face_corner_platform", n = function() {

e.app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).selectTargetFace([e.lastClickEntity], null, HSFPConstants.Environment.CustomizedPlatform)
}), this.lastClickEntity instanceof u.HSCore.Model.NCustomizedPlatform  &&  (t = "plugin_walldecoration_add_face_corner_platform", n = function() {

e.app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).selectTargetFace([e.lastClickEntity], null, HSFPConstants.Environment.NCustomizedPlatform)
}), this.lastClickEntity instanceof u.HSCore.Model.NCustomizedBackgroundWall  &&  (t = "plugin_walldecoration_add_face_corner_background_wall", n = function() {

var t = u.HSCore.Util.Content.getHostedFace(e.lastClickEntity);
(null  ==  t ? void 0 : t.getUniqueParent())  &&  e.app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).enterCustomizedFeatureModelEnv(t, HSFPConstants.Environment.CustomizedBackgroundWall)
}), this.lastClickEntity instanceof u.HSCore.Model.NCustomizedBackgroundWall  &&  (t = "plugin_walldecoration_add_face_corner_background_wall", n = function() {

var t = u.HSCore.Util.Content.getHostedFace(e.lastClickEntity);
(null  ==  t ? void 0 : t.getUniqueParent())  &&  e.app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).enterNCustomizedFeatureModelEnv(t, HSFPConstants.Environment.NCustomizedBackgroundWall)
}), this.lastClickEntity instanceof u.HSCore.Model.NCustomizedCeilingModel  &&  (t = "plugin_walldecoration_add_face_corner_ceiling", n = function() {

e.app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).selectTargetFace([e.lastClickEntity], null, HSFPConstants.Environment.CustomizedCeilingModel)
}), this.lastClickEntity instanceof u.HSCore.Model.NCustomizedCeilingModel  &&  (t = "plugin_walldecoration_add_face_corner_ceiling", n = function() {

e.app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).selectTargetFace([e.lastClickEntity], null, HSFPConstants.Environment.NCustomizedCeilingModel)
}), ""  ! ==   t) {

var i = ResourceManager.getString(t),
a = "&nbsp;
&nbsp;
<span class='action add-face-corner-live-hint-button'>".concat(ResourceManager.getString("plugin_walldecoration_add_face_corner_btn"), "</span>");
LiveHint.show(i, void 0, (function() {

    e.mgr.cancel(e), LiveHint.hide(), n()
}), {

canclose: !0,
undefined: void 0,
append: a
})
}
}
}, {

key: "createMiniImagePreview",
value: function(e) {

    this.destroyMiniImagePreview(), this.miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init()
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (this.miniImagePreviewCtrl  ||  (e.icon  ||  (e.icon = this.iconImg), this.createMiniImagePreview(e)), this.miniImagePreviewCtrl  &&  null  !=  e  &&  e.event) {

        this.miniImagePreviewCtrl.title = ResourceManager.getString("plugin_walldecoration_add_face_corner_tip");
        var t = e.event;
        if (t.clientX  &&  t.clientY) {

            var n = {

                x: t.clientX,
                y: t.clientY
            };
        this.miniImagePreviewCtrl.render(n)
    }
return !0
}
return !1
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null)
}
}, {

key: "cancel",
value: function(e) {

    this.onCleanup()
}
}, {

key: "complete",
value: function(e) {

    this.onCleanup()
}
}, {

key: "onCleanup",
value: function() {

    this.app.selectionManager.unselectAll(), this.destroyMiniImagePreview(), this.clearHighlightMeshes(this.lastHoveredEntity)
}
}, {

key: "clearHighlightMeshes",
value: function(e) {

    var t;
    if (e) {

        var n = this.app.getActive3DView().displayList[e.id];
        null  ==  n  ||  null   == =  (t = n.removeHighlightEdge)  ||  void 0   == =  t  ||  t.call(n, this.lastHighlightEdgeMeshName)
    }
}
}, {

key: "getDescription",
value: function() {

    return "添加阳角线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command)
}
