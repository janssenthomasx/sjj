/**
 * Module: module_558380
 * Original ID: 558380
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
s = a(n(690294));

function c(e, t, n) {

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
t.default = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = c(this, t)).entity = e,
        i.meta = n,
        i.host = a,
        i.beforeSimulatedContent = _.cloneDeep(i.entity.simulatedContent),
        i.afterSimulatedContent = void 0,
        i.beforeHost = e.getHost(),
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this.entity  &&  this.meta  &&  (this.entity.setSimulationContent(this.meta), this.afterSimulatedContent = _.cloneDeep(this.entity.simulatedContent), void 0  ! ==   this.host  &&  this.entity.assignTo(this.host))
        }
}, {

key: "onUndo",
value: function() {

    this.entity.setSimulationContent(this.beforeSimulatedContent), this.entity.assignTo(this.beforeHost)
}
}, {

key: "onRedo",
value: function() {

    this.entity.setSimulationContent(this.afterSimulatedContent), void 0  ! ==   this.host  &&  this.entity.assignTo(this.host)
}
}])
}(HSCore.Transaction.Request)
}
