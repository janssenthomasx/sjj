/**
 * Module: module_313414
 * Original ID: 313414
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
        i.meshName = void 0,
        i.materialData = void 0,
        i.entity = e,
        i.meshName = n,
        i.materialData = a,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager,
            t = c.HSApp.Util.Entity.getEntityCustomizeSize(this.entity.metadata),
            n = e.createRequest(HSFPConstants.RequestType.ContentMaterialReplaceRequest, [this.entity, this.meshName, this.materialData, t]);
            e.commit(n)
        }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(c.HSApp.Cmd.Command)
}
