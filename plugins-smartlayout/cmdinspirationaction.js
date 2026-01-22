/**
 * Module: CmdInspirationAction
 * Original ID: 565501
 * Exports: CmdInspirationAction
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdInspirationAction = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(690294)),
d = n(518193);

function p(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
t.CmdInspirationAction = function(e) {

    function t(e, n) {

        var o;
        return (0, r.default)(this, t),
        (o = p(this, t))._room = e,
        o._templateId = n,
        o
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function() {

            this._selectRoom(this._room)
        }
}, {

key: "_selectRoom",
value: function(e) {

    var t = this;
    this._getInspirationDetail().then((function(n) {

        null  !=  n  &&  n.data ? (t.mgr.complete(t), t._import(n.data, e)) : t.mgr.cancel(t)
    })).catch((function(e) {

    t.mgr.cancel(t)
}))
}
}, {

key: "_getInspirationDetail",
value: (n = (0, i.default)(a.default.mark((function e() {

    var t;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this._templateId) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return t = {
        }, "fp"   == =  d.HSApp.Config.TENANT ? t.templateId = this._templateId : t.roomId = this._templateId, e.next = 2, NWTK.mtop.Catalog.getMyStylerProductDetail({

        data: t
    });
case 2:
return e.abrupt("return", e.sent);
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "_import",
value: function(e, t) {

    var n = d.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
    o = null  ==  n ? void 0 : n.getTemplateRoomProductBuilder().build(e);
    if (o) {

        o.apply = "all";
        var a = d.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler);
        null  ==  a  ||  a.importStylerTemplate(o, t)
    }
}
}, {

key: "getDescription",
value: function() {

    return "社区灵感库应用 选择房间"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.TemplateDesign
}
}]);
var n
}(d.HSApp.Cmd.Command)
}
