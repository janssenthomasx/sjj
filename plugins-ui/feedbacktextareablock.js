/**
 * Module: FeedbackTextareaBlock
 * Original ID: 689176
 * Exports: FeedbackTextareaBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackTextareaBlock = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(746531),
d = n(500992);
n(806438);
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
t.FeedbackTextareaBlock = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        n = f(this, t, [e]);
        var i = e.data;
        return n.state = {

            value: (null  ==  i ? void 0 : i.content)  ||  ""
        },
    n.onValueChange = n.onValueChange.bind(n),
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getValue",
        value: function() {

            return this.state.value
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

        value: e.target.value
    })
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.label,
    n = e.required,
    i = "".concat(ResourceManager.getString("plugin_feedback_placeholder"), " ").concat(t);
    return c.default.createElement(u.FeedbackBlockWrapper, null, c.default.createElement("div", {

        className: "feedback-textare-block ".concat(this.context)
    }, c.default.createElement(p.FeedbackBlockLabel, {

    label: t,
    required: n
}), c.default.createElement(d.Input.TextArea, {

value: this.state.value,
placeholder: i,
onChange: this.onValueChange,
showCount: !1
})))
}
}])
}(h.FeedbackBlock)
}
