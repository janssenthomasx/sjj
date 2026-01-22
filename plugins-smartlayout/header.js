/**
 * Module: Header
 * Original ID: 269094
 * Exports: Header
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Header = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(304883),
u = n(32071),
d = o(n(93942)),
p = n(678797);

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
n(252243);
t.Header = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = g(this, t, [e]))._teachingAbilityButton = void 0,
        n._fullScreenCom = void 0,
        n._userInfoButton = void 0,
        n.sparkpicImagePlugin = void 0;
        var o = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.userInfo.Plugin");
        n._userInfoButton = (null  ==  o ? void 0 : o.getUserInfoButton())  ||  null;
        var i = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TeachingAbility);
        return n._teachingAbilityButton = null  ==  i ? void 0 : i.getTeachingAbilityButton({

            theme: "teaching-black",
            className: "render-teaching-button"
        }),
    null  ==  i  ||  i.registerEnvConfig("render", {

        getTheme: function() {

            return "teaching-black"
        },
    getTargetRect: function() {

        var e = document.querySelector(".render-teaching-button");
        return null  ==  e ? void 0 : e.getBoundingClientRect()
    }
}),
n._fullScreenCom = (new d.default).getRenderItem({

    fontSize: "20px",
    color: "rgba(255, 255, 255, 0.86)"
}),
n.sparkpicImagePlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SparkPicImage),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props,
            t = e.title,
            n = e.customClass,
            o = e.onBackClick,
            a = e.showBrowserLite,
            i = void 0  ! ==   a  &&  a,
            r = e.showTeachingBtn,
            l = void 0  ! ==   r  &&  r,
            s = e.data,
            c = [this._userInfoButton, this._fullScreenCom];
            return l  &&  c.unshift(this._teachingAbilityButton), i  &&  c.unshift(this.sparkpicImagePlugin.imageBrowserLite(s)), React.createElement("div", {

                className: "header_area ".concat(n)
            }, React.createElement("div", {

            className: "left_area"
        }, React.createElement("div", {

        className: "ai_pic_back_btn",
        onClick: o
    }, React.createElement(p.Icons, {

    type: "hs_xian_fanhui",
    style: {

        fontSize: "20px"
    },
className: "arrow-icon"
}), React.createElement("span", {

className: "btn_content"
}, (0, u.getString)(t), " "))), React.createElement("div", {

className: "right_area"
}, c.map((function(e) {

return React.createElement("div", {

    className: "right_item"
}, e)
}))))
}
}])
}(c.Component)
}
