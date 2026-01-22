/**
 * Module: CommunityShare
 * Original ID: 693141
 * Exports: CommunityShare
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CommunityShare = function(e) {

    var t = e.onShareFinished,
    n = e.designId,
    a = (0, i.useRef)(),
    l = (0, i.useState)(!1),
    u = (0, r.default)(l, 2),
    c = u[0],
    d = u[1],
    p = function(e) {

        var n,
        r,
        o,
        i;
        a  &&  a.current  &&  ("publish_join_contest"  ==  (null   == =  (n = e.data)  ||  void 0   == =  n ? void 0 : n.eType)  &&  null  ! ==   (r = e.data)  &&  void 0  ! ==   r  &&  null  ! ==   (r = r.eData)  &&  void 0  ! ==   r  &&  r.isSuccess  &&  t(), "publish_close"  ==  (null   == =  (o = e.data)  ||  void 0   == =  o ? void 0 : o.eType)  &&  d(null   == =  (i = e.data)  ||  void 0   == =  i  ||  null   == =  (i = i.eData)  ||  void 0   == =  i ? void 0 : i.disableClose))
    },
f = function(e) {

    var t = document.querySelector(".community-share-frame-container");
    s  ||  (s = new PanelLoading(t, {

        ispanelcenter: !0
    })),
e ? s.show() : s.hide()
};
(0, i.useEffect)((function() {

    return window.addEventListener("message", p), f(!0),
    function() {

        window.removeEventListener("message", p), f(!1), s = void 0
    }
}), []);
var g = HSApp.App.getApp();
return React.createElement("div", {

    id: "community-share-div"
}, React.createElement("div", {

className: "community-share-frame-container"
}, React.createElement("div", {

className: "community-share-frame-mask"
}), React.createElement("iframe", {

className: "community-share-frame",
src: "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/publish/post/?id=").concat(n, "&t=1&chooseContest=true&source=3d&lang=").concat(g.appParams.locale  ||  "en_US"),
ref: a,
onLoadStart: function() {

    f(!1)
},
onLoad: function() {

    f(!1)
},
title: "Homestyler Community"
}), React.createElement("div", {

className: "close-share-area ".concat(c ? "disable-access" : ""),
onClick: t
}, React.createElement("div", {

className: "close-share"
}, React.createElement(o.Icons, {

type: "hs_xian_guanbi"
})))))
};
var r = a(n(416996));
n(553609);
var o = n(678797),
i = n(304883),
s = void 0
}
