/**
 * Module: module_398036
 * Original ID: 398036
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = (0, d.useTheme)(),
    n = e.left,
    o = e.close,
    a = e.inSearch,
    i = e.searchBtnClick,
    l = e.curoseBtnClick,
    c = e.onSearch,
    g = e.hiddenSearchBtn,
    m = e.title,
    h = "fp"   == =  HSApp.Config.TENANT;
    return r.default.createElement("div", {

        className: "teaching-top ".concat(t)
    }, n  &&  r.default.createElement("div", {

    className: "top-left"
}, n), m  &&  r.default.createElement(u.SmartText, {

className: "top-title",
popoverStyle: {

    zIndex: "3010"
}
}, m), r.default.createElement("div", {

className: "top-search"
}, !g  &&  r.default.createElement("div", {

className: "".concat(a ? "width-none" : "operate")
}, !h  &&  r.default.createElement(u.Tooltip, {

overlayClassName: "coruse-icon-popover",
placement: "bottom",
title: ResourceManager.getString("page_header_3D_video_course_tip"),
color: "dark"
}, r.default.createElement("div", null, r.default.createElement(s.default, {

className: "round-icon-o search-btn-icon",
onClick: l,
type: "hs_xian_shejiketang"
}))), r.default.createElement(s.default, {

className: "round-icon-o search-btn-icon",
onClick: i,
type: "hs_xian_sousuo"
})), r.default.createElement("div", {

className: "search-input ".concat(a ? "" : "width-none")
}, r.default.createElement(p, {

onSearch: c
}))), r.default.createElement("div", {

className: "top-close",
onClick: function() {

    o  &&  o()
}
}, r.default.createElement(s.default, {

className: "round-icon-o",
type: "hs_xian_guanbi"
})))
};
var i = o(n(416996));
n(419558);
var r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = o(n(62930)),
s = o(n(955773)),
c = o(n(313778)),
u = n(500992),
d = n(806794);

function p(e) {

    var t = (0, r.useState)(e.value),
    n = (0, i.default)(t, 2),
    o = n[0],
    a = n[1];

    function s() {

        var t;
        null   == =  (t = e.onSearch)  ||  void 0   == =  t  ||  t.call(e, o)
    }
var u = ResourceManager.getString("plugin_teaching_placeholder"),
d = r.default.createElement(c.default, {

    className: "input-search-icon",
    onClick: s,
    style: {

        fontSize: 16
    },
type: "hs_xian_sousuo"
});
return r.default.createElement(l.default, {

    placeholder: u,
    onChange: function(e) {

        var t;
        a(null  ==  e  ||  null   == =  (t = e.target)  ||  void 0   == =  t ? void 0 : t.value)
    },
onPressEnter: s,
allowClear: !0,
suffix: d,
onFocus: function() {

    HSApp.App.getApp().hotkey.disable()
},
onBlur: function() {

    HSApp.App.getApp().hotkey.enable()
}
})
}
}
