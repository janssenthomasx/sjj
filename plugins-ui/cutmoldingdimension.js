/**
 * Module: CutMoldingDimension
 * Original ID: 3333
 * Exports: CutMoldingDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.CutMoldingDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(518193),
d = n(815362),
p = n(367441),
h = i(n(941587)),
f = n(635589);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CutMoldingDimension = function(e) {

    function t(e, n, i, a) {

        var r;
        (0, o.default)(this, t),
        (r = g(this, t, [e, n, i])).lineDimLeft = void 0,
        r.lineDimRight = void 0,
        r.lineDimMid = void 0,
        r.startPt = void 0,
        r.endPt = void 0,
        r.pickPt = void 0,
        r.activeDimIndex = 0,
        r.linearDimensions = [],
        r.content = void 0,
        r.midLineStartZ = void 0;
        var s = a.startPt,
        l = a.endPt;
        return r.entity = i,
        r.startPt = s,
        r.endPt = l,
        r.content = i,
        r.midLineStartZ = r.computeMidLineStartZ(),
        r.initDimensions(e, n, i),
        r.childItems.forEach((function(t) {

            r.signalHook.listen(t.inputSwitching, (function() {

                return r.handleInputSwitch()
            })).listen(e.signalCameraChanged, r.hide)
    })),
r
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "handleInputSwitch",
        value: function() {

            this.activeDimIndex = (this.activeDimIndex + 1) % 2, this.linearDimensions[this.activeDimIndex].updateState(u.HSApp.View.T3d.GizmoInputStateEnum.focus, focus)
        }
}, {

key: "initDimensions",
value: function(e, t, n) {

    var i = new u.HSApp.View.T3d.LinearDimension(e, t, n, void 0, void 0, !0, void 0, void 0, u.HSApp.View.T3d.GizmoInputStateEnum.focus | u.HSApp.View.T3d.GizmoInputStateEnum.editable);
    this.lineDimLeft = i, this.addChildGizmo(i), this.linearDimensions.push(i);
    var o = new u.HSApp.View.T3d.LinearDimension(e, t, n, void 0, void 0, !0);
    this.lineDimRight = o, this.addChildGizmo(o), this.linearDimensions.push(o);
    var a = 2 * this.entity.YSize,
    r = new y(e, t, n, {

        length: a
    });
this.lineDimMid = r, this.addChildGizmo(r)
}
}, {

key: "computeMidLineStartZ",
value: function() {

    var e = this.startPt.z,
    t = this.content.YSize;
    return this.content instanceof f.HSCore.Model.Cornice ? e + 1.5 * t + .05 : this.content instanceof f.HSCore.Model.Baseboard ? e + .5 * t - .05 : e
}
}, {

key: "update",
value: function(e) {

    e ? (this.pickPt = e, this.lineDimRight.updateDimensionData({

        start: this.startPt,
        end: this.pickPt
    }), this.lineDimRight.onContentFieldChange(), this.lineDimLeft.updateDimensionData({

    start: this.endPt,
    end: this.pickPt
}), this.lineDimLeft.onContentFieldChange(), this.lineDimMid.updateData({

start: new d.Vector3(this.pickPt.x, this.pickPt.y, this.midLineStartZ)
}), this.lineDimMid.draw()) : this.hide()
}
}, {

key: "hide",
value: function() {

    this.lineDimLeft.hide(), this.lineDimRight.hide(), this.lineDimMid.hide()
}
}, {

key: "onCleanup",
value: function() {

    this.signalHook.dispose(), this.signalHook = void 0, v(t, "onCleanup", this, 3)([])
}
}, {

key: "createLine",
value: function(e, t) {

    var n = h.default.createGizmoMaterial(p.LineBasicMaterial, {

        color: u.HSApp.View.T3d.Constants.CONTENT_LINEDIMENSION_COLOR,
        lineWidth: u.HSApp.View.T3d.Constants.CONTENT_LINEDIMENSION_SIZE
    }),
i = u.HSApp.View.T3d.Util.ModelSpaceToViewSpace(e),
o = u.HSApp.View.T3d.Util.ModelSpaceToViewSpace(t),
a = T3Dx.Three2T3d.createMeshNode(u.HSApp.View.T3d.Util.createLineGeometry(i, o), n);
return a.getComponent(p.MeshComponent).getMesh().setBoundingBox(p.BoundingBox.maxBox().clone()), a
}
}])
}(u.HSApp.View.Base.Gizmo);
var y = t.default = function(e) {

    function t(e, n, i, a) {

        var r;
        (0, o.default)(this, t),
        (r = g(this, t, [e, n, i])).startPt = new d.Vector3,
        r.endPt = new d.Vector3,
        r.mesh = void 0,
        r.length = void 0;
        var s = a.length;
        return r.length = s,
        r
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "createMesh",
        value: function() {

            var e = h.default.createGizmoMaterial(p.LineBasicMaterial, {

                color: u.HSApp.View.T3d.Constants.CONTENT_LINEDIMENSION_COLOR,
                lineWidth: u.HSApp.View.T3d.Constants.CONTENT_LINEDIMENSION_SIZE
            }),
        t = [0, -this.length, 0],
        n = T3Dx.Three2T3d.createMeshNode(u.HSApp.View.T3d.Util.createLineGeometry([0, 0, 0], t), e);
        return this.mesh = n, this.updateMesh(), n.setPickable(!1), n
    }
}, {

key: "updateMesh",
value: function() {

    this.mesh.setTranslation(this.startPt)
}
}, {

key: "updateData",
value: function(e) {

    var t = e.start,
    n = u.HSApp.View.T3d.Util.ModelSpaceToViewSpace(t);
    this.startPt = new d.Vector3(n)
}
}, {

key: "draw",
value: function() {

    this.node ? (this.layer.removeChild(this), this.updateMesh()) : (this.node = new p.Node, this.mesh = this.createMesh(), this.node.addChild(this.mesh)), this.layer.addChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "hide",
value: function() {

    v(t, "hide", this, 3)([]), this.layer.removeChild(this)
}
}, {

key: "onCleanup",
value: function() {

    this.hide(), v(t, "onCleanup", this, 3)([])
}
}])
}(u.HSApp.View.T3d.Gizmo)
}
