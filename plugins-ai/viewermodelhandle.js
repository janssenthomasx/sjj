/**
 * Module: ViewerModelHandle
 * Original ID: 384375
 * Exports: ViewerModelHandle
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ViewerModelHandle = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(280387),
u = n(212807),
p = n(518193),
d = n(635589),
g = n(295544);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.ViewerModelHandle = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = f(this, t)).signalHook = void 0,
        e.designId = void 0,
        e.isHeartbeat = !1,
        e.signalHook = new d.HSCore.Util.SignalHook,
        e.onUserChange = e.onUserChange.bind(e),
        e
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "init",
        value: function(e) {

            var t = this;
            return this.designId = e.designId, this.signalHook.unlistenAll(), this.signalHook.listen(p.HSApp.App.getApp().signalDocumentOpened, (function() {

                setTimeout((function() {

                    var e = ResourceManager.getString("plugin_collaborate_edit_to_viewer_title");
                    LiveHint.show(e, void 0, void 0, {

                        status: LiveHint.statusEnum.canops,
                        canclose: !0
                    })
            }), 500), t.signalHook.unlistenAll()
    })), {

    cancel: !1
}
}
}, {

key: "onUserChange",
value: function(e) {

    var t = this;
    this.ignoreHeartbeat = !0, (0, g.lockState)({

        designId: e.designId,
        lock: !1
    }).then((function(e) {

    var n = ResourceManager.getString("plugin_collaborate_edit_apply_permission"),
    a = ResourceManager.getString("plugin_collaborate_edit_to_readonly_error").replace(/{
        admin
    }/g, e.management  ||  ""),
o = ResourceManager.getString("plugin_collaborate_edit_know");
return (0, u.callModelChange)({

    title: n,
    content: a,
    okButtonContent: o
}).then((function() {

t.ignoreHeartbeat = !1
}))
}))
}
}])
}(c.ModelHandle)
}
