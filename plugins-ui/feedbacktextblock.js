/**
 * Module: FeedbackTextBlock
 * Original ID: 283199
 * Exports: FeedbackTextBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackTextBlock = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(941681),
d = n(359464),
p = n(746531);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
n(652722);
t.FeedbackTextBlock = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        h(this, t, [e])
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getValue",
        value: function() {

            return this.props.data.value
        }
}, {

key: "isEmpty",
value: function() {

    var e;
    return !!this.props.required  &&  0   == =  (null   == =  (e = this.getValue())  ||  void 0   == =  e ? void 0 : e.length)
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.label,
    n = e.required,
    i = e.data;
    return c.default.createElement(p.FeedbackBlockWrapper, null, c.default.createElement("div", {

        className: "feedback-text-block ".concat(this.context)
    }, c.default.createElement(d.FeedbackBlockLabel, {

    label: t,
    required: n
}), c.default.createElement("span", {

className: "feedback-text-block-content"
}, i.text)))
}
}])
}(u.FeedbackBlock)
}
