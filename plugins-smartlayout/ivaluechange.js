/**
 * Module: IValueChange
 * Original ID: 662049
 * Exports: IValueChange
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.IValueChange = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(304883);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.IValueChange = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t, [e])).signalHook = void 0,
        n.controller = void 0,
        n.deactive = void 0,
        n.signalHook = new HSCore.Util.SignalHook(n),
        n.onValueChanged = n.onValueChanged.bind(n),
        n.props.data.controller  &&  (n.controller = n.props.data.controller, n.signalHook.listen(n.controller.singalValueChanged, n.onValueChanged)),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onDeactive",
        value: function() {

            this.controller  &&  this.deactive  &&  this.deactive(), this.signalHook.dispose(), this.signalHook = void 0
        }
}, {

key: "onValueChanged",
value: function(e) {

    this.setState({

        value: e.data.value
    })
}
}, {

key: "changeStart",
value: function(e) {

    this.controller  &&  this.controller.onValueChangeStart ? this.controller.onValueChangeStart(e) : this.props.data.onValueChangeStart  &&  this.props.data.onValueChangeStart(e)
}
}, {

key: "changed",
value: function(e) {

    this.controller  &&  this.controller.onValueChanged ? this.controller.onValueChanged(e) : this.props.data.onValueChange  &&  this.props.data.onValueChange(e)
}
}, {

key: "changeEnd",
value: function(e) {

    this.controller  &&  this.controller.onValueChangeEnd ? this.controller.onValueChangeEnd(e) : this.props.data.onValueChangeEnd  &&  this.props.data.onValueChangeEnd(e)
}
}])
}(c.Component)
}
