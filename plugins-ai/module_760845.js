/**
 * Module: module_760845
 * Original ID: 760845
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(500992);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(539283);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t, [e])).state = {

            disabled: "disabled"
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            return React.createElement("div", {

                className: "footer"
            }, React.createElement(c.Button, {

            className: "report-panel-btn",
            type: "default",
            onClick: this.props.cancel
        }, ResourceManager.getString("cancel")), React.createElement(c.Button, {

        className: "report-panel-btn",
        type: "primary",
        disabled: this.state.disabled,
        onClick: this.props.uploadData
    }, ResourceManager.getString("report_panel_reportpanel_report_submit")))
}
}])
}(React.Component)
}
