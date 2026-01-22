/**
 * Module: module_188229
 * Original ID: 188229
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
c = a(n(691634)),
d = a(n(921415)),
u = a(n(94249)),
p = a(n(220600)),
g = a(n(601537)),
f = a(n(441954));

function h(e, t, n) {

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
n(44473);
var y = HSApp.Util.Core.define("hsw.plugin.customizedmodeling"),
_ = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t, [e])).state = {

            hover: !1
        },
    n._handleClick = n._handleClick.bind(n),
    n._onMouseEnter = n._onMouseEnter.bind(n),
    n._onMouseLeave = n._onMouseLeave.bind(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_handleClick",
        value: function() {

            this.props.handleClick()
        }
}, {

key: "_onMouseEnter",
value: function() {

    this.setState({

        hover: !0
    })
}
}, {

key: "_onMouseLeave",
value: function(e) {

    this.setState({

        hover: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.tooltip,
    a = t.normalIcon,
    o = t.hoverIcon;
    return React.createElement(HSApp.UI.Popover.Tooltip, {

        className: "switch-popover",
        placement: "bottom",
        trigger: "hover",
        title: n
    }, React.createElement("div", {

    className: "cube-switch " + (this.state.hover ? "hover-cube-switch" : ""),
    onClick: function() {

        return e._handleClick()
    },
onMouseEnter: function() {

    return e._onMouseEnter()
},
onMouseLeave: function() {

    return e._onMouseLeave()
}
}, React.createElement("img", {

className: this.state.hover ? "hover-img" : "",
src: a
}), React.createElement("img", {

className: this.state.hover ? "" : "hover-img",
src: o
})))
}
}])
}(React.Component);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t, [e])).data = {

            defaultView: {

                normalIcon: g.default,
                hoverIcon: f.default,
                tooltip: ResourceManager.getString("plugin_customizedmodeling_viewcube_default_view")
            },
        perspective: {

            normalIcon: c.default,
            hoverIcon: u.default,
            tooltip: ResourceManager.getString("plugin_customizedmodeling_viewcube_switch_to_perspective")
        },
    ortho: {

        normalIcon: d.default,
        hoverIcon: p.default,
        tooltip: ResourceManager.getString("plugin_customizedmodeling_viewcube_switch_to_ortho")
    }
},
n.state = {

    currentOption: "ortho"
},
n._onViewOptionChanged = n._onViewOptionChanged.bind(n),
n._setDefaultView = n._setDefaultView.bind(n),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_onViewOptionChanged",
        value: function() {

            var e = this.state.currentOption;
            "perspective"   == =  e ? (this.setState({

                currentOption: "ortho"
            }), y.UI.start3DCamera(), y.UI.focusEditFrame()) : "ortho"   == =  e  &&  (this.setState({

            currentOption: "perspective"
        }), y.UI.startOrthoCamera(), y.UI.focusEditFrame())
}
}, {

key: "_setDefaultView",
value: function() {

    y.UI.homeCamera(), y.UI.focusEditFrame()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = ["defaultView", this.state.currentOption].map((function(t) {

        var n = e.data[t],
        a = n.tooltip,
        o = n.normalIcon,
        i = n.hoverIcon;
        return React.createElement(_, {

            tooltip: a,
            normalIcon: o,
            hoverIcon: i,
            handleClick: "defaultView"   == =  t ? e._setDefaultView : e._onViewOptionChanged
        })
}));
return React.createElement("div", {

    className: "diy-viewswitch-container"
}, t)
}
}])
}(React.Component)
}
