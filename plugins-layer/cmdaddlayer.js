/**
 * Module: CmdAddLayer
 * Original ID: 471298
 * Exports: CmdAddLayer
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddLayer = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.CmdAddLayer = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = c(this, t)).context = e,
        r._layerType = n,
        r.needCopyWall = i,
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp().floorplan;
            this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.AddNewLayer, [e, this._layerType, this.needCopyWall]), this.context.transManager.commit(this._request)
        }
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, r, o, u;
    if ("fitSlab"  ! ==   e) return (i = t, a = "onReceive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

        return u.apply(r, e)
    } : u)([e, n]);
this.fitScreen()
}
}, {

key: "fitScreen",
value: function() {

    var e = HSApp.App.getApp().floorplan,
    t = e.active_camera,
    n = Object.values(e.scene.activeLayer.floorSlabs)[0];
    if (n) {

        n.dirtyGeometry();
        var i = n.bound;
        if (i  &&  i.isValid())
        if (t.type   == =  HSCore.Model.CameraTypeEnum.OrthView) {

            var a = e.scene.getLayerAltitude(e.scene.activeLayer);
            t.z = e.scene.activeLayer.height / 2 + a, t.target_z = t.z
        } else {

        var r = i.left + i.width / 2 - t.x,
        o = i.top + i.height / 2 - t.y;
        t.target_x  +=  r, t.target_y  +=  o, t.x  +=  r, t.y  +=  o;
        var s = e.scene.getLayerAltitude(e.scene.activeLayer);
        t.z = HSConstants.Constants.ORBITVIEW_CAMERA_TARGETPOINT_HEIGHT + s
    }
}
}
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "多层操作-添加".concat(1   == =  this._layerType ? "楼层" : "地下室")
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.LayerOperation
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.LayerOperation,
        clicksRatio: {

            id: 1   == =  this._layerType ? "addFloor" : "addBasement",
            name: 1   == =  this._layerType ? "添加楼层" : "添加地下室"
        }
}
}
}, {

key: "getMode",
value: function() {

    return 1   == =  this._layerType ? "addFloor" : "addBasement"
}
}])
}(HSApp.Cmd.Command)
}
