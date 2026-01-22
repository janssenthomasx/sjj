/**
 * Module: ImageSearchButton
 * Original ID: 759438
 * Exports: ImageSearchButton
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageSearchButton = void 0;
var i = a(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(500992),
s = a(n(709433));
n(408307);
t.ImageSearchButton = function(e) {

    var t = (0, r.useRef)(null),
    n = (0, r.useRef)(null),
    a = e.showPicture,
    o = e.isReUpLoadButton,
    c = void 0  ! ==   o  &&  o,
    u = e.type,
    p = void 0   == =  u ? 0 : u,
    d = (0, r.useState)(localStorage.getItem("image-search-modal")  ||  "true"),
    g = (0, i.default)(d, 2),
    f = g[0],
    m = g[1],
    h = function() {

        t.current.value = "",
        t.current.click()
    },
y = function() {

    "false"   == =  f ? h() : l.Modal.basic({

        title: ResourceManager.getString("inspiration_image_search_image_search"),
        content: v,
        onOk: h,
        okButtonContent: ResourceManager.getString("render_ribp_next_step"),
        closeByOkButton: !0,
        disableCancelButton: !0,
        checkbox: {

            checkboxText: ResourceManager.getString("hot_key_duplicate_content_no_tip"),
            callback: function() {

                m("false"), localStorage.setItem("image-search-modal", "false")
            }
    },
className: "aigc-modal"
})
},
v = r.default.createElement("div", {

    className: "aigc-upload-picture-popover"
}, r.default.createElement("img", {

className: "aigc-upload-picture-popover-img",
src: s.default,
alt: ""
}), r.default.createElement("div", {

className: "aigc-upload-picture-popover-title"
}, ResourceManager.getString("inspiration_image_search_upload_image")), r.default.createElement("div", null, ResourceManager.getString("inspiration_image_search_upload_image_format")), r.default.createElement("div", null, ResourceManager.getString("inspiration_image_search_upload_image_size"))),
C = r.default.createElement("div", {

    className: "aigc-upload-picture-icon spark",
    onClick: y
}, r.default.createElement(l.IconfontView, {

showType: "hs_mian_shangchuantupian",
customStyle: {

    color: "#1C1C1C",
    fontSize: "15px"
}
}), r.default.createElement("div", {

className: "aigc-upload-icon-text"
}, ResourceManager.getString("inspiration_image_search_image_search"))),
_ = r.default.createElement(l.Tooltip, {

    placement: "top",
    title: ResourceManager.getString("inspiration_image_search_image_search"),
    trigger: "hover",
    color: "dark",
    getPopupContainer: function(e) {

        return e.parentElement
    },
overlayClassName: "aigc-upload-picture-tooltip"
}, r.default.createElement("div", {

className: "aigc-upload-picture-icon",
onClick: y
}, r.default.createElement(l.IconfontView, {

showType: "hs_mian_shangchuantupian",
hoverColor: "#396efe",
customStyle: {

    color: "#9B9FAB",
    fontSize: "16px"
}
}))),
S = r.default.createElement(l.Tooltip, {

    placement: "top",
    title: ResourceManager.getString("inspiration_image_search_reupload_image"),
    trigger: "hover",
    color: "dark",
    getPopupContainer: function() {

        return n.current.parentElement
    },
overlayClassName: "aigc-reupload-tooltip"
}, r.default.createElement("div", null, r.default.createElement(l.IconfontView, {

showType: "hs_mian_shangchuantupian",
customClass: "aigc-reupload-icon",
customStyle: {

    color: "#1C1C1C",
    fontSize: "20px"
},
iconOnclick: h
})));
return r.default.createElement("div", {

    ref: n,
    className: "aigc-picture ".concat(1   == =  p  ||  c ? "spark" : "")
}, r.default.createElement("input", {

ref: t,
type: "file",
name: "upload",
id: "upload-aigc",
style: {

    display: "none"
},
accept: "image/jpg, image/png, image/jpeg, image/bmp, image/jfif",
onChange: function(e) {

    var t;
    if (e.preventDefault(), e.stopPropagation(), e.dataTransfer ? t = e.dataTransfer.files : e.target  &&  (t = e.target.files), t) {

        var n = (new HSApp.Catalog.EventManager).handleSearchPictureFile(t);
        n  &&  n.then((function(e) {

            e.imgSearchUrl  &&  a(e)
        }))
}
HSApp.App.getApp().userTrackLogger.push("inspiration.imagesearch", {

    description: "灵感图搜"
}, {
})
}
}), c ? S : 0   == =  p ? _ : C)
}
}
