/**
 * Module: PreviewValidArea
 * Original ID: 760059
 * Exports: PreviewValidArea
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PreviewValidArea = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(304883)),
l = n(500992);
n(5503);
t.PreviewValidArea = function(e) {

    var t = e.area,
    n = (e.isAreaValid, e.url),
    o = function() {

        var e = (0, i.default)(a.default.mark((function e() {

            var t, o, i, r, l;
            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.prev = 0, e.next = 1, fetch(n);
                    case 1:
                    if ((t = e.sent).ok) {

                        e.next = 2;
                        break
                    }
                throw new Error("HTTP error! status: ".concat(t.status));
                case 2:
                return e.next = 3, t.blob();
                case 3:
                o = e.sent, i = URL.createObjectURL(o), (r = document.createElement("a")).href = i, r.download = ResourceManager.getString("store_smart_layout_downloadFileName")  ||  "layout_area.png", document.body.appendChild(r), r.click(), document.body.removeChild(r), URL.revokeObjectURL(i), e.next = 5;
                break;
                case 4:
                e.prev = 4, l = e.catch(0), console.error(ResourceManager.getString("store_smart_layout_calculatedownloadFailure"), l);
                try {

                    window.open(n, "_blank")
                } catch (e) {

                console.error("备用下载方案也失败了", e), alert('下载失败，请右键点击图片选择"另存为"来下载图片')
            }
        case 5:
        case "end":
        return e.stop()
    }
}), e, null, [
[0, 4]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(),
s = function() {

    return r.default.createElement("div", {

        className: "preview-footer"
    }, r.default.createElement("div", {

    className: "legend"
}, r.default.createElement("div", {

className: "legend-item"
}, r.default.createElement("div", {

className: "color-block valid"
}), r.default.createElement("span", null, ResourceManager.getString("store_smart_layout_designableArea"))), r.default.createElement("div", {

className: "legend-item"
}, r.default.createElement("div", {

className: "color-block invalid"
}), r.default.createElement("span", null, ResourceManager.getString("store_smart_layout_nonDesignableArea")))), r.default.createElement("div", {

className: "buttons"
}, r.default.createElement(l.Button, {

className: "download-btn",
onClick: o
}, r.default.createElement(l.IconfontView, {

showType: "hs_icon_xiazaimingxi",
customStyle: {

    fontSize: "16px",
    color: "#1C1C1C"
}
}), ResourceManager.getString("store_smart_layout_download")), r.default.createElement(l.Button, {

className: "confirm-btn",
onClick: function() {

    return l.Modal.close("basic")
}
}, ResourceManager.getString("store_smart_layout_confirm"))))
};
l.Modal.basic({

    className: "valid-area-preview-modal",
    customIcon: r.default.createElement("div", {

        className: "preview-title"
    }, r.default.createElement("span", {

    className: "area-text"
}, ResourceManager.getString("store_smart_layout_designableAreaText").replace("{
area
}", t.toString()))),
content: r.default.createElement("div", {

    className: "valid-area-preview-content"
}, r.default.createElement("div", {

className: "preview-content"
}, r.default.createElement("img", {

src: n,
alt: ResourceManager.getString("store_smart_layout_downloadFileName")
})), s()),
enableCheckbox: !1,
hideCancelButton: !0,
hideOkButton: !0
})
}
}
