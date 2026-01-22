/**
 * Module: BlockOptionsComponent
 * Original ID: 645816
 * Exports: BlockOptionsComponent
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BlockOptionsComponent = void 0;
var o = i(n(416996)),
a = n(538639),
r = n(304883);
n(947638);
var s = n(500992);
t.BlockOptionsComponent = function(e) {

    var t = Math.ceil(e.options.length / 4),
    n = (0, r.useState)(e.options.slice(0, 4)),
    i = (0, o.default)(n, 2),
    l = i[0],
    c = i[1],
    u = (0, r.useState)(e.value),
    d = (0, o.default)(u, 2),
    p = d[0],
    h = d[1],
    f = (0, r.useState)(1),
    g = (0, o.default)(f, 2),
    m = g[0],
    v = g[1],
    y = function(t) {

        p  ! ==   t  &&  (e.onClick(t), h(t))
    };
return React.createElement("div", {

    className: "block-options"
}, React.createElement(s.RadioGroup, {

value: p,
onChange: function(e) {

    var t;
    return y(null  ==  e  ||  null   == =  (t = e.target)  ||  void 0   == =  t ? void 0 : t.value)
}
}, l.map((function(t) {

return React.createElement("div", {

    className: "block-option-item ".concat(null  !=  p  &&  p.includes(t.value) ? "block-option-item-checked" : ""),
    onClick: function() {

        return y(t.value)
    }
}, React.createElement(s.Radio, {

key: t.value,
value: t.value
}), React.createElement("img", {

src: "".concat(t.value, "?x-oss-process=").concat(e.ossImageParam  ||  "image/resize, w_100, m_lfit")
}), React.createElement("div", {

className: "block-option-zoom-image"
}, React.createElement(s.IconfontView, {

showType: "hs_xian_sousuo",
hoverColor: "#FFFFFF",
customClass: "zoom-icon",
customStyle: {

    color: "#FFFFFF",
    fontSize: "16px"
},
iconOnclick: function() {

    var n, i;
    n = t.value, i = e.isHiddenWatermark ? React.createElement("div", {

        className: "block-options-zoom-image-content"
    }, React.createElement("img", {

    src: "".concat(n)
}), React.createElement("div", {

className: "block-override-logo"
})) : React.createElement("img", {

src: "".concat(n)
}), s.Modal.basic({

title: ResourceManager.getString("homegpt_description_View_Image"),
enableCheckbox: !1,
hideOkButton: !0,
hideCancelButton: !0,
content: i,
className: e.isHiddenWatermark ? "block-options-override-watermark" : ""
})
}
})))
}))), t > 1  &&  React.createElement("div", {

className: "block-options-pagination"
}, React.createElement(a.Pagination, {

size: "small",
simple: !0,
defaultCurrent: m,
defaultPageSize: 4,
total: e.options.length,
onChange: function(t) {

    v(t), c(e.options.slice(4 * (t - 1), 4 * t))
}
})))
}
}
