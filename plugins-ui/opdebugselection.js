/**
 * Module: OpDebugSelection
 * Original ID: 512307
 * Exports: OpDebugSelection
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpDebugSelection = void 0;
var o = i(n(797560)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(75631);

function p(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.OpDebugSelection = function(e) {

    function t() {

        return (0, a.default)(this, t),
        f(this, t)
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var t = this,
            n = [{

                    index: 0,
                    label: "Selection 1"
                }, {

                index: 1,
                label: "Selection 2"
            }];
    this.onQuerySelection("OpDebugSelection - Need user selection", n, (function(i) {

        t.onQuerySelection("OpDebugSelection 2 - Need user selection", n, (function(n) {

            t.onFinish("success", e.reply, e)
        }))
}))
}
}], [{

key: "getId",
value: function() {

    return d.OperationId.DebugSelection
}
}, {

key: "createMockMessage",
value: function() {

    var e, n, i, o, a;
    return h(h({
    }, (e = t, n = "createMockMessage", i = this, o = 2, a = (0, c.default)((0, l.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

    return a.apply(i, e)
} : a)([])), {
}, {

operationType: d.OperationId.DebugSelection
})
}
}])
}(d.BaseOperation)
}
