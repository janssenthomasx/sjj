/**
 * Module: Popup
 * Original ID: 259142
 * Exports: Popup
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Popup = function(e) {

    var t = e.mediaType,
    n = e.src,
    r = e.stepNumber,
    s = e.stepTotal,
    l = e.moreUrl,
    c = e.title,
    u = e.desc,
    d = e.onNext,
    p = e.onSkipAll,
    h = e.onFinish,
    f = e.onLearnMore,
    g = r + 1   == =  s,
    m = (0, o.useMemo)((function() {

        var e = a[t];
        return e ? React.createElement(e, {

            key: r,
            className: "img",
            src: n
        }) : null
}), [r, t, n]);
return React.createElement("div", {

    className: "popup-wrapper"
}, m, React.createElement("div", {

className: "title"
}, React.createElement("span", {

className: "title-step-number"
}, r + 1), React.createElement("span", {

className: "title-step-total"
}, "/", s), React.createElement("span", {

className: "title-text"
}, c)), React.createElement("div", {

className: "desc"
}, u), "fp"   == =  HSApp.Config.TENANT  &&  React.createElement(i.Button, {

className: "learn-more-btn",
type: "text",
onClick: function() {

    window.open(l, "_blank"), null  ==  f  ||  f()
}
}, React.createElement("div", {

className: "learn-more-btn-text"
}, React.createElement("span", null, ResourceManager.getString("new_guide_learn_more")), React.createElement(i.IconfontView, {

showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "10px",
    color: "inherit"
},
bgExtendSize: 10
}))), React.createElement("div", {

className: "bottoms"
}, React.createElement(i.Button, {

className: "skip-all-btn",
type: "text",
onClick: p
}, ResourceManager.getString("new_guide_skip_all")), React.createElement(i.Button, {

key: r,
className: "next-btn",
type: "primary",
onClick: g ? h : d
}, g ? ResourceManager.getString("new_guide_finish") : ResourceManager.getString("new_guide_next"))))
};
var i = n(500992),
o = n(304883);
n(790716);
var a = {

    image: function(e) {

        var t = e.src,
        n = e.className;
        return React.createElement("img", {

            src: t,
            className: n
        })
},
video: function(e) {

    var t = e.src,
    n = e.className;
    return React.createElement("video", {

        src: t,
        className: n,
        muted: !0,
        autoPlay: !0,
        controls: !1,
        loop: !0
    })
}
}
}
