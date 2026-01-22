/**
 * Module: module_544485
 * Original ID: 544485
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t)).member = e,
        n
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.member,
            t = e.group;
            (t  &&  !e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  (assert(!1, "not a valid include target"), this.mgr.cancel(this)), t.exclude(e), 0   == =  t.toFlatMemberList(!0).length)  &&  HSApp.Selection.Manager.unselectAll();
            this.mgr.complete(this)
        }
}, {

key: "onUndo",
value: function() {

    var e = this.member;
    e.group.include(e)
}
}, {

key: "onRedo",
value: function() {

    var e = this.member;
    e.group.exclude(e)
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
