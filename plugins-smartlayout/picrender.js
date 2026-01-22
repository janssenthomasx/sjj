/**
 * Module: PicRender
 * Original ID: 218360
 * Exports: PicRender
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PicRender = function(e) {

    var t = e.picUrl,
    n = e.fileType,
    o = (0, i.useState)(!1),
    s = (0, a.default)(o, 2),
    c = s[0],
    u = s[1],
    d = void 0;
    t  &&  n  &&  l[n]  &&  (d = l[n].component);
    return React.createElement("div", {

        className: "image-modal-player"
    }, d  &&  !c  &&  React.createElement(d, {

    type: n,
    className: "pic-render",
    src: t,
    onError: function() {

        u(!0)
    }
}), c  &&  React.createElement("img", {

className: "pic-render",
src: r.default
}))
};
var a = o(n(416996)),
i = n(304883),
r = o(n(435597));
var l = {

    "image/png": {

        component: "img"
    },
"image/jpeg": {

    component: "img"
},
"image/gif": {

    component: "img"
},
"video/mp4": {

    component: function(e) {

        return React.createElement("video", {

            className: e.className,
            controls: !0,
            loop: !0,
            preload: "auto",
            onError: e.onError
        }, React.createElement("source", {

        src: e.src,
        type: "video/mp4"
    }))
}
}
}
}
