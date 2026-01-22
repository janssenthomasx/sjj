/**
 * Module: module_705300
 * Original ID: 705300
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
c = a(n(304883));
n(504192);
var u = a(n(433613)),
p = a(n(294958)),
d = a(n(189947)),
g = n(340916);

function f(e, t, n) {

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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t, [e])).state = {

            dropDown: !0
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "dropDownClick",
        value: function() {

            this.state.dropDown ? this.setState({

                dropDown: !1
            }) : this.setState({

            dropDown: !0
        })
}
}, {

key: "settingOnClick",
value: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "toolbar_wall_setting_event"), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).show(2)
}
}, {

key: "toolBarCheckWallClosedClick",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
    e  &&  e.checkRoomClosed()
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.type,
    n = e.isSettingVisible,
    a = e.settingDescription,
    o = e.values,
    i = e.iconfontStyle,
    r = e.isSmallMode,
    l = e.enable,
    s = void 0   == =  l  ||  l,
    f = [];
    o.forEach((function(e, t) {

        if ("ceiling-imagebutton"   == =  e.type) f.push(c.default.createElement(p.default, {

            item: e,
            onMouseDown: e.onMouseDown
        }));
    else if ("drop-image-button"   == =  e.type) f.push(c.default.createElement(g.DropImageButton, {

        label: e.label,
        currentFreeTrial: e.currentFreeTrial,
        items: e.values  ||  [],
        dropLocation: (t + 1) % 3  ==  0 ? "right" : "left",
        showNewCallBack: null  ==  e ? void 0 : e.showNewCallBack
    }));
else {

    var n = r  &&  !e.editStatus ? "image-button-edit-model" : "";
    f.push(c.default.createElement("div", {

        className: n
    }, c.default.createElement(u.default, {

    label: e.label,
    type: e.type,
    icon: e.icon,
    iconHover: e.iconHover,
    onMouseEnter: e.onMouseEnter,
    onMouseLeave: e.onMouseLeave,
    onMouseDown: e.onMouseDown,
    onClick: e.onClick,
    draggable: e.draggable,
    onDrag: e.onDrag,
    onDragEnd: e.onDragEnd,
    onDragStart: e.onDragStart,
    hotkey: e.hotkey,
    registerHotkey: e.registerHotkey,
    remarks: e.remarks,
    commandValidate: e.commandValidate,
    iconfontStyle: i,
    hoverColor: e.hoverColor,
    disable: null  ==  e ? void 0 : e.disable,
    disableTooltip: null  ==  e ? void 0 : e.disableTooltip,
    isBeta: null  ==  e ? void 0 : e.isBeta,
    showNewCallBack: null  ==  e ? void 0 : e.showNewCallBack
}), e.currentFreeTrial  &&  c.default.createElement("div", {

className: "freeTrialItem",
onMouseDown: function(e) {

    e.stopPropagation()
},
onClick: function(t) {

    var n;
    t.stopPropagation(), null   == =  (n = e.freeTrialClick)  ||  void 0   == =  n  ||  n.call(e, !0)
}
}, e.currentFreeTrial.text), e.buyVip  &&  c.default.createElement("div", {

className: "vipIcon",
onMouseDown: function(e) {

    e.stopPropagation()
},
onClick: function(t) {

    var n;
    t.stopPropagation(), null   == =  (n = e.buyVipClick)  ||  void 0   == =  n  ||  n.call(e)
}
}, c.default.createElement("img", {

src: e.buyVip.icon
}))))
}
}));
var m = s ? "" : "house-type-panel-edit-model";
return c.default.createElement("div", {

    className: "house-type-panel ".concat(m)
}, !r  &&  (t  ||  n)  &&  c.default.createElement("div", {

className: "title"
}, t  &&  c.default.createElement("span", {

className: "text"
}, t), n  &&  c.default.createElement("div", {

className: "setting"
}, c.default.createElement(d.default.IconfontView, {

customClass: "more-arrow",
showType: "hs_huahuxing_shezhi"
}), c.default.createElement("span", {

className: "setting-text",
onClick: this.settingOnClick
}, a))), this.state.dropDown  &&  c.default.createElement("div", {

className: "component"
}, f))
}
}])
}(c.default.Component)
}
