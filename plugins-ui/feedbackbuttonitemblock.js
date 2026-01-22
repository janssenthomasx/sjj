/**
 * Module: FeedbackButtonItemBlock
 * Original ID: 543358
 * Exports: FeedbackButtonItemBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackButtonItemBlock = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(746531);
n(178452);
var d = n(359464),
p = n(941681),
h = i(n(367796));

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.FeedbackButtonItemBlock = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t, [e])).state = {

            value: {
            }
    },
n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getValue",
        value: function() {

            return this.state.value
        }
}, {

key: "setValue",
value: function(e) {

    this.setState({

        value: e
    })
}
}, {

key: "isEmpty",
value: function() {

    return !1
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.label,
    n = e.required,
    i = void 0  ! ==   n  &&  n,
    o = e.data;
    return c.default.createElement(u.FeedbackBlockWrapper, null, c.default.createElement("div", {

        className: "feedback-buttonItem-block ".concat(this.context)
    }, c.default.createElement(d.FeedbackBlockLabel, {

    label: t,
    required: i
}), c.default.createElement("span", {

className: "feedback-buttonItem-block-buttonItemgroup"
}, c.default.createElement(h.default, {

data: o,
theme: this.context,
setValue: this.setValue.bind(this)
}))))
}
}])
}(p.FeedbackBlock)
}
