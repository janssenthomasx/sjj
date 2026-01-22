/**
 * Module: FeedbackCheckboxBlock
 * Original ID: 413781
 * Exports: FeedbackCheckboxBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackCheckboxBlock = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(359464),
d = n(746531),
p = n(500992);
n(744866);
var h = n(941681);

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
t.FeedbackCheckboxBlock = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t, [e])).state = {

            checkedValues: []
        },
    n.onValueChange = n.onValueChange.bind(n),
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getValue",
        value: function() {

            return this.state.checkedValues
        }
}, {

key: "isEmpty",
value: function() {

    return !!this.props.required  &&  0   == =  this.getValue().length
}
}, {

key: "onValueChange",
value: function(e) {

    var t = this.props.maxLen;
    t  &&  e.length > t  ||  this.setState({

        checkedValues: e
    })
}
}, {

key: "render",
value: function() {

    var e, t = this.props,
    n = t.label,
    i = t.required,
    o = t.data,
    a = t.maxLen,
    r = a  &&  (null   == =  (e = ResourceManager.getString("plugin_feedback_max_check"))  ||  void 0   == =  e ? void 0 : e.replace("%max%", null  ==  a ? void 0 : a.toString()));
    return c.default.createElement(d.FeedbackBlockWrapper, null, c.default.createElement("div", {

        className: "feedback-checkbox-block ".concat(this.context)
    }, c.default.createElement(u.FeedbackBlockLabel, {

    label: n,
    required: i
}, a  &&  c.default.createElement("span", null, r)), c.default.createElement("div", {

className: "feedback-checkbox-block-checkboxgroup"
}, c.default.createElement(p.CheckBoxGroup, {

value: this.state.checkedValues,
onChange: this.onValueChange
}, o.map((function(e) {

return c.default.createElement(p.CheckBox, {

    value: e.value
}, e.label)
}))))))
}
}])
}(h.FeedbackBlock)
}
