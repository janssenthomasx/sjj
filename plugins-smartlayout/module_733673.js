/**
 * Module: module_733673
 * Original ID: 733673
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = c;
var a = o(n(526209)),
i = o(n(70168)),
r = o(n(745716)),
l = o(n(95771)),
s = o(n(294474));

function c(e) {

    var t = e.isActive,
    n = e.toolbar;
    if (!t) return null;
    var o = {

        display: t ? "inline-flex" : "none"
    },
a = [],
c = ["toollist"],
d = n.getRoot(),
p = [],
g = [];
d.childItems.forEach((function(t) {

    if (!1  ! ==   t.data.visible  &&  (t.type  ! ==   s.default.folder  ||  0  ! ==   t.childItems.length))
    if ("second"   == =  t.data.lineType) e.showSecondToolbar  &&  p.push(t);
    else g.push(t)
}));
n.isInDefaultEnv()  ||  c.push("toolbar-in-sub-env"),
g.length > 0 ? (a.push(React.createElement("ul", {

    className: c.join(" ")
}, g.map((function(o) {

var a, c = o.data,
u = c.visible,
d = c.enable,
p = c.badge,
g = c.count,
m = c.hover,
h = c.firstTooltip,
f = c.isImg,
v = c.bgImg,
y = c.showTipBySignal,
b = "";
switch (o.type) {

    case s.default.folder:
    b = React.createElement(i.default, {

        delayDisappearTime: c.delayDisappearTime,
        hover: m,
        onMouseEnter: c.onMouseEnter,
        onMouseLeave: c.onMouseLeave,
        key: o.name,
        isTopLevel: !0,
        visible: u,
        enable: d,
        count: g,
        onclick: null  ==  o  ||  null   == =  (a = o.click)  ||  void 0   == =  a ? void 0 : a.bind(o),
        badge: p,
        lineType: c.lineType,
        hiddenIcon: c.hiddenIcon,
        icon: c.icon,
        isImg: f,
        bgImg: n.isInDefaultEnv() ? v : void 0,
        firstTooltip: h,
        iconhover: c.iconhover  ||  c.icon,
        catagory: c.catagory,
        label: c.label,
        labelIcon: c.labelIcon,
        tooltip: c.tooltip,
        childItems: o.childItems,
        isPressed: c.isPressed,
        dynamicTooltip: c.dynamicTooltip,
        hasChildPressed: o.hasChildPressed,
        hasDot: o.hasBadgeDot,
        path: o.getPath(),
        isToolbarActive: t,
        styleName: c.styleName,
        hasWarning: o.hasWarning,
        showNewCallBack: c.showNewCallBack,
        toolTipSignalHook: e.toolTipSignalHook,
        showTipBySignal: y
    });
break;
case s.default.divider:
b = React.createElement(l.default, {

    key: o.name,
    isTopLevel: !0
});
break;
case s.default.button:
default:
b = React.createElement(r.default, {

    key: o.name,
    isTopLevel: !0,
    visible: u,
    enable: d,
    badge: p,
    lineType: c.lineType,
    hiddenIcon: c.hiddenIcon,
    signalChanged: o.signalChanged,
    icon: c.icon,
    iconhover: c.iconhover  ||  c.icon,
    label: c.label,
    tooltip: c.tooltip,
    popover: c.popover,
    onclick: o.click.bind(o),
    width: c.width,
    isPressed: c.isPressed,
    path: o.getPath(),
    hotkey: c.hotkey,
    customTip: c.customTip,
    hasDot: c.hasDot,
    onButtonMouseEnter: c.onButtonMouseEnter,
    onButtonMouseLeave: c.onButtonMouseLeave,
    lock: c.lock,
    guidetip: c.guidetip,
    styleName: c.styleName,
    infoIcon: c.infoIcon
})
}
return b
})))), c.push("tool-list-secline")) : n.isInDefaultEnv()  &&  c.push("hs-hover-shadow");
var m = p.length;
return React.createElement("div", {

    className: "toolbar ".concat(t ? "active-toolbar" : ""),
    style: o,
    onMouseEnter: function() {

        e.signalToolbarHover.dispatch({

            isHover: !0
        })
},
onMouseLeave: function() {

    e.signalToolbarHover.dispatch({

        isHover: !1
    })
}
}, a.length > 0  &&  a, m > 0  &&  React.createElement("ul", {

className: c.join(" ")
}, a.length > 0 ? function(e) {

var t = [],
n = [],
o = [],
a = [];
e.map((function(e) {

    switch (e.data.group) {

        case "group01":
        t.push(e);
        break;
        case "left":
        n.push(e);
        break;
        case "medium":
        o.push(e);
        break;
        default:
        a.push(e)
    }
}));
var i = t.length,
r = n.length,
l = o.length,
s = a.length;
return React.createElement("div", null, i > 0  &&  React.createElement("div", {

    className: "group"
}, u(t)), r > 0  &&  React.createElement("div", {

className: "group"
}, u(n)), l > 0  &&  React.createElement("div", {

className: "group"
}, u(o)), s > 0  &&  React.createElement("div", {

className: "group"
}, u(a)))
}(p) : p.map((function(e) {

var n = e.data,
o = n.visible,
a = n.enable,
c = n.badge,
u = n.count,
d = n.hover,
p = n.isChecked,
g = "";
switch (e.type) {

    case s.default.folder:
    g = React.createElement(i.default, {

        delayDisappearTime: n.delayDisappearTime,
        hover: d,
        onMouseEnter: n.onMouseEnter,
        onMouseLeave: n.onMouseLeave,
        isChecked: p,
        count: u,
        key: e.name,
        isTopLevel: !0,
        visible: o,
        enable: a,
        badge: c,
        icon: n.icon,
        iconhover: n.iconhover  ||  n.icon,
        catagory: n.catagory,
        label: n.label,
        labelIcon: n.labelIcon,
        tooltip: n.tooltip,
        isImg: n.isImg,
        childItems: e.childItems,
        isPressed: n.isPressed,
        dynamicTooltip: n.dynamicTooltip,
        hasChildPressed: e.hasChildPressed,
        hasDot: e.hasBadgeDot,
        path: e.getPath(),
        isToolbarActive: t,
        styleName: n.styleName,
        hasWarning: e.hasWarning
    });
break;
case s.default.divider:
g = React.createElement(l.default, {

    key: e.name,
    isTopLevel: !0
});
break;
case s.default.button:
default:
g = React.createElement(r.default, {

    key: e.name,
    isTopLevel: !0,
    visible: o,
    enable: a,
    badge: c,
    count: u,
    signalChanged: e.signalChanged,
    icon: n.icon,
    iconhover: n.iconhover  ||  n.icon,
    label: n.label,
    tooltip: n.tooltip,
    popover: n.popover,
    onclick: e.click.bind(e),
    width: n.width,
    isPressed: n.isPressed,
    path: e.getPath(),
    hotkey: n.hotkey,
    customTip: n.customTip,
    hasDot: n.hasDot,
    onButtonMouseEnter: n.onButtonMouseEnter,
    onButtonMouseLeave: n.onButtonMouseLeave,
    lock: n.lock,
    guidetip: n.guidetip,
    styleName: n.styleName,
    infoIcon: n.infoIcon
})
}
return g
}))))
}

function u(e) {

    return e.map((function(e) {

        var t = e.data,
        n = t.visible,
        o = t.enable,
        a = t.badge,
        c = t.hover,
        u = t.count,
        d = "";
        switch (e.type) {

            case s.default.folder:
            d = React.createElement(i.default, {

                delayDisappearTime: t.delayDisappearTime,
                hover: c,
                count: u,
                onMouseEnter: t.onMouseEnter,
                onMouseLeave: t.onMouseLeave,
                key: e.name,
                isTopLevel: !0,
                visible: n,
                enable: o,
                badge: a,
                icon: t.icon,
                isImg: t.isImg,
                iconhover: t.iconhover  ||  t.icon,
                catagory: t.catagory,
                label: t.label,
                labelIcon: t.labelIcon,
                tooltip: t.tooltip,
                childItems: e.childItems,
                isPressed: t.isPressed,
                hasChildPressed: e.hasChildPressed,
                hasDot: e.hasBadgeDot,
                path: e.getPath(),
                styleName: t.styleName,
                hasWarning: e.hasWarning
            });
        break;
        case s.default.divider:
        d = React.createElement(l.default, {

            key: e.name,
            isTopLevel: !0
        });
    break;
    case s.default.button:
    default:
    d = React.createElement(r.default, {

        key: e.name,
        isTopLevel: !0,
        visible: n,
        enable: o,
        badge: a,
        signalChanged: e.signalChanged,
        icon: t.icon,
        iconhover: t.iconhover  ||  t.icon,
        label: t.label,
        tooltip: t.tooltip,
        popover: t.popover,
        onclick: e.click.bind(e),
        width: t.width,
        isPressed: t.isPressed,
        path: e.getPath(),
        hotkey: t.hotkey,
        customTip: t.customTip,
        hasDot: t.hasDot,
        onButtonMouseEnter: t.onButtonMouseEnter,
        onButtonMouseLeave: t.onButtonMouseLeave,
        lock: t.lock,
        guidetip: t.guidetip,
        styleName: t.styleName,
        infoIcon: t.infoIcon
    })
}
return d
}))
}
c.propTypes = {

    isActive: a.default.bool.isRequired,
    toolbar: a.default.object.isRequired
}
}
