/**
 * Module: module_80719
 * Original ID: 80719
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(526209)),
u = o(n(693597)),
d = o(n(304883)),
p = o(n(276033));

function g(e, t, n) {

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
var h = "hsw-right-menu-container-ref",
f = t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t, [e])).state = {

            display: !0
        },
    n.handleClick = n.handleClick.bind(n),
    n.handleItemClick = n.handleItemClick.bind(n),
    n.handleSubMenuClick = n.handleSubMenuClick.bind(n),
    n.onItemClickEventTrack = n.props.onItemClickEventTrack,
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            document.addEventListener("mousedown", this.handleClick)
        }
}, {

key: "componentWillUnmount",
value: function() {

    document.removeEventListener("mousedown", this.handleClick)
}
}, {

key: "handleClick",
value: function(e) {

    p.default.findDOMNode(this.refs[h]).contains(e.target) ? this.setState({

        display: !0
    }) : this.setState({

    display: !1
}), 2  ==  e.buttons  &&  this.setState({

display: !0
})
}
}, {

key: "handleItemClick",
value: function(e, t) {

    var n = e.children;
    e.onClick  &&  e.onClick(t), this.onItemClickEventTrack(), n  ||  (this.setState({

        display: !1
    }), "mirrorx_command"  ! ==   e.id  &&  "mirrory_command"  ! ==   e.id  &&  "mirrorz_command"  ! ==   e.id  ||  this.setState({

    display: !0
}))
}
}, {

key: "handleSubMenuClick",
value: function() {

    this.onItemClickEventTrack(), this.setState({

        display: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = {

        display: this.state.display ? "block" : "none"
    },
o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
return d.default.createElement("div", {

    ref: h,
    style: n
}, o  &&  o.showGuide()  &&  d.default.createElement("div", {

className: "rightmenumask"
}), d.default.createElement("div", {

className: "mintoolbarcontainer"
}), d.default.createElement("div", {

className: "mainland"
}, t.map((function(t) {

return d.default.createElement(u.default, {

    item: t,
    onItemClick: e.handleItemClick,
    onSubMenuClick: e.handleSubMenuClick
})
}))))
}
}])
}(d.default.Component),
v = c.default.shape({

    label: c.default.string.isRequired,
    onClick: c.default.func,
    children: c.default.array
});
f.propTypes = {

    data: c.default.arrayOf(v)
}
}
