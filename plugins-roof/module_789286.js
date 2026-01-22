/**
 * Module: module_789286
 * Original ID: 789286
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(796219)),
o = a(n(797560)),
i = a(n(751224)),
s = a(n(684190)),
l = a(n(999944)),
u = a(n(126007)),
c = a(n(474653)),
d = a(n(690294));
n(359899);
var p = a(n(395778)),
f = n(678797),
g = a(n(304883)),
h = a(n(276033)),
v = n(635589);

function m(e, t) {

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

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? m(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function S(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        (0, s.default)(this, t),
        (n = S(this, t, [e])).tipContainer = void 0;
        var a = e.data,
        r = a.infoData,
        o = a.needHideIcon,
        i = a.metadata;
        return n.state = {

            metadata: i,
            infoData: r,
            needHideIcon: o,
            hoverDetailsInfo: !1
        },
    n
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data;
            this.setState(t)
        }
}, {

key: "showDetailsPanel",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {

        msgType: void 0,
        msgPicture: void 0
    };
if ("tips"   == =  e.msgType) this.renderTips(e);
else this.renderDetailsPanel();
this.setState({

    hoverDetailsInfo: !0
})
}
}, {

key: "renderTips",
value: function(e) {

    var t = e.msgType,
    n = e.msgPicture;
    if ("tips"   == =  t) {

        if (!this.state.metadata) return;
        var a = HSApp.App.getApp().layoutMgr.getPosition("PropertyBar"),
        r = document.documentElement.offsetWidth;
        if (!a) return;
        var o = {

            right: r - a.left + 8 + "px",
            top: a.top + "px"
        };
    this.tipContainer  ||  (this.tipContainer = document.querySelector("#msg-wrapper")), this.tipContainer.style.right = o.right, this.tipContainer.style.top = o.top, this.tipContainer.style.position = "absolute", this.tipContainer.style.zIndex = 110, h.default.render(g.default.createElement("div", {

        className: "msg-picture"
    }, g.default.createElement("img", {

    src: n
})), this.tipContainer)
}
}
}, {

key: "hideDetailsPanel",
value: function() {

    if ("tips"   == =  (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {

        msgType: void 0
    }).msgType) this.tipContainer  &&  h.default.unmountComponentAtNode(this.tipContainer);
else p.default.hideLargeView();
this.setState({

    hoverDetailsInfo: !1
})
}
}, {

key: "isIhome",
value: function() {

    var e = HSApp.App.getApp().appParams.getParam("coupon");
    return !(!e  ||  "ysjj"  ! ==   e.alias)
}
}, {

key: "renderDetailsPanel",
value: (a = (0, i.default)(r.default.mark((function e() {

    var t, n, a, o, i, s, l, u, c, d, f, g, h, m, S, b = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = this.props, n = t.customizedLargeViewData, a = t.getCustomizedLargeViewData, e.next = 1, this.updateDataInMixpaint();
            case 1:
            if (this.state.metadata) {

                e.next = 2;
                break
            }
        return e.abrupt("return");
        case 2:
        o = HSApp.App.getApp().selectionManager.selected()[0], i = y(y({
        }, this.state.metadata), {
    }, {

    showfavorite: !0
}), n  &&  (i.customizedLargeViewData = n), a  &&  (i.getCustomizedLargeViewData = a), s = HSApp.App.getApp().layoutMgr, l = s.getPosition("PropertyBar"), u = l.top, c = l.left, d = document.documentElement.offsetWidth, f = {

top: u,
right: d - c + 8
}, o  &&  o instanceof v.HSCore.Model.Group  &&  (g = o.displayName)  &&  Object.assign(i, {

name: g
}), o.getProxyObject()  &&  10894  !=  i.packageId  &&  (h = o.getProxyObject().getName  &&  o.getProxyObject().getName(o))  &&  Object.assign(i, {

name: h
}), i.productType   == =  HSCatalog.ProductTypeEnum.Model ? (m = function(e) {

var t = HSApp.App.getApp();
e  &&  e.id  &&  t.catalogManager.getProductBySeekId(e.id).then((function(e) {

    var n = t.selectionManager.selected()[0],
    a = t.transManager,
    r = a.createRequest(HSFPConstants.RequestType.ReplaceProduct, [n, e, {

            isSmartReplace: !0
        }]),
o = a.commit(r);
t.selectionManager.select(o), b.setState({

    metadata: e
}, (function() {

b.showDetailsPanel()
}))
}))
}, p.default.showLargeView(i, f, !0, m)) : o instanceof v.HSCore.Model.Group ? (Object.assign(i, {

isGroup: !0
}), S = function() {

var e = HSApp.App.getApp().selectionManager.selected()[0];
HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MyGroup).uploadGroup(e)
}, p.default.showLargeView(i, f, !1, null, S)) : p.default.showLargeView(i, f, !1);
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "isMixDecorationEnv",
value: function() {

    return HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.MixPaint
}
}, {

key: "updateDataInMixpaint",
value: (n = (0, i.default)(r.default.mark((function e() {

    var t, n, a, o, i, s, l;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = HSApp.App.getApp(), !this.isMixDecorationEnv()  &&  t.cmdManager.current  &&  t.cmdManager.current.type   == =  HSFPConstants.CommandType.CustomizedTiles  &&  (a = HSApp.PaintPluginHelper.Kernel.CustomizedTilesPluginHandler, 0  ! ==   (o = a.ui.view.canvas.selector).selected.length  &&  (i = o.selected[0])  &&  i._pattern  &&  i._pattern.params  &&  (s = o.selected[0]._pattern.params.url, n = v.HSCore.Util.String.matchGUID(s))), !n) {

                e.next = 2;
                break
            }
        return e.next = 1, t.catalogManager.getProductBySeekId(n);
        case 1:
        l = e.sent, this.setState({

            metadata: l
        });
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.infoData,
    a = t.needHideIcon;
    return g.default.createElement("div", {

        className: "detail-card ".concat(this.props.data.className  ||  "")
    }, !a  &&  g.default.createElement("div", {

    className: "detail-info",
    onMouseEnter: function() {

        e.showDetailsPanel(n)
    },
onMouseLeave: function() {

    e.hideDetailsPanel(n)
}
}, g.default.createElement("div", {

className: "detail-icon"
}, g.default.createElement(f.Icons, {

type: "hs_mian_xiangqing"
}))))
}
}]);
var n,
a
}(g.default.Component)
}
