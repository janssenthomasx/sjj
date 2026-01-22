/**
 * Module: ToggleButtonCard
 * Original ID: 908909
 * Exports: ToggleButtonCard
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ToggleButtonCard = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(514270),
(t.ToggleButtonCard = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t), n = c(this, t, [e]);
        var i = e.data,
        o = i.checked,
        r = i.disabled,
        l = i.error,
        s = i.canChecked;
        return n.state = {

            checked: o,
            disabled: void 0  ! ==   r  &&  r,
            error: void 0  ! ==   l  &&  l,
            canChecked: void 0   == =  s  ||  s
        }, n
}
return (0, s.default)(t, e), (0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data,
            n = t.disabled,
            i = t.error,
            a = t.canChecked;
            this.setState({

                checked: e.data.checked,
                disabled: void 0  ! ==   n  &&  n,
                error: void 0  ! ==   i  &&  i,
                canChecked: void 0   == =  a  ||  a
            })
    }
}, {

key: "onValueChange",
value: function() {

    var e = this,
    t = !this.state.checked;
    this.state.canChecked ? this.setState({

        checked: t
    }, (function() {

    e.props.data  &&  e.props.data.onChange  &&  e.props.data.onChange(t)
})) : this.setState({

error: !0
})
}
}, {

key: "OpenNewWindow",
value: function() {

    HSApp.Config.EZHOME_EMAIL_NOTIFICATION_BIND  &&  window.open(HSApp.Config.EZHOME_EMAIL_NOTIFICATION_BIND, "_blank", "noopener=yes, noreferrer=yes")
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.className,
    i = t.title,
    a = t.subTitle,
    o = t.checkedChildren,
    r = t.unCheckedChildren,
    l = t.showText,
    s = this.state,
    c = s.checked,
    u = s.disabled,
    d = s.error,
    p = "setting-window-toggle-button-card-wrapper ";
    n  &&  (p  +=  n);
    var g = u ? {

        display: "none"
    } : {
},
h = "toggle-button-card-switch ";
return c  &&  (h  +=  "toggle-button-card-switch-checked"), React.createElement("div", {

    className: p,
    style: g
}, React.createElement("div", {

className: "toggle-button-card-left-part"
}, React.createElement("div", {

className: "toggle-button-card-title"
}, i), a  &&  React.createElement("div", {

className: "toggle-button-card-sub-title"
}, a)), React.createElement("div", {

className: "toggle-button-card-right-part"
}, React.createElement("div", {

className: h,
onClick: function() {

    return e.onValueChange()
}
}, React.createElement("span", {

className: "toggle-button-card-switch-inner"
}, l  &&  React.createElement("span", {

className: "toggle-button-card-switch-inner-text"
}, c ? o : r))), d  &&  React.createElement("div", {

className: "toggle-button-card-errmsg"
}, React.createElement("span", {

className: "toggle-button-card-errmsg-label"
}, ResourceManager.getString("appSettings_notification_email_error_msg")), React.createElement("span", {

className: "toggle-button-card-errmsg-bind",
onClick: function() {

    return e.OpenNewWindow()
}
}, ResourceManager.getString("appSettings_notification_email_bind")))))
}
}])
}(React.Component)).defaultProps = {

data: {

    title: "欢迎窗口",
    subTitle: "设置邮件提醒可在渲染完成以后通知您",
    className: "",
    checkedChildren: "开",
    unCheckedChildren: "关",
    showText: !0,
    checked: !0,
    onChange: function() {
    },
disabled: !1,
error: !1,
canChecked: !0
}
}
}
