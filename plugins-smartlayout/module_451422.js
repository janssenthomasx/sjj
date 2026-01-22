/**
 * Module: module_451422
 * Original ID: 451422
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
u = o(n(702147)),
d = o(n(358897)),
p = o(n(511363)),
g = o(n(496617)),
m = o(n(467312)),
h = o(n(932195)),
f = o(n(600347)),
v = o(n(318483)),
y = n(51531),
b = n(949659);

function _(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
var w = t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = _(this, t, [e])).state = {
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidUpdate",
        value: function() {

            var e = HSApp.App.getApp();
            if (!(e.environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.SlabEdit)) {

                var t = e.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch);
                t  &&  t.show()
            }
    }
}, {

key: "renderItem",
value: function(e) {

    var t = [],
    n = e.data;
    switch (e.type) {

        case StatusBarItemTypeEnum.Vdivider:
        t.push(React.createElement(v.default, {

            data: n
        }));
    break;
    case PropertyBarControlTypeEnum.subdivider:
    break;
    case StatusBarItemTypeEnum.UnderlayimgSetting:
    t.push(React.createElement(u.default, {

        data: n
    }));
break;
case StatusBarItemTypeEnum.ImageButton:
t.push(React.createElement(p.default, {

    data: n
}));
break;
case StatusBarItemTypeEnum.ZoomView:
t.push(React.createElement(g.default, {

    data: n
}));
break;
case StatusBarItemTypeEnum.DropDown:
t.push(React.createElement(h.default, {

    data: n
}));
break;
case StatusBarItemTypeEnum.RenderPreviewWidget:
t.push(React.createElement(y.RenderPreviewWidget, {

    data: n
}));
break;
case StatusBarItemTypeEnum.SizeLimitWidget:
t.push(React.createElement(b.SizeLimitWidget, {

    data: n
}));
break;
case PropertyBarControlTypeEnum.ImageButtonWithPopup:
case PropertyBarControlTypeEnum.imageButton:
case PropertyBarControlTypeEnum.image:
case PropertyBarControlTypeEnum.linkButton:
case PropertyBarControlTypeEnum.label:
case PropertyBarControlTypeEnum.numberinput:
case PropertyBarControlTypeEnum.areaInput:
case PropertyBarControlTypeEnum.lengthInput:
break;
case PropertyBarControlTypeEnum.space:
n.width = n.width  ||  10;
break;
case StatusBarItemTypeEnum.MaterialDropdownList:
t.push(React.createElement(d.default, {

    data: n
}));
break;
case PropertyBarControlTypeEnum.dropDownListEx:
break;
case PropertyBarControlTypeEnum.cameraSwitchWidget:
t.push(React.createElement(f.default, {

    data: n
}));
break;
case PropertyBarControlTypeEnum.button:
case PropertyBarControlTypeEnum.slider:
case PropertyBarControlTypeEnum.sliderscale:
case PropertyBarControlTypeEnum.radioButton:
case PropertyBarControlTypeEnum.checkbox:
case PropertyBarControlTypeEnum.colorCheckbox:
case PropertyBarControlTypeEnum.toggleBtn:
case PropertyBarControlTypeEnum.toggleBtnNew:
case PropertyBarControlTypeEnum.statusBtn:
case PropertyBarControlTypeEnum.ninePatch:
break;
case StatusBarItemTypeEnum.Performance3dWidget:
t.push(React.createElement(m.default, {

    data: n
}));
case PropertyBarControlTypeEnum.CImageButton:
}
return t
}
}, {

key: "componentWillUnmount",
value: function() {

    HSApp.App.getApp().layoutMgr.unregister("StatusBar")
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.itemsMap,
    o = t.showLeft,
    a = t.showRight,
    i = t.disableLeft,
    r = t.disableRight,
    l = [],
    s = [],
    c = [];
    return n.forEach((function(t) {

        switch (t.position) {

            case "right":
            s.xPushCollection(e.renderItem(t));
            break;
            case "rightFloat":
            c.xPushCollection(e.renderItem(t));
            break;
            default:
            l.xPushCollection(e.renderItem(t))
        }
})), React.createElement("div", {

className: "status-bar-contents"
}, React.createElement("div", {

className: "left-status-bar contents-container ".concat(o ? "" : "hidden-bar", " ").concat(i ? " disable" : "")
}, l, React.createElement("div", {

className: "status-bar-plugin-container"
})), React.createElement("div", {

className: "right-status-bar contents-container ".concat(a ? "" : "hidden-bar", " ").concat(s.length ? "" : "empty-right-items").concat(r ? " disable" : "")
}, s), c)
}
}])
}(React.Component);
w.propTypes = {

    itemsMap: c.default.object
},
w.defaultProps = {

    itemsMap: new Map,
    disableLeft: !1,
    disableRight: !1
}
}
