/**
 * Module: FeedbackReplyContent
 * Original ID: 356822
 * Exports: FeedbackReplyContent
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackReplyContent = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(59063),
d = n(439679);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
n(110652),
(t.FeedbackReplyContent = function(e) {

    function t(e) {

        return (0, o.default)(this, t), p(this, t, [e])
    }
return (0, l.default)(t, e), (0, a.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props,
            t = e.images,
            n = e.date,
            i = e.content,
            o = e.onShowCarouselModal,
            a = e.title;
            return c.default.createElement("div", {

                className: "feedback-list-row-reply ".concat(this.context)
            }, c.default.createElement("div", null, c.default.createElement("div", {

            className: "feedback-list-row-reply-header"
        }, c.default.createElement("span", {

        className: "feedback-list-row-reply-title"
    }, a), c.default.createElement("span", {

    className: "feedback-list-divider"
}), c.default.createElement("span", {

className: "feedback-list-row-reply-time"
}, (0, d.getTime)(n))), c.default.createElement("div", {

className: "feedback-list-row-reply-content"
}, i)), t  &&  t.length > 0  &&  c.default.createElement("div", {

className: "feedback-list-row-reply-images"
}, t.map((function(e, n) {

return n < 3 ? c.default.createElement("div", {

    className: "feedback-list-row-reply-image",
    onClick: function() {

        return o(t)
    }
}, c.default.createElement("img", {

src: e
}), 2   == =  n  &&  t.length > 3  &&  c.default.createElement("div", {

className: "feedback-list-row-reply-image-mask"
}, c.default.createElement("span", {

className: "feedback-list-row-reply-image-mask-count"
}, t.length - 2), c.default.createElement("span", {

className: "feedback-list-row-reply-image-mask-tip"
}, "更多"))) : null
}))))
}
}])
}(c.default.Component)).contextType = u.ThemeContext
}
