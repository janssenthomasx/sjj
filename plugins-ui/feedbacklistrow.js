/**
 * Module: FeedbackListRow
 * Original ID: 683301
 * Exports: FeedbackListRow
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackListRow = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(500992),
d = n(538639),
p = i(n(166861));
n(940866);
var h = n(356822),
f = n(59063);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}(t.FeedbackListRow = function(e) {

function t(e) {

    var n;
    return (0, o.default)(this, t), (n = g(this, t, [e])).replyCarousel = void 0, n.state = {

        replyIndex: 0,
        currentCarouselIndex: 0
    }, n
}
return (0, l.default)(t, e), (0, a.default)(t, [{

        key: "handleReplyChange",
        value: function(e) {

            var t, n = this.state.currentCarouselIndex,
            i = this.props.data.reply  ||  [];
            if ("prev"   == =  e  &&  0  ! ==   n) null   == =  (t = this.replyCarousel)  ||  void 0   == =  t  ||  t.prev();
            else if ("next"   == =  e  &&  n  ! ==   i.length - 1) {

                var o;
                null   == =  (o = this.replyCarousel)  ||  void 0   == =  o  ||  o.next()
            }
    }
}, {

key: "afterChange",
value: function(e) {

    this.setState({

        currentCarouselIndex: e
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = (t.replyIndex, t.currentCarouselIndex),
    i = this.props,
    o = i.columns,
    a = i.data,
    r = i.extended,
    s = i.onShowCarousel,
    l = a.reply,
    f = void 0   == =  l ? [] : l,
    g = a.createTime,
    m = a.content,
    v = a.extraData,
    y = void 0   == =  v ? {
    } : v,
b = f.length - 1;
return c.default.createElement("div", {

    className: "feedback-list-row ".concat(this.context, " ").concat(r ? "feedback-list-row-extended" : "")
}, c.default.createElement("div", {

className: "feedback-list-row-container"
}, o.map((function(e) {

return c.default.createElement("span", {

    key: "".concat(a.ID, "-").concat(e.key),
    className: "feedback-list-row-item",
    style: e.width ? {

        width: e.width,
        flexGrow: 0,
        flexShrink: 0
    } : {
}
}, e.render ? e.render(a[e.dataIndex], (e.extraIndex  ||  []).map((function(e) {

return a[e]
}))) : a[e.dataIndex])
}))), c.default.createElement("div", {

className: "feedback-list-extended-row"
}, c.default.createElement("div", {

className: "feedback-list-extended-row-content"
}, c.default.createElement(c.default.Fragment, null, c.default.createElement("div", {

className: "feedback-list-row-reply-container"
}, f.length > 1  &&  c.default.createElement(c.default.Fragment, null, c.default.createElement("div", {

className: (0, p.default)({

    "feedback-list-row-reply-btn": !0,
    "feedback-list-row-reply-btn--disabled": 0   == =  n,
    "feedback-list-row-reply-prev": !0
}),
onClick: this.handleReplyChange.bind(this, "prev")
}, c.default.createElement(u.Icons, {

type: "hs_xiao_danjiantou_zuo"
})), c.default.createElement("div", {

className: (0, p.default)({

    "feedback-list-row-reply-btn": !0,
    "feedback-list-row-reply-btn--disabled": n   == =  b,
    "feedback-list-row-reply-next": !0
}),
onClick: this.handleReplyChange.bind(this, "next")
}, c.default.createElement(u.Icons, {

type: "hs_xiao_danjiantou_you"
}))), c.default.createElement(d.Carousel, {

dots: {

    className: "feedback-reply-list-dots"
},
ref: function(t) {

    return e.replyCarousel = t
},
afterChange: this.afterChange.bind(this)
}, f.map((function(e) {

return c.default.createElement("div", {

    key: e.id,
    className: "feedback-list-row-reply-item"
}, c.default.createElement(h.FeedbackReplyContent, {

title: ResourceManager.getString("plugin_feedback_reply_title"),
date: e.replyDate,
images: e.replyImage,
content: e.replyContent,
onShowCarouselModal: s
}))
}))))), c.default.createElement("div", {

className: "feedback-list-row-desc-container"
}, c.default.createElement(h.FeedbackReplyContent, {

title: ResourceManager.getString("plugin_feedback_describe"),
date: g,
images: y.image,
content: m,
onShowCarouselModal: s
})))))
}
}])
}(c.default.Component)).contextType = f.ThemeContext
}
