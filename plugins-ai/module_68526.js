/**
 * Module: module_68526
 * Original ID: 68526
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
c = n(518193);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = u(this, t)).entity = void 0,
        i.oldMaterialDataMap = void 0,
        i.materialMapKeys = void 0,
        i.entity = e,
        i.oldMaterialDataMap = n,
        i.materialMapKeys = a,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager,
            t = e.createRequest(HSFPConstants.RequestType.ContentMaterialResetAllRequest, [this.entity, this.oldMaterialDataMap, this.materialMapKeys]);
            e.commit(t), e.clear()
        }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(c.HSApp.Cmd.Command)
}
