/**
 * Module: CmdSaveOriginDesign
 * Original ID: 786401
 * Exports: CmdSaveOriginDesignName, CmdSaveOriginDesign
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdSaveOriginDesignName = t.CmdSaveOriginDesign = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(690294)),
d = o(n(739227));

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
t.CmdSaveOriginDesign = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = p(this, t))._app = HSApp.App.getApp(),
        e
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "_dumpCurrentDesign",
        value: function() {

            var e = void 0;
            try {

                e = this._app.floorplan.saveToJSON({

                    ignoreMixPaintTextureURI: !0,
                    ignoreUnderlay: !0,
                    encrypt: !1
                })
        } catch (e) {

        console.error(e);
        var t = "[Plugin spacerebuild]: dump current design error";
        HSApp.App.getApp().errorLogger.push(t, {

            errorStack: new Error(t),
            description: t,
            errorInfo: {

                info: e,
                path: {

                    file: "homestyler-tools-web/web/plugin/spacerebuild/command/cmdsaveorigindesign.js",
                    functionName: "_dumpCurrentDesign()"
                }
        }
})
}
return e
}
}, {

key: "onExecute",
value: (n = (0, i.default)(a.default.mark((function e() {

    var t, n, o, i = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            t = this._app.floorplan, n = t.designMetadata, o = n.get("originalAccessoryAssetId"), this._showLiveHint(LiveHint.statusEnum.loading), d.default.save(o).then((function() {

                i._showLiveHint(LiveHint.statusEnum.completed)
            })).catch((function(e) {

            var t;
            if ("FAIL_BIZ_PERMISSION_DENIED"   == =  (null  ==  e  ||  null   == =  (t = e.error)  ||  void 0   == =  t ? void 0 : t.error)) return i._showLiveHint("FAIL_BIZ_PERMISSION_DENIED");
            i._showLiveHint(LiveHint.statusEnum.warning)
        })), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "toolbar_save_origin_layout", {

        designId: n.get("designId")
    }), this.mgr.complete(this);
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "_showLiveHint",
value: function(e) {

    var t = ResourceManager.getString("plugin_spacerebuild_save_origin_design_inprogress"),
    n = ResourceManager.getString("plugin_spacerebuild_save_origin_design_success"),
    o = ResourceManager.getString("plugin_spacerebuild_save_origin_design_fail"),
    a = ResourceManager.getString("load_design_notAllow");
    switch (e) {

        case LiveHint.statusEnum.loading:
        LiveHint.show(t, void 0, void 0, {

            status: e
        });
    break;
    case LiveHint.statusEnum.completed:
    LiveHint.show(n, 3e3, void 0, {

        status: e
    });
break;
case LiveHint.statusEnum.warning:
LiveHint.show(o, 5e3, void 0, {

    status: e
});
break;
case "FAIL_BIZ_PERMISSION_DENIED":
LiveHint.show(a, 5e3, void 0, {

    status: LiveHint.statusEnum.warning
})
}
}
}, {

key: "getDescription",
value: function() {

    return "保存为原始户型"
}
}]);
var n
}(HSApp.Cmd.Command),
t.CmdSaveOriginDesignName = "hsw.plugin.spacerebuild.cmdsavedesign"
}
