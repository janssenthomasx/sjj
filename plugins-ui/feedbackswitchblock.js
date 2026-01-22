/**
 * Module: FeedbackSwitchBlock
 * Original ID: 97502
 * Exports: FeedbackSwitchBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackSwitchBlock = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(941681),
d = n(359464),
p = n(746531),
h = n(500992);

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
n(497590);
t.FeedbackSwitchBlock = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t, [e])).state = {

            checked: !1
        },
    n.handleSwitchChange = n.handleSwitchChange.bind(n),
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getValue",
        value: function() {

            return this.state.checked
        }
}, {

key: "isEmpty",
value: function() {

    return !!this.props.required  &&  void 0   == =  this.state.checked
}
}, {

key: "handleSwitchChange",
value: function(e) {

    this.setState({

        checked: e
    })
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.label,
    n = e.required,
    i = e.data,
    o = this.state.checked;
    return c.default.createElement(p.FeedbackBlockWrapper, null, c.default.createElement("div", {

        className: "feedback-switch-block ".concat(this.context)
    }, c.default.createElement(d.FeedbackBlockLabel, {

    label: t,
    required: n
}), c.default.createElement(h.CheckBox, {

disabled: i.disabled,
checked: o,
onChange: this.handleSwitchChange
}, i.text)))
}
}])
}(u.FeedbackBlock)
}
