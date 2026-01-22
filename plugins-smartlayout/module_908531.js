/**
 * Module: module_908531
 * Original ID: 908531
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294));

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
var p = log.logger(HSFPConstants.CommandType.DuplicateSelection);
t.default = function(e) {

    function t() {

        return (0, a.default)(this, t),
        u(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.Selection.Manager.selected();
            if (!this._isValid(e)) return p.warning('Error: Duplicate operator must have one or several "content" or "room" type! Cancel this command.'), void this.mgr.cancel(this);
            var n, o, a, i, r, c = this.subs,
            u = this.mgr;
            e.forEach((function(e) {

                var t = HSFPConstants.CommandType.DuplicateContent;
                t  &&  c.push(u.createCommand(t, [e]))
            })), (n = t, o = "onExecute", a = this, i = 3, r = (0, s.default)((0, l.default)(1 & i ? n.prototype : n), o, a), 2 & i  &&  "function"  ==  typeof r ? function(e) {

            return r.apply(a, e)
        } : r)([]), u.complete(this)
}
}, {

key: "_isValid",
value: function(e) {

    if (!e  ||  0   == =  e.length) return !1;
    var t = e[0].Class;
    return e.every((function(e) {

        return e.Class   == =  t  &&  e.instanceOf(HSConstants.ModelClass.NgContent)
    }))
}
}, {

key: "getDescription",
value: function() {

    return "复制操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
