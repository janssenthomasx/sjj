/**
 * Module: EditModelHandle
 * Original ID: 632037
 * Exports: EditModelHandle
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditModelHandle = void 0;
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
f = n(518193);

function m(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.EditModelHandle = function(e) {

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = m(this, t)).lock = !0,
        e.isHeartbeat = !0,
        e
    }
return (0, p.default)(t, e),
(0, s.default)(t, [{

        key: "initChangeToMap",
        value: function() {

            var e, t, n, a = (0, i.default)((0, i.default)((0, i.default)({
            }, f.HSApp.EditStatus.ENUM_EDIT_MODEL.READONLY, (n = (0, r.default)(o.default.mark((function e(t) {

            var n, a, i, r;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return n = ResourceManager.getString("plugin_collaborate_edit_model_change"), a = ResourceManager.getString("plugin_collaborate_edit_to_readonly").replace(/{
                        editor
                    }/g, t.operator  ||  ""), i = ResourceManager.getString("plugin_collaborate_edit_check_design"), r = ResourceManager.getString("plugin_collaborate_edit_new_design"), e.abrupt("return", (0, g.callModelChange)({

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

return n.apply(this, arguments)
})), f.HSApp.EditStatus.ENUM_EDIT_MODEL.VIEWER, (t = (0, r.default)(o.default.mark((function e(t) {

var n, a, i, r;
return o.default.wrap((function(e) {

    for (;;) switch (e.prev = e.next) {

        case 0:
        return n = ResourceManager.getString("plugin_collaborate_edit_permission_change"), a = ResourceManager.getString("plugin_collaborate_edit_to_viewer").replace(/{
            admin
        }/g, t.management  ||  ""), i = ResourceManager.getString("plugin_collaborate_edit_check_design"), r = ResourceManager.getString("plugin_collaborate_edit_new_design"), e.abrupt("return", (0, g.callModelChange)({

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
    }).then((function(e) {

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
}));
return a
}
}])
}(d.ModelHandle)
}
