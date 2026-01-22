/**
 * Module: CmdInsertLayer
 * Original ID: 763100
 * Exports: CmdInsertLayer
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdInsertLayer = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(518193);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdInsertLayer = function(e) {

    function t(e, n) {

        var i;
        (0, a.default)(this, t),
        (i = d(this, t))._type = e,
        i._needCopyWall = n,
        i._request = void 0,
        i._session = void 0,
        i._topBottom = void 0;
        var r = c.HSApp.App.getApp().floorplan.scene,
        o = r.activeLayer,
        s = r.lastLayer,
        l = r.lowestLayer;
        return i._topBottom = "up"   == =  i._type  &&  o   == =  s  ||  "bottom"   == =  i._type  &&  o   == =  l,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            if (this._session = this.context.transManager.startSession(), !this._topBottom) {

                var e = this.context.transManager.createRequest(HSFPConstants.RequestType.RemoveConcealedWork, []);
                this.context.transManager.commit(e)
            }
        this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.InsertNewLayer, [this._type, this._needCopyWall]), this.context.transManager.commit(this._request)
    }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "fitSlab":
        return void this.fitScreen();
        case "complete":
        this.context.app.cmdManager.complete(this), this._session  &&  this._session.commit();
        default:
        return (i = t, a = "onReceive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

            return u.apply(r, e)
        } : u)([e, n])
}
var i, a, r, o, u
}
}, {

key: "fitScreen",
value: function() {

    var e = c.HSApp.App.getApp().floorplan,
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

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.LayerOperation
}
}, {

key: "getDescription",
value: function() {

    return "插入楼层"
}
}])
}(c.HSApp.Cmd.Command)
}
