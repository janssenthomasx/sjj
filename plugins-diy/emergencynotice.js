/**
 * Module: EmergencyNotice
 * Original ID: 932331
 * Exports: EmergencyNotice
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EmergencyNotice = void 0;
var i = a(n(332541)),
r = a(n(416996)),
l = function(e, t) {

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
}(n(304883));
n(611890);
var s = n(500992);
t.EmergencyNotice = function(e) {

    var t = e.data,
    n = (0, l.useRef)(null),
    a = (0, l.useState)(!1),
    o = (0, r.default)(a, 2),
    c = o[0],
    d = o[1],
    u = (0, l.useState)(!1),
    p = (0, r.default)(u, 2),
    g = p[0],
    f = p[1],
    h = {

        initialWidth: 184,
        initialHeight: 30,
        draggable: {

            handle: "zoom-content",
            cancel: "notice-content",
            onStart: function() {

                f(!0)
            },
        onStop: function() {

            f(!1)
        },
    icon: l.default.createElement(s.IconfontView, {

        showType: "hs_jinjigonggao_tuozhuai",
        customStyle: {

            fontSize: "12px"
        },
    bgExtendSize: 0
})
},
bounds: {

    top: 0,
    left: 0,
    bottom: document.documentElement.clientHeight,
    right: document.documentElement.clientWidth
},
barPosition: "left",
zoomable: {

    height: function() {

        return {

            min: 30
        }
}
},
axis: "x",
contentAutoSize: !0
};
return l.default.createElement(s.DraggableModal, (0, i.default)({

    style: {

        position: "absolute",
        zIndex: 1004,
        right: 139,
        top: 7,
        background: "#FFFBF9"
    }
}, h), l.default.createElement("div", {

onMouseOver: function() {

    d(!0)
},
onMouseOut: function() {

    d(!1)
}
}, l.default.createElement("div", {

className: "drag-title"
}, l.default.createElement(s.IconfontView, {

customStyle: {

    fontSize: "16px"
},
showType: "hs_shuxingmianban_xiangqing-copy"
}), l.default.createElement(s.Marquee, {

className: " text",
pauseOnHover: !0,
gradient: !1,
speed: 25,
intervalPixels: 30
}, t.title), l.default.createElement(s.IconfontView, {

customStyle: {

    fontSize: "14px"
},
showType: "hs_shuidian_peidian_duanluqi1-copy",
iconOnclick: function(t) {

    return function(t) {

        e.handleClose(), t.stopPropagation()
    }(t)
}
})), l.default.createElement("div", {

ref: n,
className: "notice-content",
style: {

    display: "".concat(c  &&  !g ? "block" : "none")
}
}, l.default.createElement("div", {

className: "notice-text"
}, t.message), (null  ==  t ? void 0 : t.detailsUrl)  &&  l.default.createElement("div", {

className: "notice-footer"
}, l.default.createElement("p", {

onClick: function() {

    return e = t.detailsUrl, void window.open(e);
    var e
},
className: "detail-link"
}, ResourceManager.getString("check_detail"))))))
}
}
