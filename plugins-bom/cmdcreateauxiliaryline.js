/**
 * Module: CmdCreateAuxiliaryLine
 * Original ID: 708246
 * Exports: CmdCreateAuxiliaryLine
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCreateAuxiliaryLine = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(28982);

function d(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.CmdCreateAuxiliaryLine = function(e) {

    function t() {

        var e;
        (0, r.default)(this, t);
        for (var a = arguments.length, n = new Array(a), o = 0; o < a; o++) n[o] = arguments[o];
        return (e = d(this, t, [].concat(n)))._gizmo = void 0,
        e._canvas = void 0,
        e
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            this.context.app.selectionManager.unselectAll(), this._canvas = this.context.app.getActive2DView();
            var e = this._canvas,
            t = e.gizmoManager,
            a = e.context,
            n = e.displayLayers;
            this._gizmo = new u.CreateAuxiliaryLineGizmo(a, n.temp, this), t.addGizmo(this._gizmo), this._canvas.context.cursorStatus.setCurrentStatus("cursor: url(".concat(HSConstants.Resources.svgs.guideLineCursor, ") 0 0, auto;
            "))
        }
}, {

key: "onReceive",
value: function(e, a) {

    var n = a.event;
    switch (e) {

        case "mousedown":
        return !1;
        case "mousemove":
        return "mouseup"   == =  n.type  ||  this._gizmo.mouseMoveHandler(n), !1;
        case "click":
        var r = HSApp.App.getApp();
        if (!r.appSettings.getViewItem("auxiliaryLineVisible")) r.appSettings.setViewItem("auxiliaryLineVisible", !0), appSettingsUtil.save("auxiliaryLineVisible"), Object.values(r.floorplan.scene.activeLayer.auxiliaryLines).forEach((function(e) {

            e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden), e.dirty()
        }));
    return this._gizmo.mouseClickHandler(n), !1
}
return !! function(e, t, a, n) {

    var r = (0, c.default)((0, l.default)(1 & n ? e.prototype : e), t, a);
    return 2 & n  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(a, e)
    } : r
}(t, "onReceive", this, 3)([e, a])
}
}, {

key: "onCleanup",
value: function() {

    this._gizmo  &&  (this._canvas.gizmoManager.removeGizmo(this._gizmo), this._gizmo.onCleanup()), this._canvas.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default)
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "drawAuxiliaryLine",
            name: "绘制户型辅助线"
        }
}
}
}, {

key: "getDescription",
value: function() {

    return "进入辅助线绘制模式"
}
}, {

key: "isInteractive",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
