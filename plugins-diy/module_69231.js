/**
 * Module: module_69231
 * Original ID: 69231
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
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(489867);
var u = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t, [e]))._destroyComponent = function() {

            BoundaryTipCtrl.destroy()
        },
    n._renderTooltipTitle = function() {

        var e = n.state.tooltipTitle;
        return e ? React.createElement("p", null, e) : null
    },
n._renderTooltipBody = function() {

    var e = n.state.tooltipBody;
    return e ? React.createElement("p", null, e) : null
},
n.state = {

    tooltipTitle: e.data.tooltipTitle,
    tooltipBody: e.data.tooltipBody,
    nomoreShow: e.data.nomoreShow,
    containerElement: e.data.containerElement
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {
        }
}, {

key: "render",
value: function() {

    return React.createElement("div", {

        className: "tip-wrap"
    }, React.createElement("div", {

    className: "tip-head"
}), React.createElement("div", {

className: "triangle"
}), React.createElement("div", {

className: "tip-body"
}, this._renderTooltipTitle(), this._renderTooltipBody()))
}
}])
}(React.Component);
t.default = function() {

    return (0, i.default)((function e(t, n, a, i) {

        (0, o.default)(this, e), this._editButoonElement = t, this._toolTip = n, this._hotkey = a, this._toolTipBody = i
    }), [{

        key: "create",
        value: function(e, t, n, a) {

            var o = e  ||  this._editButoonElement,
            i = t  ||  this._toolTip,
            r = n  ||  this._hotkey,
            l = a  ||  this._toolTipBody,
            s = document.querySelector(o  ||  'li[data-toolbar-path="plugin_customized_toolbar_rotate"]');
            if (s  &&  !document.getElementById("customizedtool-tip")) {

                var c = document.createElement("div");
                c.setAttribute("id", "customizedtool-tip"), s.appendChild(c);
                var d = ResourceManager.getString(i  ||  "plugin_customized_toolbar_rotate"),
                p = HSApp.Util.Hotkey.getHotkeyDisplayString(r  ||  {

                    win: "ctrl+o",
                    mac: "meta+o"
                }),
            g = {

                tooltipTitle: "".concat(d, " （").concat(p, "）"),
                tooltipBody: ResourceManager.getString(l  ||  "plugin_customized_toolbar_rotate_tip"),
                containerElement: c
            };
        ReactDOM.render(React.createElement(u, {

            data: g
        }), c)
}
}
}, {

key: "destroy",
value: function() {

    var e = document.getElementById("customizedtool-tip");
    e  &&  (ReactDOM.unmountComponentAtNode(e), e.parentNode.removeChild(e))
}
}])
}()
}
