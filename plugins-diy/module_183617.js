/**
 * Module: module_183617
 * Original ID: 183617
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(797560)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294));
n(922009);
var d = a(n(131849));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var g = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = u(this, t, [e])).state = {

            temperature: e.data.temperature,
            intensity: e.data.intensity
        },
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = ($("#customizedmodel-lightbandsettings-panel").parent().parent().width() - $("#customizedmodel-lightbandsettings-panel").width()) / 2,
            t = ($("#customizedmodel-lightbandsettings-panel").parent().parent().height() - $("#customizedmodel-lightbandsettings-panel").height()) / 2;
            $("#customizedmodel-lightbandsettings-panel").css("left", e), $("#customizedmodel-lightbandsettings-panel").css("top", t)
        }
}, {

key: "handleChange",
value: function(e, t) {

    return function(n) {

        var a = n;
        e((0, o.default)({
        }, t, a)), f.instance.setState((0, o.default)({
    }, t, a))
}
}
}, {

key: "render",
value: function() {

    var e = ResourceManager.getString("plugin_customizedModeling_lightband_settings_title"),
    t = ResourceManager.getString("plugin_customizedModeling_lightband_settings_reminder"),
    n = ResourceManager.getString("plugin_customizedModeling_lightband_settings_reminder_text1"),
    a = ResourceManager.getString("plugin_customizedModeling_lightband_settings_reminder_text2"),
    o = ResourceManager.getString("plugin_customizedModeling_lightband_settings_reminder_text3"),
    i = (ResourceManager.getString("plugin_customizedModeling_lightband_settings_temperature"), ResourceManager.getString("plugin_manuallighting_attr_intensity_per_m")),
    r = ResourceManager.getString("plugin_customizedModeling_lightband_settings_reset"),
    l = ResourceManager.getString("plugin_customizedModeling_lightband_settings_complete");
    return React.createElement("div", {

        className: "panel-wrap",
        id: "customizedmodel-lightbandsettings-panel"
    }, React.createElement("div", {

    className: "panel-title"
}, e, React.createElement("span", {

className: "closeBtn",
onClick: this.props.data.onClose
}, React.createElement("a", {

href: "javascript:void(0);
",
id: "closemsgboxbtn"
}, "X"))), React.createElement("div", {

className: "panel-body"
}, React.createElement("p", {

className: "reminder-text-top"
}, t), React.createElement("p", {

className: "reminder-text"
}, n), React.createElement("p", {

className: "reminder-text"
}, a), React.createElement("p", {

className: "reminder-text"
}, o), React.createElement("div", {

className: "settings-controls"
}, React.createElement(d.default, {

onChange: this.handleChange(this.props.data.onChange, "intensity"),
destext: i,
value: this.state.intensity,
max: 7e3,
min: 0,
step: 100,
id: "lightIntensify",
validate: function(e) {

    return e  >=  0  &&  e  <=  7e3
}
}))), React.createElement("div", {

className: "panel-bottom"
}, React.createElement("button", {

type: "button",
className: "resetbutton",
onClick: this.props.data.onReset
}, r), React.createElement("button", {

type: "button",
className: "confirmbutton",
onClick: this.props.data.onComplete
}, l)))
}
}])
}(React.Component),
f = t.default = function() {

    function e() {

        (0, i.default)(this, e)
    }
return (0, r.default)(e, null, [{

        key: "create",
        value: function(t, n, a, o, i, r) {

            var l = document.getElementById("ui-container");
            if (l  &&  !document.getElementById("light-band-settings-panel")) {

                var s = document.createElement("div");
                s.setAttribute("id", "light-band-settings-panel"), s.className = "light-band-settings-panel", l.appendChild(s);
                var c = {

                    temperature: t,
                    intensity: n,
                    onChange: a,
                    onClose: o,
                    onReset: i,
                    onComplete: r
                };
            e.instance = ReactDOM.render(React.createElement(g, {

                data: c
            }), s)
    }
}
}, {

key: "destroy",
value: function() {

    var t = document.getElementById("light-band-settings-panel");
    t  &&  (ReactDOM.unmountComponentAtNode(t), t.parentNode.removeChild(t), e.instance = void 0)
}
}, {

key: "reset",
value: function(t, n) {

    e.instance.setState({

        temperature: t
    }), e.instance.setState({

    intensity: n
})
}
}])
}()
}
