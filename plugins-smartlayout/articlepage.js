/**
 * Module: ArticlePage
 * Original ID: 103923
 * Exports: ArticlePage
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ArticlePage = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(195013)),
u = o(n(398036)),
d = o(n(955773));
n(198067);
var p,
g = n(806794);

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var f = t.ArticlePage = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = m(this, t, [e])).iframeRef = void 0,
        n.state = {

            loading: !0
        },
    n.onLoad = n.onLoad.bind(n),
    n.iframeRef = React.createRef(),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onLoad",
        value: function() {

            this.setState({

                loading: !1
            })
    }
}, {

key: "componentDidMount",
value: function() {

    var e = this;
    setTimeout((function() {

        e.onLoad()
    }), 3e3)
}
}, {

key: "render",
value: function() {

    var e, t, n = null   == =  (e = this.props)  ||  void 0   == =  e  ||  null   == =  (e = e.data)  ||  void 0   == =  e ? void 0 : e.url;
    n  &&  n.includes("www.yuque.com")  &&  (n = HSApp.Util.Url.addParams(n, {

        view: "doc_embed",
        from: "3d.shejijia.com"
    }));
var o = null   == =  (t = this.props.data)  ||  void 0   == =  t ? void 0 : t.title,
a = this.state.loading,
i = this.props.index > 0 ? React.createElement(d.default, {

    onClick: this.props.back,
    type: "hs_xian_fanhui"
}) : null,
r = React.createElement(u.default, {

    title: o,
    left: i,
    hiddenSearchBtn: !0,
    inSearch: !1,
    close: this.props.close
});
return React.createElement(c.default, {

    className: "article-page ".concat(this.context),
    top: r,
    loading: a,
    showPagination: !1
}, React.createElement("div", {

className: "article-iframe-wrapper"
}, React.createElement("iframe", {

ref: this.iframeRef,
className: "article-iframe",
src: n,
onError: this.onLoad,
onLoad: this.onLoad
})))
}
}])
}(React.Component);
p = f,
f.pageInfo = {

    name: "ArticlePage",
    text: "文章页面"
},
f.dragModel = function(e) {

    var t = e.fromPage;
    e.modalData;
    return t   == =  p ? null : {

        pageSize: {

            width: 500,
            height: 480,
            positionX: "right"
        },
    zoomable: {

        used: !0,
        borderWidth: 13,
        direction: ["right-bottom",
            "left-bottom"]
    }
}
},
f.contextType = g.ThemeContext;
var v = f;
t.default = v
}
