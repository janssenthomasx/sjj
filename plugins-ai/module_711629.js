/**
 * Module: module_711629
 * Original ID: 711629
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(797560)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294));

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = p(this, t)).entity = e,
        n.beforeSimulatedContent = _.cloneDeep(n.entity.simulatedContent),
        n.beforeContents = function(e) {

            for (var t = 1; t < arguments.length; t++) {

                var n = null  !=  arguments[t] ? arguments[t] : {
                };
            t % 2 ? u(Object(n), !0).forEach((function(t) {

                (0, o.default)(e, t, n[t])
            })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        }))
}
return e
}({
}, e.contents),
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            this.entity.restoreSoftCloth()
        }
}, {

key: "onUndo",
value: function() {

    var e = this;
    this.entity.setSimulationContent(this.beforeSimulatedContent), Object.values(this.beforeContents).forEach((function(t) {

        t.assignTo(e.entity)
    }))
}
}, {

key: "onRedo",
value: function() {

    this.entity.restoreSoftCloth()
}
}])
}(HSCore.Transaction.Request)
}
