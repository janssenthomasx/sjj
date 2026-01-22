/**
 * Module: module_404736
 * Original ID: 404736
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294));
n(a(633512));

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
var p = HSApp.Util.Core.define("hsw.plugin.customizedmodeling"),
f = function(e) {

    function t(e, a) {

        var n;
        return (0, r.default)(this, t),
        (n = u(this, t))._autoRecommendPlugin = e,
        n._cmdMgr = a,
        n._app = HSApp.App.getApp(),
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._app.getActive2DView();
            if (e) {

                var t = e.context;
                if (!e.findDisplayObject(this)) {

                    var a = new p.RoomAttachedGizmo(t, e.displayLayers.temp, this);
                    e.registerDisplayObject(this, a)
                }
        }
}
}, {

key: "onReceive",
value: function(e, a) {

    var n, r, o, i, s, u, d = !1;
    if ("gizmo.click"   == =  e) {

        if (!a.room) return !0;
        (n = a.room) instanceof HSCore.Model.Ceiling  &&  (n = HSCore.Util.Ceiling.getCeilingFloor(n));
        var p = HSApp.Util.Recommend.getRoomContents(n).contentsIncludeGroup;
        if (HSApp.Util.Recommend.isSupportedSpace(n.roomType)  ||  !n.roomType  &&  p.some((function(e) {

            return HSApp.Util.Recommend.isAnchorContent(e)
        }))) this._cmdMgr.complete(this), this._autoRecommendPlugin.startRecommendFromToolbar(n), d = !0;
    else {

        LiveHint.show(ResourceManager.getString("liveHint_only_room"), void 0, void 0, {

            canclose: !0,
            closeCallback: function() {

                var e = HSApp.App.getApp().cmdManager;
                e.current  &&  e.current.type   == =  HSFPConstants.CommandType.CmdSelectRoomForAutoRecommend  &&  e.cancel()
            }
    }), d = !1
}
} else d = !!(r = t, o = "onReceive", i = this, s = 3, u = (0, c.default)((0, l.default)(1 & s ? r.prototype : r), o, i), 2 & s  &&  "function"  ==  typeof u ? function(e) {

return u.apply(i, e)
} : u)([e, a]);
return d
}
}, {

key: "onCleanup",
value: function() {

    LiveHint.hide()
}
}, {

key: "getDescription",
value: function() {

    return "智能搭配: 选择智能搭配房间"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SmartCollocation
}
}])
}(HSApp.Cmd.CompositeCommand);
t.default = f
}
