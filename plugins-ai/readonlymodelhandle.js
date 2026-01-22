/**
 * Module: ReadonlyModelHandle
 * Original ID: 183175
 * Exports: ReadonlyModelHandle
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReadonlyModelHandle = void 0;
var o = a(n(796219)),
i = a(n(797560)),
r = a(n(751224)),
l = a(n(684190)),
s = a(n(999944)),
c = a(n(126007)),
u = a(n(474653)),
p = a(n(690294)),
d = n(280387),
g = n(212807),
f = n(518193),
m = n(635589),
h = n(295544);

function y(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.ReadonlyModelHandle = function(e) {

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = y(this, t)).signalHook = void 0,
        e.canChangeToEdit = void 0,
        e.designId = void 0,
        e.reloadDesign = void 0,
        e.isHeartbeat = !0,
        e.canChangeToEdit = !1,
        e.signalHook = new m.HSCore.Util.SignalHook,
        e.onUserChange = e.onUserChange.bind(e),
        e
    }
return (0, p.default)(t, e),
(0, s.default)(t, [{

        key: "init",
        value: function(e, t) {

            var n = this;
            return this.canChangeToEdit = !1, this.designId = e.designId, this.reloadDesign = t.reloadDesign, e.operator ? (this.signalHook.unlistenAll(), this.signalHook.listen(f.HSApp.App.getApp().signalDocumentOpened, (function() {

                setTimeout((function() {

                    var t = ResourceManager.getString("plugin_collaborate_edit_to_readonly_title").replace(/{
                        editor
                    }/g, e.operator);
                LiveHint.show(t, void 0, void 0, {

                    status: LiveHint.statusEnum.canops,
                    canclose: !0
                })
        }), 500), n.signalHook.unlistenAll()
}))) : (this.signalHook.unlistenAll(), this.signalHook.listen(f.HSApp.App.getApp().signalDocumentOpened, (function() {

setTimeout((function() {

    var e = ResourceManager.getString("plugin_collaborate_edit_to_viewer_title");
    LiveHint.show(e, void 0, void 0, {

        status: LiveHint.statusEnum.canops,
        canclose: !0
    })
}), 500), n.signalHook.unlistenAll()
}))), {

cancel: !1,
pageHeaderText: e.operator ? ResourceManager.getString("plugin_collaborate_edit_design_lock") : ResourceManager.getString("pageHeader_readonly_btn")
}
}
}, {

key: "onUserChange",
value: function(e) {

    var t = this;
    this.ignoreHeartbeat = !0, (0, h.lockState)({

        designId: e.designId,
        lock: !1
    }).then((function(e) {

    if (e.state   == =  f.HSApp.EditStatus.ENUM_EDIT_MODEL.EDIT) {

        var n = ResourceManager.getString("plugin_collaborate_edit_model_change"),
        a = ResourceManager.getString("plugin_collaborate_edit_to_edit"),
        o = ResourceManager.getString("plugin_collaborate_edit_edit_design"),
        i = ResourceManager.getString("plugin_collaborate_edit_keep");
        (0, g.callModelChange)({

            title: n,
            content: a,
            okButtonContent: o,
            cancelButtonContent: i
        }).then((function(e) {

        var n;
        "ok"   == =  e.state ? null  ==  t  ||  null   == =  (n = t.reloadDesign)  ||  void 0   == =  n  ||  n.call(t) : e.state;
        t.ignoreHeartbeat = !1
    }))
} else e.state   == =  f.HSApp.EditStatus.ENUM_EDIT_MODEL.READONLY  &&  t.readonlyTitle(e).then((function() {

t.ignoreHeartbeat = !1
}))
}))
}
}, {

key: "readonlyTitle",
value: function(e) {

    if (!e.operator) {

        var t = ResourceManager.getString("plugin_collaborate_edit_apply_permission"),
        n = ResourceManager.getString("plugin_collaborate_edit_to_readonly_error").replace(/{
            admin
        }/g, e.management  ||  ""),
    a = ResourceManager.getString("plugin_collaborate_edit_know");
    return (0, g.callModelChange)({

        title: t,
        content: n,
        okButtonContent: a
    })
}
var o = ResourceManager.getString("plugin_collaborate_edit_design_lock_title"),
i = ResourceManager.getString("plugin_collaborate_edit_to_edit_error").replace(/{
    editor
}/g, e.operator  ||  ""),
r = ResourceManager.getString("plugin_collaborate_edit_know");
return (0, g.callModelChange)({

    title: o,
    content: i,
    okButtonContent: r
})
}
}, {

key: "initChangeToMap",
value: function() {

    var e, t, n, a = this;
    return this.canChangeToEdit = !1, (0, i.default)((0, i.default)((0, i.default)({
    }, f.HSApp.EditStatus.ENUM_EDIT_MODEL.EDIT, (n = (0, r.default)(o.default.mark((function e(t) {

    var n, i, r, l;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = ResourceManager.getString("plugin_collaborate_edit_model_change"), i = ResourceManager.getString("plugin_collaborate_edit_to_edit"), r = ResourceManager.getString("plugin_collaborate_edit_edit_design"), l = ResourceManager.getString("plugin_collaborate_edit_keep"), e.abrupt("return", (0, g.callModelChange)({

                title: n,
                content: i,
                okButtonContent: r,
                cancelButtonContent: l
            }).then((function(e) {

            return "ok"   == =  e.state ? (0, h.lockState)({

                designId: t.designId,
                lock: !0
            }).then((function(e) {

            return e.state   == =  f.HSApp.EditStatus.ENUM_EDIT_MODEL.EDIT ? {

                state: "change"
            } : e.state   == =  f.HSApp.EditStatus.ENUM_EDIT_MODEL.READONLY ? a.readonlyTitle(e).then((function() {

            return {

                state: "keep"
            }
    })) : {

    state: "keep"
}
})) : "cancel"   == =  e.state ? (a.canChangeToEdit = !0, {

state: "keep"
}) : {

state: "change"
}
})));
case 1:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return n.apply(this, arguments)
})), f.HSApp.EditStatus.ENUM_EDIT_MODEL.VIEWER, (t = (0, r.default)(o.default.mark((function e(t) {

var n, a, i, r;
return o.default.wrap((function(e) {

    for (;;) switch (e.prev = e.next) {

        case 0:
        return n = ResourceManager.getString("plugin_collaborate_edit_permission_change"), a = ResourceManager.getString("plugin_collaborate_edit_to_viewer").replace(/{
            admin
        }/g, t.management  ||  ""), i = ResourceManager.getString("plugin_collaborate_edit_goto_readonly"), r = ResourceManager.getString("plugin_collaborate_edit_new_design"), e.abrupt("return", (0, g.callModelChange)({

        title: n,
        content: a,
        okButtonContent: i,
        cancelButtonContent: r
    }).then((function(e) {

    return "ok"   == =  e.state ? {

        state: "change"
    } : "cancel"   == =  e.state ? {

    state: "newDesign"
} : {

state: "change"
}
})));
case 1:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return t.apply(this, arguments)
})), f.HSApp.EditStatus.ENUM_EDIT_MODEL.NO_PERMISSION, (e = (0, r.default)(o.default.mark((function e(t) {

var n, a, i;
return o.default.wrap((function(e) {

    for (;;) switch (e.prev = e.next) {

        case 0:
        return n = ResourceManager.getString("plugin_collaborate_edit_permission_change"), a = ResourceManager.getString("plugin_collaborate_edit_to_no_permission").replace(/{
            admin
        }/g, t.management  ||  ""), i = ResourceManager.getString("plugin_collaborate_edit_new_design"), e.abrupt("return", (0, g.callModelChange)({

        title: n,
        content: a,
        okButtonContent: i
    }).then((function() {

    return {

        state: "newDesign"
    }
})));
case 1:
case "end":
return e.stop()
}
}), e)
}))), function(t) {

return e.apply(this, arguments)
}))
}
}])
}(d.ModelHandle)
}
