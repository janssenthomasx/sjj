/**
 * Module: MyAiMoodboardPage
 * Original ID: 545010
 * Exports: MyAiMoodboardPage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MyAiMoodboardPage = void 0;
var o = a(n(416996)),
i = n(304883),
r = n(500992),
l = a(n(189947)),
s = n(486127),
c = a(n(710673));
n(548648);
t.MyAiMoodboardPage = function(e) {

    var t = e.closePanel,
    n = e.showBack,
    a = e.backClick,
    u = e.isRefreshModeler,
    p = e.setRefreshModeler,
    d = e.isGenerating,
    g = e.setIsGenerating,
    f = (0, i.useRef)(),
    m = (0, i.useRef)(),
    h = (0, i.useState)(!1),
    y = (0, o.default)(h, 2),
    v = y[0],
    C = y[1],
    _ = function(e) {

        "manual"   == =  e  &&  (null  ==  g  ||  g(!1)),
        C(!0),
        m.current.getInitData().finally((function() {

            C(!1)
        }))
};
return (0, i.useEffect)((function() {

    u  &&  (_(), p(!1))
}), [u]),
React.createElement("div", {

    ref: f,
    className: "my-ai-moodboard-page",
    style: {

        width: "280px",
        height: "100%",
        background: "white"
    }
}, React.createElement("div", {

className: "my-ai-moodboard-page-header"
}, React.createElement("div", {

className: "left"
}, n  &&  React.createElement("div", {

onClick: a
}, React.createElement(l.default.IconfontRadiusView, {

showType: "hs_xian_fanhui",
mouseDownColor: "#396efe",
mouseUpColor: "#1c1c1c",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#F5F5F5"
}
})), React.createElement("div", {

className: "title"
}, ResourceManager.getString("toolbar_view_render_results"))), React.createElement("div", {

className: "right"
}, React.createElement("div", {

className: "refresh-container",
onClick: function() {

    return _("manual")
}
}, v ? React.createElement("div", {

className: "refresh-icon"
}, React.createElement("img", {

src: c.default
})) : React.createElement(r.Tooltip, {

title: ResourceManager.getString("model_charge_pay_refresh"),
placement: "top",
color: "dark"
}, React.createElement("div", null, React.createElement(l.default.IconfontRadiusView, {

showType: "hs_icon_chongshi",
customStyle: {

    fontSize: "20px"
},
background: {

    width: "30px",
    height: "30px",
    borderRadius: "50%",
    background: "#F5F5F5"
}
})))), t  &&  React.createElement("div", {

onClick: t
}, React.createElement(l.default.IconfontRadiusView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px",
    color: "black"
},
mouseDownColor: "#396efe",
mouseUpColor: "#1c1c1c",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#F5F5F5"
}
})))), React.createElement("div", {

className: "my-ai-moodboard-page-content"
}, d  &&  React.createElement("div", {

className: "is-generating"
}, React.createElement(l.default.Loading, null)), React.createElement(s.AiMoodboardPage, {

ref: m,
getContainerHeight: function() {

    return t = e.pageRef  ||  f, n = "height", (t  &&  t.current ? t.current.getBoundingClientRect()[n] : 0) - 60;
    var t, n
}
})))
}
}
