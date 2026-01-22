/**
 * Module: ImagePanel
 * Original ID: 961510
 * Exports: ImagePanel
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImagePanel = void 0;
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
s = n(500874),
c = n(636120),
u = n(236091),
p = n(960663);
n(416581);
t.ImagePanel = function(e) {

    var t = e.originImageUrl,
    n = e.originImageWidth,
    a = e.originImageHeight,
    o = e.onHidePanel,
    d = e.onShowPanel,
    g = e.onCancel,
    f = e.changeImagePanelPosition,
    m = e.searchPicture,
    h = (0, r.useRef)(null),
    y = (0, r.useState)(!0),
    v = (0, i.default)(y, 2),
    C = v[0],
    _ = v[1],
    S = (0, r.useState)(!1),
    b = (0, i.default)(S, 2),
    M = b[0],
    P = b[1];
    (0, r.useEffect)((function() {

        var e = HSApp.App.getApp().cmdManager,
        t = function(e) {

            var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.type;
            n  ! ==   HSFPConstants.CommandType.PlaceProduct  &&  n  ! ==   HSFPConstants.CommandType.Decoration  ||  o()
        },
    n = function(e) {

        var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.type;
        n  ! ==   HSFPConstants.CommandType.PlaceProduct  &&  n  ! ==   HSFPConstants.CommandType.Decoration  ||  d()
    };
return e.signalCommandStarting.listen(t), e.signalCommandTerminated.listen(n),
function() {

    e.signalCommandStarting.unlisten(t), e.signalCommandTerminated.unlisten(n)
}
}), []),
(0, r.useEffect)((function() {

    f()
})),
(0, r.useEffect)((function() {

    x()
}), [t]);
var x = function() {

    P(!1),
    _(!0),
    (0, u.recognizeImage)(t).then((function(e) {

        _(!1);
        var n = e.boxList,
        a = h.current;
        if (a) {

            a.innerHTML = "";
            var o, i = new p.ImgAnchorPicker(t, n, {

                maxWidth: a.clientWidth,
                maxHeight: a.clientHeight
            });
        a.appendChild(i.container), i.onClipBoxDraw = function(e) {

            clearTimeout(o), o = setTimeout((function() {

                var t = i.captureImage();
                m(i.currentBox, e, t)
            }), 300)
    }
}
})).catch((function(e) {

P(!0)
}))
};
return r.default.createElement("div", {

    className: "image-panel"
}, r.default.createElement("div", {

className: "image-panel-header"
}, r.default.createElement("div", {

className: "image-panel-title"
}, ResourceManager.getString("inspiration_image_search_recognize_region")), r.default.createElement("div", {

className: "image-panel-button",
onClick: o
}, r.default.createElement(l.Icons, {

type: "hs_xian_guanbimulu",
style: {

    fontSize: "14px"
},
className: "arrow-icon"
}), r.default.createElement("div", {

className: "image-panel-button-text"
}, ResourceManager.getString("inspiration_image_search_shrink_panel")))), r.default.createElement("div", {

className: "image-panel-content",
style: n > a ? {

    width: 684,
    height: 384
} : {

width: 384,
height: 512
}
}, M  &&  r.default.createElement(c.ReCognitionError, {

onRetry: x
}), !M  &&  C  &&  r.default.createElement(s.ReCognitionLoading, {

onCancel: g
}), !M  &&  !C  &&  r.default.createElement("div", {

className: "image-panel-canvas-container",
ref: h
})))
}
}
