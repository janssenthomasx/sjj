/**
 * Module: MyAiModelerPage
 * Original ID: 122546
 * Exports: MyAiModelerPage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MyAiModelerPage = void 0;
var o = a(n(797560)),
i = a(n(416996)),
r = n(304883),
l = n(500992),
s = a(n(189947)),
c = a(n(710673));

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function p(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
n(482065);
t.MyAiModelerPage = function(e) {

    var t = e.closePanel,
    n = e.showBack,
    a = e.backClick,
    o = e.searchModel,
    u = e.getPreConfig,
    d = e.isRefreshModeler,
    g = e.setRefreshModeler,
    f = e.stopPolling,
    m = e.isGenerating,
    h = e.setIsGenerating,
    y = e.noResultHint,
    v = e.noResultHintAction,
    C = e.categoryId,
    _ = (0, r.useRef)(null),
    S = (0, r.useRef)(),
    b = (0, r.useRef)(),
    M = (0, r.useState)({

        isLoading: !0,
        items: [],
        total: 0
    }),
P = (0, i.default)(M, 2),
x = P[0],
w = P[1],
T = x.isLoading,
H = x.items,
k = x.total,
E = HSApp.Catalog.BaseApiManager.getInstance(),
R = function(e) {

    return E.dataManager.getCustomizedProducts(e)
},
A = (0, r.useRef)({

    category: C,
    processStatus: 1
}),
I = function() {

    return w((function(e) {

        return p(p({
        }, e), {
    }, {

    isLoading: !0
})
})),
N().then((function(e) {

    w({

        isLoading: !1,
        items: e.items  ||  [],
        total: e.total  ||  0
    }), q()
}))
},
z = (0, r.useState)(!1),
O = (0, i.default)(z, 2),
F = O[0],
B = O[1],
D = function(e) {

    "manual"   == =  e  &&  (null  ==  h  ||  h(!1)),
    B(!0),
    I().finally((function() {

        B(!1)
    })),
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "ai_moodboard_refresh_event")
};
(0, r.useEffect)((function() {

    d  &&  (D(), g(!1))
}), [d]),
(0, r.useEffect)((function() {

    u ? u().then((function(e) {

        A.current = e, I()
    })) : I()
}), []);
var N = function() {

    var e = p({

        offset: 30 * ((arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1) - 1),
        limit: 30
    }, A.current);
return s.default.ProductDatabase.getProducts(e, o  ||  R).then((function(e) {

    var t = e.items  ||  [],
    n = e.traceIds  ||  {
    };
return t.forEach((function(e) {

    e.traceIds = n
})), e
}))
},
L = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
U = (0, r.useState)(L(_, "height")),
V = (0, i.default)(U, 2),
W = V[0],
j = V[1],
q = function() {

    var t = L(e.pageRef  ||  b, "height");
    j(t - 60)
},
G = function(e, t) {

    E.eventsManager.handleItemClick(e, t)
};
return React.createElement("div", {

    className: "my-ai-modeler-page",
    style: {

        width: "280px",
        height: "100%",
        background: "white"
    },
ref: b
}, React.createElement("div", {

className: "my-ai-modeler-page-header",
ref: S
}, React.createElement("div", {

className: "left"
}, n  &&  React.createElement("div", {

onClick: a
}, React.createElement(s.default.IconfontRadiusView, {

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
}, ResourceManager.getString("ai_modeler_list_title"))), React.createElement("div", {

className: "right"
}, React.createElement("div", {

className: "refresh-container",
onClick: function() {

    return D("manual")
}
}, F ? React.createElement("div", {

className: "refresh-icon"
}, React.createElement("img", {

src: c.default
})) : React.createElement(l.Tooltip, {

title: ResourceManager.getString("model_charge_pay_refresh"),
placement: "top",
color: "dark"
}, React.createElement("div", null, React.createElement(s.default.IconfontRadiusView, {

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
}, React.createElement(s.default.IconfontRadiusView, {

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

className: "model-list",
ref: _
}, m ? React.createElement("div", {

className: "is-generating"
}, React.createElement(s.default.Loading, null)) : null, W > 0 ? React.createElement(s.default.InfiniteLoaderContainer, {

isLoading: T,
requestLimit: 30,
items: H,
getData: function(e) {

    return N(e).then((function(e) {

        return e.items  ||  []
    }))
},
changeHeight: q,
containerHeight: W,
total: k,
noResultHint: y,
noResultHintAction: v
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return React.createElement(s.default.ProductItemContainer, {

        key: t,
        item: e,
        onItemClick: G,
        stopPolling: f
    })
}))
})) : React.createElement(s.default.Loading, null)))
}
}
