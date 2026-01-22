/**
 * Module: PriceBar
 * Original ID: 677312
 * Exports: PriceBar
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PriceBar = void 0;
var r = a(n(796219)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(420799)),
l = a(n(797560)),
u = a(n(751224)),
c = a(n(416996)),
d = n(304883),
p = n(538639),
f = n(500992),
g = a(n(67106));
n(98198);

function h(e, t) {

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

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, l.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var m = [HSFPConstants.CommandType.PlaceProduct,
    HSFPConstants.CommandType.DuplicateSequence,
    HSFPConstants.CommandType.PasteSequence,
    HSFPConstants.CommandType.DeleteSelection],
y = [HSFPConstants.CommandType.CmdClearFurniture,
    HSFPConstants.CommandType.CmdClearHardDecorations,
    HSFPConstants.CommandType.CmdClearDecorations,
    HSFPConstants.CommandType.CmdClearView],
S = [HSFPConstants.CommandType.CmdAddRecommendAccessories,
    HSFPConstants.CommandType.AddRecommendContents],
b = [HSFPConstants.RequestType.OverwriteEntityRequest,
    HSFPConstants.RequestType.ReplaceProduct,
    HSFPConstants.RequestType.PasteContent,
    HSFPConstants.RequestType.DeleteProduct,
    HSFPConstants.RequestType.AddProduct],
_ = function() {

    var e,
    t = null  ! ==   (e = adskUser.checkBenefit("whiteLabel", "calculateModelPriceRealTime"))  &&  void 0  ! ==   e  &&  e.useful ? "realtime" : "normal",
    n = (0, d.useState)({

        num: "0.00",
        unit: "",
        symbol: "$"
    }),
a = (0, c.default)(n, 2),
o = a[0],
i = a[1],
l = o.num,
h = o.unit,
_ = o.symbol,
C = l.split("."),
k = (0, d.useState)(!1),
P = (0, c.default)(k, 2),
w = P[0],
M = P[1],
x = (0, d.useState)(!1),
H = (0, c.default)(x, 2),
R = H[0],
E = H[1],
T = HSApp.App.getApp(),
A = HSApp.App.getApp().cmdManager,
D = (0, d.useState)(),
I = (0, c.default)(D, 2),
O = I[0],
F = I[1],
B = (0, d.useState)([]),
N = (0, c.default)(B, 2),
L = N[0],
U = N[1];
(0, d.useEffect)((function() {

    return "realtime"   == =  t  &&  j().then((function(e) {

        U(e), F(e[0])
    })),
function() {

    clearTimeout(K.current), clearTimeout(Y.current)
}
}), []),
(0, d.useEffect)((function() {

    var e = new HSCore.Util.SignalHook(undefined);
    return "realtime"   == =  t  &&  z(e),
    function() {

        e.unlistenAll(), e.dispose()
    }
}), [O]),
(0, d.useEffect)((function() {

    Q.current.clear(), X("all")
}), [O]);
var j = function() {

    return NWTK.mtop.Bom.mutiUnitConfig().then((function(e) {

        var t = e.data;
        return e  &&  e.ret  &&  e.ret[0]  &&  e.ret[0].includes("SUCCESS")  &&  t ? t.result  ||  [] : Promise.reject(e)
    })).catch((function(e) {

    return Promise.reject(e)
}))
},
z = function(e) {

    e.listen(A.signalCommandTerminated, V).listen(T.signalDocumentOpened, q).listen(T.transManager.signalUndone, W).listen(T.transManager.signalRedone, W).listen(T.transManager.signalCommitted, G)
},
V = function(e) {

    var t,
    n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.type,
    a = [].concat(m, y, S);
    n  &&  a.includes(n)  &&  X()
},
q = function() {

    X("all")
},
G = function(e) {

    e  &&  e.data  &&  e.data.request  &&  (e.data.request.type   == =  HSFPConstants.RequestType.ReplaceProduct  &&  X())
},
W = function(e) {

    var t,
    n,
    a = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.request;
    (b.includes(null  ==  a ? void 0 : a.type)  ||  (null  ==  a  ||  null   == =  (n = a._subRequests)  ||  void 0   == =  n ? void 0 : n.find((function(e) {

        return b.includes(null  ==  e ? void 0 : e.type)
    }))))  &&  X()
},
K = (0, d.useRef)(null),
Y = (0, d.useRef)(null),
X = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "part";
    if ("realtime"  ! ==   t  ||  O) {

        clearTimeout(K.current),
        E(!1),
        M(!0);
        var n = setTimeout((function() {

            var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.BomService);
            Y.current = n;
            var a = "all"   == =  e ? {

                noJointRet: !0,
                belongTypes: ["enterprise"]
            } : {

            noJointRet: !0,
            hardload: !1,
            belongTypes: ["enterprise"]
        };
    t.processBom2(a).then(function() {

        var t = (0, u.default)(r.default.mark((function t(a) {

            return r.default.wrap((function(t) {

                for (;;) switch (t.prev = t.next) {

                    case 0:
                    if (n   == =  Y.current) {

                        t.next = 1;
                        break
                    }
                return t.abrupt("return", Promise.resolve());
                case 1:
                return t.next = 2, J(e, a);
                case 2:
                return t.abrupt("return", t.sent);
                case 3:
                case "end":
                return t.stop()
            }
    }), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}()).then((function(e) {

if (n   == =  Y.current) {

    var t = re(e);
    i(v(v({
    }, t), {
}, {

symbol: null  ==  O ? void 0 : O.unit
}))
}
})).finally((function() {

M(!1)
}))
}), 100)
}
},
Z = (0, d.useRef)(0),
J = function() {

    var e = (0, u.default)(r.default.mark((function e(t, n) {

        var a, o, i, s, l;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return a = $(n), o = a.ids, i = a.all, s = a.hardload, e.next = 1, ee(o);
                case 1:
                return l = ae(i), "all"   == =  t ? Z.current = ae(s) : l  +=  Z.current, e.abrupt("return", l);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})));
return function(t, n) {

    return e.apply(this, arguments)
}
}(),
$ = function(e) {

    var t = e.config,
    n = e.contentInfo,
    a = [],
    r = [];
    return t.map((function(e) {

        return n[e.id].map((function(e) {

            a.push(e.seekId), r.push(e)
        }))
})),
{

    ids: a,
    all: r,
    hardload: n.hardload
}
},
Q = (0, d.useRef)(new Map),
ee = function(e) {

    var t,
    n,
    a,
    r,
    o = (t = e, n = (0, s.default)(Q.current.keys()), a = new Set(t), r = new Set(n), (0, s.default)(a).filter((function(e) {

        return !r.has(e)
    })));
return 0   == =  o.length ? Promise.resolve() : te(o).then((function(e) {

    o.forEach((function(t) {

        var n;
        Q.current.set(t, (null   == =  (n = e.find((function(e) {

            return e.modelId   == =  t
        })))  ||  void 0   == =  n ? void 0 : n.price)  ||  0)
}))
}))
},
te = function(e) {

    var t = [null  ==  O ? void 0 : O.unitDesc,
        null  ==  O ? void 0 : O.unit].filter(Boolean),
    n = t.length > 0 ? t.join(" ") : void 0;
    return NWTK.mtop.Search.getShopProductList({

        data: {

            modelIdList: e,
            priceUnit: n
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret  &&  e.ret[0]  &&  e.ret[0].includes("SUCCESS")  &&  t ? t.result  ||  [] : Promise.reject(e)
})).catch((function(e) {

return Promise.reject(e)
}))
},
ne = function(e) {

    return e / .092903
},
ae = function(e) {

    return e.reduce((function(e, t) {

        var n = function(e) {

            if (!e) return 0;
            var t = e.count;
            if (e.regionArea  &&  (t = e.regionArea), [HSCore.Util.Unit.LengthUnitTypeEnum.foot, HSCore.Util.Unit.LengthUnitTypeEnum.inch].includes(HSApp.App.getApp().floorplan.displayLengthUnit)) {

                switch (e.unitTypeStr) {

                    case "area":
                    t = ne(t);
                    break;
                    case "length":
                    t  /=  .3048
                }
            e.regionArea  &&  (t = ne(e.regionArea))
        }
    return t
}(t);
return e + parseFloat(Q.current.get(t.seekId)) * n.toFixed(2)
}), 0)
},
re = function(e) {

    var t = "",
    n = e,
    a = "";
    return e  >=  1e5  &&  (n  /=  1e3, t = "K"),
    e  >=  1e6  &&  (n  /=  1e3, t = "M"),
    e  >=  1e9  &&  (n  /=  1e3, t = "B"),
    a = n.toFixed(2),
    e < 1e5  &&  e > 1e3  &&  (a = parseFloat(a).toLocaleString("en-US", {

        minimumFractionDigits: 2
    })),
{

    num: a,
    unit: t
}
},
oe = ResourceManager.getString("total_price_tooltip").split("{
    icon
}"),
ie = (0, d.useState)(!1),
se = (0, c.default)(ie, 2),
le = se[0],
ue = se[1];
return React.createElement(p.Tooltip, {

    title: React.createElement(React.Fragment, null, null  ==  oe ? void 0 : oe[0], React.createElement(f.IconfontView, {

        showType: "hs_line_gengxin",
        customStyle: {

            fontSize: "16px",
            color: "white"
        },
    customClass: "price-bar-tip-icon"
}), null  ==  oe ? void 0 : oe[1]),
overlayInnerStyle: {

    background: "rgba(0, 0, 0, 0.9)",
    borderRadius: "4px",
    fontSize: "12px",
    lineHeight: "16px",
    padding: "8px"
},
placement: "bottom",
visible: R
}, React.createElement("div", {

className: "price-bar-container"
}, L.length > 0  &&  React.createElement("div", {

className: "change-currency",
onMouseEnter: function() {

    ue(!0)
},
onMouseLeave: function() {

    ue(!1)
}
}, React.createElement("div", {

className: "current-currency"
}, React.createElement("div", {

className: "currency-label"
}, null  ==  O ? void 0 : O.unitDesc), React.createElement(f.IconfontView, {

customClass: "jiantou",
showType: le ? "hs_xiao_danjiantou_shang" : "hs_xiao_danjiantou_xia",
customStyle: {

    fontSize: "10px",
    color: "#33353B"
},
hoverColor: "#33353B",
clickColor: "#33353B"
})), le  &&  React.createElement("div", {

className: "currency-list"
}, L.map((function(e) {

return React.createElement("div", {

    className: "option ".concat(e.unitDesc   == =  (null  ==  O ? void 0 : O.unitDesc) ? "current-currency" : ""),
    onClick: function() {

        return function(e) {

            F(e)
        }(e)
}
}, e.unitDesc)
})))), React.createElement("div", {

className: "price-bar",
onClick: function() {

    X("all")
},
onMouseEnter: function() {

    K.current = setTimeout((function() {

        E(!0)
    }), 1e3)
},
onMouseLeave: function() {

    clearTimeout(K.current), E(!1)
}
}, React.createElement("div", {

className: "price-container"
}, React.createElement("span", {

className: "dollar"
}, _  ||  "$"), React.createElement("span", {

className: "num-container"
}, null  ==  C ? void 0 : C[0], ".", React.createElement("span", {

className: h ? "" : "small"
}, null  ==  C ? void 0 : C[1]), h)), w ? React.createElement("div", {

className: "loading-img"
}, React.createElement("img", {

src: g.default
})) : React.createElement(f.IconfontView, {

showType: "hs_line_gengxin",
customStyle: {

    fontSize: "16px",
    color: "#396EFE"
}
}))))
};
t.PriceBar = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.order = void 0, this.order = 0
    }), [{

        key: "getRenderItem",
        value: function() {

            return React.createElement(_, null)
        }
}])
}()
}
