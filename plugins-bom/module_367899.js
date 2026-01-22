/**
 * Module: module_367899
 * Original ID: 367899
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(126007)),
o = n(a(474653)),
i = n(a(690294)),
l = n(a(684190)),
c = n(a(999944)),
s = a(304883),
u = a(500992);
a(730665);
var d = n(a(924902)),
p = n(a(103963));

function f(e, t, a) {

    return t = (0, o.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, o.default)(e).constructor) : t.apply(e, a))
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
t.default = function() {

    return (0, c.default)((function e() {

        (0, l.default)(this, e)
    }), null, [{

        key: "show",
        value: function(e) {

            var t = {

                callback: function() {

                    e  &&  e(), u.Modal.close("simple")
                }
        };
    u.Modal.simple({

        title: ResourceManager.getString("plugin_autostylerz_roomtype_setting_tip"),
        content: React.createElement(g, {

            data: t
        }),
    enableCheckbox: !1,
    showFooter: !1
})
}
}])
}();
var g = function(e) {

    function t(e) {

        var a;
        return (0, l.default)(this, t),
        (a = f(this, t, [e])).action = function() {

            a.props.data.callback  &&  a.props.data.callback()
        },
    a.action = a.action.bind(a),
    a
}
return (0, i.default)(t, e),
(0, c.default)(t, [{

        key: "render",
        value: function() {

            return React.createElement("div", {

                className: "autostyler-roomtype-tip"
            }, React.createElement("div", {

            className: "tip-img"
        }, React.createElement("img", {

        src: "fp"   == =  HSApp.Config.TENANT ? p.default : d.default
    })), React.createElement("p", {

    className: "tip-desc"
}, ResourceManager.getString("plugin_autostylerz_roomtype_setting_description")), React.createElement(u.Button, {

className: "autostyler-roomtype-tip-action-btn",
type: "primary",
onClick: this.action
}, ResourceManager.getString("plugin_autostylerz_roomtype_setting_tip_action")))
}
}])
}(s.Component)
}
