/**
 * Module: ArticleItem
 * Original ID: 673813
 * Exports: ArticleItem
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ArticleItem = f,
Object.defineProperty(t, "TagType", {

    enumerable: !0,
    get: function() {

        return r.TagType
    }
}),
t.signalArticleViewOpen = t.default = void 0;
var a = o(n(332541)),
i = o(n(797560));
n(51733);
var r = n(573714),
l = n(380377),
s = o(n(103923)),
c = n(806794),
u = n(265612);

function d(e, t) {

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

function p(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? d(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : d(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function g(e) {

    var t = e.keywords,
    n = e.keys;
    if (!t) return null;
    var o = React.useMemo((function() {

        return t.map((function(e) {

            return {

                _html: "#" + m({

                    keys: n,
                    text: e
                })
        }
}))
}), [t, n]);
return React.createElement("div", {

    className: "key-word-wrapper"
}, o.map((function(e) {

return React.createElement("span", {

    className: "key-word",
    dangerouslySetInnerHTML: {

        __html: e._html
    }
})
})))
}

function m(e) {

    var t,
    n = e.keys,
    o = e.text;
    return null  ==  n  ||  null   == =  (t = n.forEach)  ||  void 0   == =  t  ||  t.call(n, (function(e) {

        if (!"em".includes(e)) {

            var t = new RegExp("((?<!<em>)".concat(e, ")"), "ig");
            o = o.replace(t, "<em>$1</em>")
        }
})),
o
}

function h(e) {

    var t = e.name,
    n = e.color;
    return React.createElement("div", {

        style: {

            color: n
        },
    className: "tag-span"
}, t)
}

function f(e) {

    var t = e.tag,
    n = e.articleTitle,
    o = e.keywords,
    a = e.keys,
    i = e.onClick,
    r = React.useMemo((function() {

        var e, n;
        if ("string"  ==  typeof t) try {

            n = JSON.parse(t)
        } catch (e) {

        n = void 0
    } else null  !=  t  &&  t.type  &&  (n = t);
if (null  ! ==   (e = n)  &&  void 0  ! ==   e  &&  e.type) return n
}), [t]),
l = React.useMemo((function() {

    return m({

        keys: a,
        text: n
    })
}), [n, a]),
s = (0, c.useTheme)();
return React.createElement("div", {

    onClick: i,
    className: "item-wrapper ".concat(s)
}, React.createElement("span", {

className: "dian"
}, "•"), React.createElement("div", {

className: "content"
}, React.createElement("div", {

className: "title"
}, r  &&  React.createElement(h, r), r  &&  React.createElement("span", null, "｜"), React.createElement("span", {

className: "title-content",
dangerouslySetInnerHTML: {

    __html: l
}
})), React.createElement(g, {

keywords: o,
keys: a
})))
}
var v = t.signalArticleViewOpen = new u.Signal;
t.default = (0, l.WithViewProps)((function(e) {

    return React.createElement(f, (0, a.default)({
    }, e, {

    onClick: function() {

        v.dispatch(p(p({
        }, e), {
    }, {

    from: e.from
}));
var t = "fp"   == =  HSApp.Config.TENANT ? HSApp.Util.Url.addParams(e.articleUrl, {

    source: "3d"
}) : e.articleUrl;
e.push({

    Page: s.default,
    data: {

        url: t,
        title: e.articleTitle
    }
})
}
}))
}))
}
