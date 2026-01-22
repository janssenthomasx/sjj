/**
 * Module: module_554555
 * Original ID: 554555
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(551715));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var p = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t);
        var a = (n = d(this, t, [e])).props.labelParam;
        return n.state = {

            currentTip: a  &&  a.tips  &&  a.tips.length ? a.tips[0].data : "",
            step: 0,
            tips: a  &&  a.tips ? a.tips : [],
            command: a.command,
            labelButton: !(!a  ||  !a.labelButton)  &&  a.labelButton
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "cancelClick",
        value: function() {

            this.props.labelParam  &&  this.props.labelParam.onCancel  &&  this.props.labelParam.onCancel()
        }
}, {

key: "applyClick",
value: function() {

    this.props.labelParam  &&  this.props.labelParam.onApply  &&  this.props.labelParam.onApply()
}
}, {

key: "nextClick",
value: function() {

    this.props.labelParam  &&  this.props.labelParam.onNext  &&  this.props.labelParam.onNext();
    var e, t, n = this.state.step,
    a = document.getElementsByClassName("property-tips-header")[0];
    a  &&  (e = a.getElementsByTagName("span")[n])  &&  (e.className = e.className.replace("-active", "")), ++n  >=  this.state.tips.length ? this.applyClick() : (a  &&  (t = a.getElementsByTagName("span")[n])  &&  (t.className  +=  "-active"), this.setState({

        step: n
    }), this.setState({

    currentTip: this.state.tips[n].data
}))
}
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    var t = e.labelParam;
    this.setState({

        currentTip: t  &&  t.tips  &&  t.tips.length ? t.tips[0].data : "",
        step: 0,
        tips: t  &&  t.tips ? t.tips : [],
        command: t.command,
        labelButton: !(!t  ||  !t.labelButton)  &&  t.labelButton
    })
}
}, {

key: "createLabelButton",
value: function() {

    var e = this,
    t = this.props.labelParam  &&  this.props.labelParam.tips  &&  this.props.labelParam.tips.length > 1 ? React.createElement("span", {

        className: "command_label_next",
        onClick: function() {

            e.nextClick()
        }
}, c.default.next) : React.createElement("span", {

className: "command_label_apply",
onClick: function() {

    e.applyClick()
}
}, c.default.apply),
n = "command_label_button";
return React.createElement("div", {

    className: this.props.labelParam  &&  this.props.labelParam.labelButton ? "".concat(n) : "".concat(n, "_hide")
}, React.createElement("span", {

className: "command_label_cancel",
onClick: function() {

    e.cancelClick()
}
}, c.default.cancel), t)
}
}, {

key: "createLabelTips",
value: function() {

    var e;
    if (this.props.labelParam  &&  this.props.labelParam.tips  &&  this.props.labelParam.tips.length) {

        var t = [];
        return this.props.labelParam.tips.forEach((function(e, n) {

            var a = 0   == =  n ? React.createElement("span", {

                id: "first-property-step",
                className: "property-step-active"
            }, "".concat(c.default.step).concat((n + 1).toString())) : React.createElement("span", {

            className: "property-step"
        }, "".concat(c.default.step).concat((n + 1).toString()));
    t.push(a)
})), e = React.createElement("div", {

className: "property-tips-header"
}, t), React.createElement("div", {

className: "property-tips-container"
}, e, React.createElement("div", {

className: "property-tips-content"
}, this.state.currentTip))
}
}
}, {

key: "render",
value: function() {

    var e = this.createLabelButton(),
    t = this.createLabelTips();
    return React.createElement("div", {

        id: "propertyplane-label-part",
        className: "property-label-part"
    }, React.createElement("span", {

    className: "command_label_icon"
}), React.createElement("span", {

className: "command_label_name"
}, c.default[this.props.labelParam ? this.props.labelParam.command : ""]), e, t)
}
}])
}(React.Component);
t.default = p
}
