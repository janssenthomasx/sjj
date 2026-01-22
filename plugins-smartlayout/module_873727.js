/**
 * Module: module_873727
 * Original ID: 873727
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(332541)),
i = o(n(797560)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(690294)),
d = o(n(195013)),
p = o(n(398036)),
g = n(573714),
m = n(94184),
h = n(208991),
f = o(n(673813)),
v = o(n(137455));
n(831403);
var y = n(806794);

function b(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function _(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function S(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, w() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function w() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (w = function() {

    return !!e
})()
}
var C = t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = S(this, t, [e])).onPaginationChange = n.onPaginationChange.bind(n),
        n.onSearch = n.onSearch.bind(n),
        n.state = {

            loading: !1,
            keyword: "",
            articles: [],
            isNone: !1,
            paginationProps: {

                pageSize: m.PageSize,
                current: 1,
                total: 0,
                onChange: n.onPaginationChange
            }
    },
n
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "fetch",
        value: function(e, t) {

            var n, o = this,
            a = this.state.paginationProps.pageSize,
            i = void 0   == =  a ? m.PageSize : a;
            this.setState({

                loading: !0
            }), (0, h.queryArticleByKeyword)({

            offset: e,
            limit: i,
            keyword: t,
            labelId: null   == =  (n = this.props.data)  ||  void 0   == =  n ? void 0 : n.labelId
        }).then((function(n) {

        o.setState((function(o) {

            var a;
            return {

                paginationProps: _(_({
                }, o.paginationProps), {
            }, {

            current: e,
            total: n.total
        }),
    articles: n.items,
    keyword: t,
    isNone: !(null  !=  n  &&  null  ! ==   (a = n.items)  &&  void 0  ! ==   a  &&  a.length)
}
}))
})).finally((function() {

o.setState({

    loading: !1
})
})), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.TeachingAbility, "query_tutorial_event", {

query: encodeURIComponent(t)
})
}
}, {

key: "onPaginationChange",
value: function(e) {

    var t = this.state.keyword;
    this.fetch(e, t)
}
}, {

key: "onSearch",
value: function(e) {

    if (e  &&  !e.match(/^[ ]*$/)) {

        var t = this.state.paginationProps.current,
        n = void 0   == =  t ? 1 : t;
        this.fetch(n, e)
    } else this.setState((function(t) {

    return {

        isNone: !0,
        paginationProps: _(_({
        }, t.paginationProps), {
    }, {

    current: 1,
    total: 0
}),
articles: [],
keyword: e
}
}))
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.loading,
    n = e.paginationProps,
    o = e.articles,
    i = e.isNone,
    r = React.createElement(p.default, {

        left: this.props.backIcon,
        inSearch: !0,
        onSearch: this.onSearch,
        close: this.props.close
    });
return React.createElement(d.default, {

    top: r,
    loading: t,
    showPagination: 0  ! ==   n.total,
    paginationProps: n
}, null  ==  o ? void 0 : o.map((function(e) {

return React.createElement(f.default, (0, a.default)({
}, e, {

from: {

    id: "plugin.tutorial.search.article",
    name: "搜索"
}
}))
})), i  &&  React.createElement("div", {

className: "none-search-wrapper ".concat(this.context)
}, React.createElement("img", {

className: "none-search-icon",
width: 80,
height: 80,
src: v.default
}), React.createElement("span", {

className: "none-search-text"
}, ResourceManager.getString("plugin_teaching_ability_search_none"))))
}
}])
}(g.PageComponent);
C.pageInfo = {

    name: "SearchPage",
    text: "搜索页面"
},
C.contextType = y.ThemeContext
}
