/**
 * Module: HomePage
 * Original ID: 585362
 * Exports: HomePage
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HomePage = void 0;
var a = o(n(796219)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(332541)),
d = o(n(592136)),
p = o(n(751224)),
g = n(304883),
m = o(n(195013)),
h = n(500992),
f = o(n(398036)),
v = o(n(873727)),
y = o(n(934836)),
b = o(n(426158)),
_ = o(n(673813)),
S = n(208991),
w = o(n(865516)),
C = n(806794),
k = n(197533);
n(640264);
var x = n(94184),
P = ["labels",
    "defaultModule"];

function E(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, T() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function T() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (T = function() {

    return !!e
})()
}

function M() {

    return A.apply(this, arguments)
}

function A() {

    return (A = (0, p.default)(a.default.mark((function e() {

        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.abrupt("return", (0, S.queryArticleByPeriod)({

                    offset: 0,
                    limit: 5
                }).then((function(e) {

                var t = e.items;
                if (null  !=  t  &&  t.length) {

                    var n = t[0].period,
                    o = t.reduce((function(e, t) {

                        return t.period   == =  n  &&  e.push(t), e
                    }), []);
                return {

                    period: n,
                    articles: o
                }
        }
})));
case 1:
case "end":
return e.stop()
}
}), e)
})))).apply(this, arguments)
}

function R(e) {

    var t = e.labels,
    n = e.defaultModule,
    o = (0, d.default)(e, P),
    a = React.useMemo((function() {

        return t ? t.map((function(e) {

            return {

                label: e.labelName,
                value: e.labelCode
            }
    })) : []
}), [t]),
i = React.useMemo((function() {

    return React.createElement(h.Icons, {

        type: "hs_xian_leimuming",
        className: "leimuming-icon"
    })
}), []);
return React.createElement(b.default, (0, u.default)({

    value: n,
    icon: i,
    options: a
}, o))
}
var H = t.HomePage = function(e) {

    function t(e) {

        var n,
        o;
        (0, i.default)(this, t),
        (o = E(this, t, [e])).selectRef = void 0,
        o.selectRect = void 0,
        o.LabelSelectNode = void 0,
        o.container = void 0,
        o.jumpToDesignCurose = function() {

            var e = HSApp.Util.Url.getQueryStrings(),
            t = HSApp.PartnerConfig.EZHOME_HELP_CENTER_VIDEOS,
            n = HSApp.PartnerConfig.IPASSPORT_PAGE_URL,
            o = t;
            "ea"   == =  HSApp.Config.VERSION  &&  n  &&  e.env  &&  (o = "".concat(n, "?domain=").concat(e.env, "&uri=").concat(encodeURIComponent(t))),
            t  &&  window.open(o, "_blank", "noopener=yes, noreferrer=yes")
        };
    var a = ResourceManager.getString("plugin_teaching_ability_title");
    return o.state = {

        topLeftNode: React.createElement(C.ThemeContext.Consumer, null, (function(e) {

            return React.createElement("div", {

                className: "teaching-homepage-top-title ".concat(e)
            }, a)
    })),
loading: !1,
selectLabel: (null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n ? void 0 : n.module)  ||  "default",
hiddenPeriod: !0,
pageCurrent: 1,
articlesTotal: 0,
pageSize: x.PageSize,
showTopSelect: !1,
showContentSelect: !1
},
o.toSearch = o.toSearch.bind(o),
o.toPeriod = o.toPeriod.bind(o),
o.onSelectModuleChange = o.onSelectModuleChange.bind(o),
o.paginationChange = o.paginationChange.bind(o),
o.onContentScrollDown = o.onContentScrollDown.bind(o),
o.onContentScrollUp = o.onContentScrollUp.bind(o),
o.selectRef = React.createRef(),
o
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e;
            this.init({

                selectLabelCode: (null   == =  (e = this.props)  ||  void 0   == =  e  ||  null   == =  (e = e.data)  ||  void 0   == =  e ? void 0 : e.module)  ||  "default"
            })
    }
}, {

key: "init",
value: (o = (0, p.default)(a.default.mark((function e(t) {

    var n, o, i, r, l, s, c, u, d = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = t.selectLabelCode, this.setState({

                loading: !0
            }), e.prev = 1, o = this.state, i = o.pageCurrent, r = o.pageSize, e.next = 2, (0, S.queryLabelList)();
        case 2:
        return l = e.sent, s = l.find((function(e) {

            return e.labelCode   == =  n
        }))  ||  l.find((function(e) {

        return "default"   == =  e.labelCode
    }))  ||  l[0], e.next = 3, this.getLabelArticles(s.labelId, i, r);
case 3:
if (c = e.sent, "default"  ! ==   s.labelCode) {

    e.next = 5;
    break
}
return e.next = 4, M();
case 4:
u = e.sent;
case 5:
this.setState({

    period: u,
    articlesTotal: c.total,
    labelArticles: c.items,
    labels: l,
    defaultSelectLabel: s.labelCode,
    selectLabel: s.labelCode,
    hiddenPeriod: "default"  ! ==   s.labelCode,
    loading: !1
}, (function() {

d.computerSelectLocation()
})), e.next = 7;
break;
case 6:
e.prev = 6, e.catch(1), LiveHint.show(ResourceManager.getString("plugin_teaching_ability_query_error"), 3e3, null, {

    status: LiveHint.statusEnum.warning
}), this.setState({

loading: !1
});
case 7:
case "end":
return e.stop()
}
}), e, this, [
[1, 6]
])
}))), function(e) {

return o.apply(this, arguments)
})
}, {

key: "getLabelArticles",
value: function(e, t, n) {

    return (0, S.queryArticleByLabel)({

        labelId: e,
        offset: t,
        limit: n
    })
}
}, {

key: "toSearch",
value: function() {

    var e, t = this;
    if (!this.state.loading) {

        var n = null   == =  (e = this.state.labels)  ||  void 0   == =  e  ||  null   == =  (e = e.find((function(e) {

            return e.labelCode   == =  t.state.selectLabel
        })))  ||  void 0   == =  e ? void 0 : e.labelId;
    this.props.push({

        Page: v.default,
        data: {

            labelId: n
        }
})
}
}
}, {

key: "toPeriod",
value: function() {

    this.props.push({

        Page: w.default,
        data: {

            data: this.props.data
        }
})
}
}, {

key: "computerSelectLocation",
value: function() {

    var e, t, n = this.state,
    o = n.pageCurrent,
    a = n.defaultSelectLabel;
    if (o > 1) this.setState({

        showTopSelect: !0,
        showContentSelect: !1
    });
else if ("default"   == =  a) {

    var i = this.container;
    i  &&  this.selectRef.current  &&  i.scrollTop > (null   == =  (e = this.selectRef.current)  ||  void 0   == =  e ? void 0 : e.offsetTop) + (null   == =  (t = this.selectRef.current)  ||  void 0   == =  t ? void 0 : t.offsetHeight) ? this.setState({

        showTopSelect: !0,
        showContentSelect: !0
    }) : this.setState({

    showTopSelect: !1,
    showContentSelect: !0
})
} else this.setState({

showTopSelect: !0,
showContentSelect: !1
})
}
}, {

key: "onSelectModuleChange",
value: (n = (0, p.default)(a.default.mark((function e(t) {

    var n, o, i, r, l, s, c = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this.setState({

                loading: !0
            }), o = this.state, i = o.pageSize, r = o.labels, l = o.period, s = null  ==  r  ||  null   == =  (n = r.find((function(e) {

            return e.labelCode   == =  t
        })))  ||  void 0   == =  n ? void 0 : n.labelId) {

        e.next = 1;
        break
    }
return this.setState({

    loading: !1
}), e.abrupt("return");
case 1:
if ("default"  ! ==   t  ||  l) {

    e.next = 3;
    break
}
return e.next = 2, M();
case 2:
l = e.sent;
case 3:
this.getLabelArticles(s, 1, i).then((function(e) {

    c.setState({

        period: l,
        selectLabel: t,
        pageCurrent: 1,
        articlesTotal: e.total,
        labelArticles: e.items
    }, (function() {

    c.computerSelectLocation()
}))
})).finally((function() {

c.setState({

    loading: !1
})
}));
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "paginationChange",
value: function(e) {

    var t, n = this;
    this.setState({

        loading: !0
    });
var o = this.state,
a = o.selectLabel,
i = o.pageSize,
r = o.labels,
l = null  ==  r  ||  null   == =  (t = r.find((function(e) {

    return e.labelCode   == =  a
})))  ||  void 0   == =  t ? void 0 : t.labelId;
l ? this.getLabelArticles(l, e, i).then((function(t) {

    n.setState({

        hiddenPeriod: 1  ! ==   e,
        pageCurrent: e,
        articlesTotal: t.total,
        labelArticles: t.items
    }, (function() {

    n.computerSelectLocation()
}))
})).finally((function() {

n.setState({

    loading: !1
})
})) : this.setState({

loading: !1
})
}
}, {

key: "onContentScrollDown",
value: function(e) {

    this.container = e, this.computerSelectLocation()
}
}, {

key: "onContentScrollUp",
value: function(e) {

    this.container = e, this.computerSelectLocation()
}
}, {

key: "render",
value: function() {

    var e, t = this.props,
    n = this.state,
    o = n.topLeftNode,
    a = n.loading,
    i = n.selectLabel,
    r = n.period,
    l = n.labels,
    s = n.labelArticles,
    c = n.pageCurrent,
    d = n.pageSize,
    p = n.hiddenPeriod,
    g = n.articlesTotal,
    h = n.defaultSelectLabel,
    v = n.showTopSelect,
    b = n.showContentSelect,
    S = null   == =  (e = this.props)  ||  void 0   == =  e  ||  null   == =  (e = e.data)  ||  void 0   == =  e ? void 0 : e.userGuide,
    w = !0;
    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide)  ||  (w = !1);
    var C = React.createElement(R, {

        defaultModule: i,
        labels: l,
        style: {

            width: "fp"   == =  HSApp.Config.TENANT ? "100%" : 154,
            height: 32
        },
    onChange: this.onSelectModuleChange
}),
x = React.createElement("div", {

    className: "home-page-top-left"
}, !v  &&  o, React.createElement("div", {

className: "top-select ".concat(v ? "" : "top-select-hidden"),
style: {

    marginLeft: 8
}
}, C)),
P = "default"   == =  h  &&  React.createElement("div", {

    ref: this.selectRef,
    className: "select-container ".concat(b ? "" : "select-container-hidden")
}, C),
E = React.createElement(f.default, {

    left: x,
    close: t.close,
    searchBtnClick: this.toSearch,
    curoseBtnClick: this.jumpToDesignCurose
});
return React.createElement(m.default, {

    top: E,
    loading: a,
    showPagination: 0  ! ==   g,
    onContentScrollDown: this.onContentScrollDown,
    onContentScrollUp: this.onContentScrollUp,
    paginationProps: {

        pageSize: d,
        current: c,
        total: g,
        onChange: this.paginationChange
    }
}, React.createElement("div", {

className: "home-page-wrapper"
}, w  &&  React.createElement(k.UserGuide, {

className: "home-page-wrapper-userguide",
userGuideCallback: null  ==  S ? void 0 : S.userGuideCallback
}), React.createElement("div", {

className: "period-wrapper ".concat(p ? "hidden-period-wrapper" : "", " ").concat(this.context, " ")
}, "default"   == =  h  &&  React.createElement(y.default, {

period: (null  ==  r ? void 0 : r.period)  ||  "",
articles: (null  ==  r ? void 0 : r.articles)  ||  [],
isNew: !0,
showMore: !0,
onMoreClick: this.toPeriod,
from: {

    id: (null  ==  r ? void 0 : r.period)  ||  "",
    name: (null  ==  r ? void 0 : r.period)  ||  ""
}
})), P, React.createElement("div", null, s  &&  s.map((function(e) {

return React.createElement(_.default, (0, u.default)({

    from: {

        id: "plugin.tutorial.home.module.article",
        name: "首页模块"
    },
key: e.id
}, e))
})))))
}
}]);
var n,
o
}(g.Component);
H.pageInfo = {

    name: "HomePage",
    text: "首页"
},
H.contextType = C.ThemeContext
}
