/**
 * Module: module_915394
 * Original ID: 915394
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));
n(660423);
var c = i(n(304883));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t, [e])).state = {

            close: !1
        },
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "executeRequest",
        value: function() {

            HSApp.App.getApp().cmdManager.receive("executeRequest", this.props.mirrorInfo), this.setState({

                close: !0
            })
    }
}, {

key: "closeThis",
value: function() {

    HSApp.App.getApp().cmdManager.receive("cancelRequest", this.props.mirrorInfo), this.setState({

        close: !0
    })
}
}, {

key: "render",
value: function() {

    return c.default.createElement("div", {

        className: this.state.close ? "mirror-pop-modal-hidden" : "mirror-pop-modal"
    }, c.default.createElement("div", {

    className: "mirror-area-modal"
}, c.default.createElement("div", {

className: "mirror-area-title"
}, c.default.createElement("div", {

className: "mirror-area-title-txt"
}, ResourceManager.getString("plugin_underlayimg_rotate_room_dialog_title")), c.default.createElement("div", {

className: "mirror-area-tittle-close",
onClick: this.closeThis.bind(this)
}, "x")), c.default.createElement("div", {

className: "mirror-area-lb-info"
}, ResourceManager.getString("plugin_underlayimg_rotate_room_dialog_content")), c.default.createElement("div", {

className: "mirror-group-btn"
}, c.default.createElement("button", {

className: "mirror-btn-base mirror-btn-cancel",
onClick: this.closeThis.bind(this)
}, ResourceManager.getString("cancel")), c.default.createElement("button", {

className: "mirror-btn-base mirror-btn-confirm",
onClick: this.executeRequest.bind(this)
}, ResourceManager.getString("plugin_underlayimg_rotate_room_dialog_confirm")))))
}
}])
}(c.default.Component)
}
