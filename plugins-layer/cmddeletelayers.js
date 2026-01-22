/**
 * Module: CmdDeleteLayers
 * Original ID: 22053
 * Exports: CmdDeleteLayers
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteLayers = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(518193);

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
t.CmdDeleteLayers = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = c(this, t)).transMgr = void 0,
        e.transMgr = u.HSApp.App.getApp().transManager,
        e
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = this.transMgr.startSession(),
            n = u.HSApp.App.getApp().floorplan.scene.outdoorLayer,
            i = u.HSApp.App.getApp().floorplan.scene.ceilingLayer;
            u.HSApp.App.getApp().floorplan.scene.forEachLayer((function(t) {

                if (t  ! ==   n  &&  t  ! ==   i  &&  !u.HSApp.Util.Layer.isRootLayer(t)) {

                    var a = e.transMgr.createRequest(HSFPConstants.RequestType.DeleteLayer, [t]);
                    e.transMgr.commit(a)
                }
        })), t.commit()
}
}, {

key: "getDescription",
value: function() {

    return "多层操作-删除所有非1层"
}
}, {

key: "isInteractive",
value: function() {

    return !1
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.LayerOperation
}
}])
}(u.HSApp.Cmd.Command)
}
