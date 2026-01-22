/**
 * Module: ImageModal
 * Original ID: 398928
 * Exports: ImageModal
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageModal = function(e) {

    var t = (0, i.default)((0, i.default)({
    }, r.AwakeTypeEnum.ImageModal, {

    width: 464,
    height: 394
}), r.AwakeTypeEnum.TitleModal, {

width: 464,
height: 134
}),
n = e.type,
o = e.data;
if (!t[n]) return null;
var l = t[n],
c = l.width,
p = l.height,
f = (0, s.useTheme)(),
v = "teaching-light"   == =  f ? "light" : "black",
y = (0, r.useRemindModalContext)().close,
b = (0, g.useState)(!0),
_ = (0, a.default)(b, 2),
S = _[0],
w = _[1];
return React.createElement("div", {

    className: "image-modal-wrapper ".concat(f)
}, React.createElement("div", {

className: "image-modal-top"
}, React.createElement("div", {

className: "image-modal-title"
}, ResourceManager.getString("plugin_teaching_heavy_update")), React.createElement(h, null), React.createElement("div", {

className: "top-close",
onClick: function() {

    null  ==  y  ||  y()
}
}, React.createElement(d.default, {

className: "round-icon-o",
type: "hs_xian_guanbi"
}))), React.createElement("div", {

className: "image-modal-content"
}, 1  ==  o.length  &&  React.createElement("div", {

className: "one-item-wrapper"
}, React.createElement(m, {

content: o[0],
type: n
})), o.length > 1  &&  React.createElement(u.Slider, {

theme: v,
width: c,
height: p,
autoSlider: S
}, o.map((function(e) {

return React.createElement(m, {

    content: e,
    type: n,
    onGotoTeachingMouseEnter: function() {

        w(!1)
    },
onGotoTeachingMouseLeaver: function() {

    w(!0)
}
})
})))))
};
var a = o(n(416996)),
i = o(n(797560)),
r = n(685904),
l = o(n(271667));
n(855870);
var s = n(806794),
c = n(608822),
u = n(726105),
d = o(n(955773)),
p = n(218360),
g = n(304883);

function m(e) {

    var t = e.content,
    n = e.type,
    o = e.onGotoTeachingMouseEnter,
    a = e.onGotoTeachingMouseLeaver,
    i = t.picUrl,
    l = t.fileType,
    s = t.introduction,
    u = t.title;
    return React.createElement("div", {

        className: "image-modal-item"
    }, n   == =  r.AwakeTypeEnum.ImageModal  &&  React.createElement(p.PicRender, {

    fileType: l,
    picUrl: i
}), React.createElement("div", {

className: "image-modal-word"
}, React.createElement("div", {

className: "image-modal-word-title"
}, u), React.createElement("div", {

className: "image-modal-word-introduction"
}, s), t.articleUrl  &&  t.marketUrl  &&  React.createElement("div", {

className: "goto-wrapper",
onMouseEnter: o,
onMouseLeave: a
}, React.createElement(c.GotoTeaching, {

className: "image-modal-goto",
content: t
}))))
}

function h(e) {

    var t = e.count,
    n = void 0   == =  t ? 3 : t;
    return React.createElement("div", {

        className: "image-modal-xing-wrapper"
    }, new Array(n).fill(1).map((function() {

    return React.createElement("img", {

        src: l.default
    })
})))
}
}
