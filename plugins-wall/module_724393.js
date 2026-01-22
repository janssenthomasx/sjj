/**
 * Module: module_724393
 * Original ID: 724393
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));
n(322898);
var c = n(678797);

function u(e, t, n) {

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
var p = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t, [e])).state = {

            isHover: !1
        },
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "handleItemClick",
        value: function(e, t, n) {

            this.props.handleClick(e, t, n)
        }
}, {

key: "onMouseOver",
value: function() {

    this.setState({

        isHover: !0
    })
}
}, {

key: "onMouseOut",
value: function() {

    this.setState({

        isHover: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.data,
    i = t.itemData,
    a = i.id,
    o = "view ",
    r = "hot-key-view ";
    i.id   == =  n.defaultKey  &&  (o  +=  "viewactive ", r  +=  "hot-key-view-active");
    var l = i.id   == =  n.defaultKey  ||  this.state.isHover ? i.iconActive : i.icon;
    return React.createElement("li", {

        id: a,
        key: a,
        className: o,
        onClick: function(t) {

            return e.handleItemClick(t, n, i)
        },
    onMouseOver: function() {

        return e.onMouseOver()
    },
onMouseOut: function() {

    return e.onMouseOut()
}
}, React.createElement("div", {

className: "img"
}, React.createElement("img", {

src: l
})), React.createElement("div", {

className: "text"
}, i.label, i.hotKey ? React.createElement("span", {

className: r
}, i.hotKey) : null))
}
}])
}(React.Component),
g = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t, [e])).state = {

            isHover: !1
        },
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "handleItemClick",
        value: function(e, t, n) {

            this.props.handleClick(e, t, n)
        }
}, {

key: "onMouseOver",
value: function() {

    this.setState({

        isHover: !0
    })
}
}, {

key: "onMouseOut",
value: function() {

    this.setState({

        isHover: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.index,
    i = t.data,
    a = t.itemData,
    o = "view viewlevel",
    r = "hot-key-view ";
    return a.id   == =  i.defaultKey  &&  (o  +=  " viewactive", r  +=  "hot-key-view-active"), 0  !=  n  &&  (o  +=  " viewhover"), a.id  &&  (o  +=  " " + a.id), React.createElement("li", {

        className: o,
        onClick: function(t) {

            return e.handleItemClick(t, i, a)
        },
    onMouseOver: function() {

        return e.onMouseOver()
    },
onMouseOut: function() {

    return e.onMouseOut()
}
}, React.createElement("div", {

className: "img"
}, React.createElement("img", {

src: a.id   == =  i.defaultKey  ||  this.state.isHover ? a.iconActive : a.icon
})), React.createElement("div", {

className: "text"
}, a.label, a.hotKey ? React.createElement("span", {

className: r
}, a.hotKey) : null), 0   == =  n  &&  i.options.length > 1  &&  React.createElement("span", {

className: "arrow-icon"
}, React.createElement(c.IconfontView, {

showType: "hs_xiao_shijiantou_tuozhan",
customStyle: {

    fontSize: "6px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
})))
}
}])
}(React.Component);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t, [e])).state = {

            showViewSwitch: n.props.showViewSwitch
        },
    n.debounced = _.debounce((function(e, t, i) {

        return n.onItemClickDebounce(e, t, i)
    }), 1e3, {

    leading: !0,
    trailing: !1
}),
n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            void 0  ! ==   e.showViewSwitch  &&  this.setState({

                showViewSwitch: e.showViewSwitch
            })
    }
}, {

key: "_onItemClick",
value: function(e, t, n) {

    var i = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    if (i  &&  i.showGuide()) this.debounced(e, t, n);
    else {

        if (n.disable) return;
        t.onchange(e, n.id)
    }
}
}, {

key: "autoSwitchTipCloseHandler",
value: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch).showAutoSwitchTip(!1)
}
}, {

key: "onItemClickDebounce",
value: function(e, t, n) {

    n.disable  ||  t.onchange(e, n.id)
}
}, {

key: "hide",
value: function() {

    this.setState({

        showViewSwitch: !1
    })
}
}, {

key: "show",
value: function() {

    this.setState({

        showViewSwitch: !0
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = [],
    i = "viewswitch";
    return !1   == =  this.state.showViewSwitch  &&  (i  +=  " hide"), t.forEach((function(t) {

        var i = t.data;
        if ("toplevel"   == =  t.type) i.options.forEach((function(t) {

            var a = React.createElement(p, {

                data: i,
                itemData: t,
                handleClick: e._onItemClick
            });
        t.enableSwitchTip  &&  t.autoSwitchTip ? a = React.createElement(HSApp.UI.Popover.Tooltip, {

            placement: "top",
            trigger: "new",
            type: "view-auto-switch",
            delayClose: "5000",
            onClose: e.autoSwitchTipCloseHandler.bind(e),
            title: t.autoSwitchTip
        }, a) : t.tooltip  &&  (a = React.createElement(HSApp.UI.Popover.Tooltip, {

        placement: "bottom",
        trigger: "hover",
        title: t.tooltip
    }, a)), n.push(a)
}));
else {

    var a = [];
    i.options.forEach((function(t, n) {

        if (0  ! ==   n) {

            var o = React.createElement(g, {

                index: n,
                data: i,
                itemData: t,
                handleClick: function(t, n, i) {

                    return e._onItemClick(t, n, i)
                }
        });
    t.enableSwitchTip  &&  t.autoSwitchTip  &&  (o = React.createElement(HSApp.UI.Popover.Tooltip, {

        placement: "top",
        trigger: "new",
        type: "view-auto-switch",
        delayClose: "5000",
        onClose: e.autoSwitchTipCloseHandler.bind(e),
        title: t.autoSwitchTip
    }, o)), a.push(o)
}
}));
var o = i.options[0],
r = React.createElement(g, {

    index: 0,
    data: i,
    itemData: o,
    handleClick: function(t, n, i) {

        return e._onItemClick(t, n, i)
    }
});
o.enableSwitchTip  &&  o.autoSwitchTip  &&  (r = React.createElement(HSApp.UI.Popover.Tooltip, {

    placement: "top",
    trigger: "new",
    type: "view-auto-switch",
    delayClose: "5000",
    onClose: e.autoSwitchTipCloseHandler.bind(e),
    title: o.autoSwitchTip
}, r)), n.push(React.createElement("li", {

className: "viewlevels"
}, React.createElement("div", {

className: "viewlevels-item"
}, r, React.createElement("ul", {

className: "viewlevels-item-switch viewsul"
}, a))))
}
})), React.createElement("div", {

className: i
}, t.length > 0 ? React.createElement("ul", {

className: "views views-v2"
}, n) : null)
}
}])
}(React.Component)
}
