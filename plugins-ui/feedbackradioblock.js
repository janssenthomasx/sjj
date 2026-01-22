/**
 * Module: FeedbackRadioBlock
 * Original ID: 629147
 * Exports: FeedbackRadioBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackRadioBlock = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(746531),
d = n(500992);
n(984230);
var p = n(359464),
h = n(941681);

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
t.FeedbackRadioBlock = function(e) {

    function t(e) {

        var n,
        i;
        return (0, o.default)(this, t),
        (i = f(this, t, [e])).state = {

            checkedValue: e.defaultValue  ||  (null   == =  (n = e.data)  ||  void 0   == =  n  ||  null   == =  (n = n[0])  ||  void 0   == =  n ? void 0 : n.value)
        },
    i.onValueChange = i.onValueChange.bind(i),
    i
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getValue",
        value: function() {

            return this.state.checkedValue
        }
}, {

key: "isEmpty",
value: function() {

    return !!this.props.required  &&  0   == =  this.getValue().length
}
}, {

key: "onValueChange",
value: function(e) {

    this.setState({

        checkedValue: e
    })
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

        className: "feedback-radio-block ".concat(this.context, " ").concat(o.length  <=  4 ? "feedback-radio-inline" : "")
    }, c.default.createElement(p.FeedbackBlockLabel, {

    label: t,
    required: i
}), c.default.createElement("div", {

className: "feedback-radio-block-radiogroup"
}, c.default.createElement(d.RadioGroup, {

value: this.state.checkedValue,
onChange: this.onValueChange
}, o.map((function(e) {

return c.default.createElement(d.Radio, {

    value: e.value
}, c.default.createElement(d.SmartText, null, e.label))
}))))))
}
}])
}(h.FeedbackBlock)
}
