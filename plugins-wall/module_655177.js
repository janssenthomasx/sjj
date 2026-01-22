/**
 * Module: module_655177
 * Original ID: 655177
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(500992);
n(789293);
var s = {

    wordBreak: "break-all"
};
t.default = function(e) {

    var t = e.onCommit,
    n = e.failedFileNames,
    i = e.errorTitle,
    a = e.errorMessage,
    c = e.onCancel,
    u = (0, r.useState)(!0),
    d = (0, o.default)(u, 2),
    p = d[0],
    g = d[1],
    h = function() {

        g(!1),
        c  &&  c()
    },
f = "fp"   == =  HSApp.Config.TENANT,
m = f ? "hs_icon_datang21" : "hs_icon_datang2";
return p ? r.default.createElement("div", {

    className: "failed-files-dialog-wrapper"
}, r.default.createElement("div", {

className: "failed-files-dialog-overLay"
}), r.default.createElement("div", {

className: "failed-files-dialog-main"
}, r.default.createElement("div", {

className: "failed-files-dialog-head"
}, r.default.createElement("span", {

className: "failed-files-dialog-title"
}, i  ||  ResourceManager.getString("plugin_cadunderlay_faildfilesdialog_title")), r.default.createElement("span", {

onClick: h
}, r.default.createElement(l.IconfontView, {

customClass: "failed-files-dialog-close-btn",
showType: "hs_xian_guanbi",
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))), r.default.createElement("div", {

className: "failed-files-dialog-content"
}, a ? r.default.createElement("div", {

className: "failed-files-content-all-failed"
}, a) : r.default.createElement(r.default.Fragment, null, r.default.createElement("div", {

className: "failed-files-content-header"
}, r.default.createElement(l.IconfontView, {

customClass: "f-f-c-h-icon",
showType: m,
customStyle: {

    fontSize: "66px"
}
}), r.default.createElement("div", {

className: "f-f-c-h-content"
}, r.default.createElement("div", {

className: "f-f-c-h-title"
}, ResourceManager.getString("plugin_cadunderlay_faildfilesdialog_partial_files_failed")), r.default.createElement("div", {

className: "f-f-c-h-subtitle"
}, ResourceManager.getString("plugin_cadunderlay_faildfilesdialog_check_and_retry")))), r.default.createElement(l.Scroll, {

option: {

    suppressScrollX: !0
},
className: "failed-files-scrollbar"
}, n.map((function(e, t) {

return r.default.createElement("div", {

    className: "failed-files-dialog-items",
    key: t
}, r.default.createElement(l.IconfontView, {

customClass: "f-f-d-i-icon",
showType: "hs_icon_tishi",
customStyle: {

    fontSize: "26px",
    color: "#ffcc3e"
}
}), r.default.createElement(l.SmartText, {

className: "f-f-d-i-item",
popoverStyle: s
}, e))
}))))), r.default.createElement("div", {

className: "failed-files-dialog-bottom"
}, a ? r.default.createElement(l.Button, {

className: "failed-files-dialog-button failed-files-dialog-button-save",
type: "primary",
onClick: function() {

    return h()
}
}, ResourceManager.getString("plugin_imageunderlay_confirmok")) : r.default.createElement(l.Button, {

className: "failed-files-dialog-button failed-files-dialog-button-save",
type: "primary",
onClick: function() {

    return g(!1), void(t  &&  t())
}
}, ResourceManager.getString("plugin_cadunderlay_faildfilesdialog_next_step")), r.default.createElement(l.Button, {

className: "failed-files-dialog-button failed-files-dialog-button-cancel",
type: "text",
onClick: function() {

    return window.open(f ? "https://www.homestyler.com/forum/view/1635960405562134529" : "https://www.yuque.com/tuvgqa/ro7fc0/bo14t2", "_blank", "noopener=yes, noreferrer=yes")
}
}, ResourceManager.getString("plugin_cadunderlay_faildfilesdialog_how_to_improve"))))) : null
}
}
