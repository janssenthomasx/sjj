/**
 * Module: CmdAlignLayers
 * Original ID: 361123
 * Exports: CmdAlignLayers
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAlignLayers = void 0;
var a = i(n(797560)),
r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = n(243592),
p = n(635589),
f = n(518193),
h = n(815362),
g = n(500992),
y = n(876712);

function v(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function m(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? v(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function S(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function _(e, t, n, i) {

    var a = (0, u.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CmdAlignLayers = function(e) {

    function t(e, n) {

        var i;
        return (0, r.default)(this, t),
        (i = S(this, t)).targetLayer = void 0,
        i.activeLayer = void 0,
        i.targetLayer2D = void 0,
        i.activeLayer2D = void 0,
        i.prevSiblingNode = void 0,
        i.prevPixiZIndex = void 0,
        i.session = void 0,
        i.sketch2d = void 0,
        i.inference = void 0,
        i.params = void 0,
        i.startPosition = void 0,
        i.pos = void 0,
        i.endPosition = void 0,
        i.distance = void 0,
        i.offset = void 0,
        i.pixiContext = void 0,
        i.layersParentPixiNode = void 0,
        i.currentStep = 0,
        i.styles = void 0,
        i._hiddenContents = void 0,
        i._hasHideWallDimensions = !1,
        i._hasShowUnderlayImg = !0,
        i._underlayImgPopUpContainers = void 0,
        i.targetLayer = e[0],
        i.sketch2d = e[0].getRoot(),
        i.params = n,
        i.startPosition = void 0,
        i.endPosition = new h.Vector2,
        i.distance = 0,
        i.offset = new h.Vector2,
        i._hiddenContents = new Set,
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "step",
        get: function() {

            return this.currentStep
        }
}, {

key: "canvas",
get: function() {

    return this.context.app.getActive2DView()
}
}, {

key: "dimensions",
get: function() {

    return []
}
}, {

key: "onExecute",
value: function() {

    this.context.app.selectionManager.unselectAll(), this.session = this.context.transManager.startSession(), this._hookUpListeners(), this.activeLayer = this.context.app.activeDocument.scene.activeLayer;
    var e = this.context.app.activeView;
    this.pixiContext = e.context.pixiContext, this.targetLayer2D = e.displayList[this.targetLayer.id], this.activeLayer2D = e.displayList[this.activeLayer.id], this.layersParentPixiNode = this.activeLayer2D.parent.pixiNode, this.context.app.floorplan.scene.underlayLayer = this.targetLayer, this.startAlignLayers()
}
}, {

key: "startAlignLayers",
value: function() {

    this.step0()
}
}, {

key: "step0",
value: function() {

    this.currentStep = 0, this._hideUnderlayImg(), this._hideContents(), this._reArrangeDisplayLayers(), this.startPosition = new h.Vector2, this._createGizmo(), this.targetLayer.setFlagOn(p.HSCore.Model.LayerFlagEnum.deActive), this._hideWallDimensions(), this.dirtyLayersDeep()
}
}, {

key: "step1",
value: function() {

    this.currentStep = 1, this.pixiContext.setContainerOpacity(this.activeLayer2D.pixiNode, .4), this.activeLayer2D.node  &&  this.activeLayer2D.node.style("opacity", .4), this.targetLayer.setFlagOff(p.HSCore.Model.LayerFlagEnum.deActive), this.targetLayer.setFlagOn(p.HSCore.Model.LayerFlagEnum.active), this.targetLayer2D.clearFloorsMask();
    var e = this.gizmo.pos;
    this.gizmo.beginPosition = new h.Vector2(e.x, e.y), this.gizmo.updateStartIndicator(), this.gizmo.refreshSnapHelper(), this.dirtyLayersDeep()
}
}, {

key: "step2",
value: function() {

    this.currentStep = 2, this.targetLayer.setFlagOff(p.HSCore.Model.LayerFlagEnum.deActive), this.targetLayer.setFlagOn(p.HSCore.Model.LayerFlagEnum.active), this._isPossibleLoseContents() ? this._showConfirmDialog() : (this._commitRequest(), this.onESC())
}
}, {

key: "_hideUnderlayImg",
value: function() {

    var e;
    this._hasShowUnderlayImg = !(null   == =  (e = this.context.app.floorplan.scene.activeLayer.underlay)  ||  void 0   == =  e  ||  !e.show), this._hasShowUnderlayImg  &&  this.context.app.floorplan.scene.activeLayer.underlay.showBackground(!1), this._underlayImgPopUpContainers = document.querySelectorAll(".underlayimg-popup-container"), this._underlayImgPopUpContainers.forEach((function(e) {

        return e.hidden = !0
    }))
}
}, {

key: "_showUnderlayImg",
value: function() {

    var e;
    this._hasShowUnderlayImg  &&  (null   == =  (e = this.context.app.floorplan.scene.activeLayer.underlay)  ||  void 0   == =  e  ||  e.showBackground(!0)), this._underlayImgPopUpContainers.forEach((function(e) {

        return e.hidden = !1
    }))
}
}, {

key: "_translateUnderlayImg",
value: function(e) {

    var t = e.getData();
    this._ungroupDisconnectedFaceGroups(), t = m(m({
    }, t), {
}, {

show: this._hasShowUnderlayImg
});
var n = this.canvas.modelPointToCanvas(this.offset);
t.x  +=  n.x, t.y  +=  n.y, t.cadPoints = t.cadPoints.map((function(e) {

    return {

        x: e.x + n.x,
        y: e.y + n.y
    }
})), e.show = this._hasShowUnderlayImg;
var i = this.context.transManager.createRequest(HSFPConstants.RequestType.UpdateUnderlay, [t, this.activeLayer]);
this.context.transManager.commit(i)
}
}, {

key: "_ungroupDisconnectedFaceGroups",
value: function() {

    this.activeLayer.forEachFace((function(e) {

        if (p.HSCore.Util.FaceGroup.isFaceGroup(e)) {

            var t = p.HSCore.Util.FaceGroup.getGroupFaces(e);
            p.HSCore.Util.Face.isFacesConnected(t)  ||  t.forEach((function(e) {

                return p.HSCore.Util.Paints.disconnectFromFaceGroup(e)
            }))
    }
}))
}
}, {

key: "_commitRequest",
value: function() {

    var e = this;
    LiveHint.show(ResourceManager.getString("plugin_structure_align_layers_loading"), void 0, void 0, {

        canclose: !1,
        status: LiveHint.statusEnum.loading
    }), setTimeout((function() {

    e._applyAlignLayers(), e.dirtyLayersDeep(), e.onESC(), LiveHint.show(ResourceManager.getString("plugin_structure_align_layers_complete"), 3e3, void 0, {

        status: LiveHint.statusEnum.completed
    })
}), 100)
}
}, {

key: "_isPossibleLoseContents",
value: function() {

    var e = (0, y.isLayerSlabsEdited)(this.activeLayer),
    t = (0, y.hasSketchCeiling)(this.activeLayer),
    n = !(0, y.isFloorsOverlapAfterOffset)(this.activeLayer, this.offset);
    return e  ||  t  ||  n
}
}, {

key: "_showConfirmDialog",
value: function() {

    var e = this;
    g.Modal.simple({

        title: ResourceManager.getString("plugin_structure_align_layers_modal_title"),
        content: React.createElement("div", null, ResourceManager.getString("plugin_structure_align_layers_modal_content1"), React.createElement("br", null), ResourceManager.getString("plugin_structure_align_layers_modal_content2")),
        enableCheckbox: !1,
        okButtonContent: ResourceManager.getString("plugin_structure_align_layers_modal_ok"),
        cancelButtonContent: ResourceManager.getString("plugin_structure_align_layers_modal_cancel"),
        onOk: function() {

            return e._commitRequest()
        },
    onCancel: function() {

        return e.cancelCmd()
    }
})
}
}, {

key: "onReceive",
value: function(e, n) {

    var i = n.event;
    switch (e) {

        case "click":
        return n.event  &&  2   == =  n.event.button ? this.onESC() : this._nextStep(), !0;
        case "keydown":
        n  &&  n.keyCode  &&  27   == =  n.keyCode  &&  this.onESC();
        break;
        case "mousemove":
        if ("mouseup"   == =  i.type) return !1;
        break;
        case "gizmo.mousemove":
        this._updatePosition(n)
    }
return !!_(t, "onReceive", this, 3)([e, n])
}
}, {

key: "_create2DGizmo",
value: function(e) {

    return new d.AlignLayersGizmo(e.context, e.displayLayers.temp, this, !1)
}
}, {

key: "onESC",
value: function() {

    this.context.app.cmdManager.cancel(this)
}
}, {

key: "onCancel",
value: function(e) {

    _(t, "onCancel", this, 3)([e])
}
}, {

key: "cancelCmd",
value: function() {

    this.context.app.cmdManager.current   == =  this  &&  this.context.app.cmdManager.cancel()
}
}, {

key: "onCleanup",
value: function() {

    this.currentStep = 0, this._clearLayersFlag(), this.context.app.floorplan.scene.underlayLayer = void 0, this._restoreDisplayLayers(), this._restoreWallDimensions(), this._showUnderlayImg(), this._showContents(), this.dirtyLayersDeep(), this.destroyGizmo(), this._unHookListeners()
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "多层对齐"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.Sketch
}
}, {

key: "_hideWallDimensions",
value: function() {

    this.context.app.appSettings.getViewItem("dimensionVisiable")  &&  (this.context.app.appSettings.setViewItem("dimensionVisiable", !1), this._hasHideWallDimensions = !0, this.context.app.updateDocumentWithViewOptions())
}
}, {

key: "_restoreWallDimensions",
value: function() {

    this._hasHideWallDimensions  &&  (this.context.app.appSettings.setViewItem("dimensionVisiable", !0), this._hasHideWallDimensions = !1, this.context.app.updateDocumentWithViewOptions())
}
}, {

key: "_hookUpListeners",
value: function() {

    this._signalHook.listen(this.context.app.transManager.signalUndone, this.cancelCmd).listen(this.context.app.transManager.signalRedone, this.cancelCmd)
}
}, {

key: "_unHookListeners",
value: function() {

    this._signalHook.dispose()
}
}, {

key: "_hideContents",
value: function() {

    var e = this;
    this.context.app.floorplan.forEachContent((function(t) {

        t.isFlagOff(p.HSCore.Model.EntityFlagEnum.hidden)  &&  (t.setFlagOn(p.HSCore.Model.EntityFlagEnum.hidden, !0), e._hiddenContents.add(t))
    }))
}
}, {

key: "_showContents",
value: function() {

    this._hiddenContents.forEach((function(e) {

        e.setFlagOff(p.HSCore.Model.EntityFlagEnum.hidden, !0)
    })), this._hiddenContents.clear()
}
}, {

key: "dirtyLayersDeep",
value: function() {

    this.activeLayer2D.setDirty(!0), this.targetLayer2D.setDirty(!0), this.activeLayer2D.dirtyGraph(), this.targetLayer2D.dirtyGraph()
}
}, {

key: "_nextStep",
value: function() {

    if (this.gizmo.isValidPointer) switch (this.currentStep) {

        case 0:
        this.step1();
        break;
        case 1:
        this.step2();
        break;
        case 2:
        this.onESC()
    }
}
}, {

key: "_createGizmo",
value: function() {

    _(t, "createGizmo", this, 3)([]), this.showGizmo = !1, this.gizmo.refreshSnapHelper()
}
}, {

key: "_createRequest",
value: function() {

    return this.context.transManager.createRequest(HSFPConstants.RequestType.TranslateLayer, [this.context.app.floorplan, this.activeLayer, new h.Vector3(this.offset.x, this.offset.y, 0)])
}
}, {

key: "_updatePosition",
value: function(e) {

    var t = e.offset,
    n = e.pos;
    this.offset = t, this.endPosition = n, this.distance = p.HSCore.Util.Math.getDistance(this.startPosition, this.endPosition)
}
}, {

key: "_applyAlignLayers",
value: function() {

    var e = this.offset;
    if (!HSMath.MathUtil.isNearlyZero(e.x)  ||  !HSMath.MathUtil.isNearlyZero(e.y)) {

        var t = this.context.transManager.createRequest(HSFPConstants.RequestType.RemoveConcealedWork, []);
        this.context.transManager.commit(t);
        var n = this._createRequest();
        this.context.transManager.commit(n);
        var i = this.activeLayer.underlay;
        i  &&  this._translateUnderlayImg(i), this.context.app.cmdManager.complete(this), this.session.commit()
    }
}
}, {

key: "_reArrangeDisplayLayers",
value: function() {

    var e = this.layersParentPixiNode.getChildIndex(this.targetLayer2D.pixiNode);
    this.prevPixiZIndex = this.layersParentPixiNode.getChildIndex(this.activeLayer2D.pixiNode), this.layersParentPixiNode.setChildIndex(this.activeLayer2D.pixiNode, e + 1), this.prevSiblingNode = this.activeLayer2D.node.previous(), this.activeLayer2D.group.insertAfter(this.activeLayer2D.node, this.targetLayer2D.node), this.targetLayer2D.applyFloorsMask(this.activeLayer2D), this.pixiContext.setContainerOpacity(this.targetLayer2D.pixiNode, 0)
}
}, {

key: "_restoreDisplayLayers",
value: function() {

    this.activeLayer2D.group.insertAfter(this.activeLayer2D.node, this.prevSiblingNode), this.targetLayer2D.clearFloorsMask(), this.activeLayer2D.parent.pixiNode.setChildIndex(this.activeLayer2D.pixiNode, this.prevPixiZIndex), this.activeLayer2D.pixiNode.filters = null, this.targetLayer2D.pixiNode.filters = null, this.activeLayer2D.node.style("opacity", null)
}
}, {

key: "_clearLayersFlag",
value: function() {

    this.targetLayer.setFlagOff(p.HSCore.Model.LayerFlagEnum.deActive), this.targetLayer.setFlagOff(p.HSCore.Model.LayerFlagEnum.active), this.activeLayer.setFlagOff(p.HSCore.Model.LayerFlagEnum.deActive), this.activeLayer.setFlagOff(p.HSCore.Model.LayerFlagEnum.active)
}
}])
}(f.HSApp.Sketch2d.Cmd.CmdBase)
}
