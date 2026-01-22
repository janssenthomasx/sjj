/**
 * Module: module_485639
 * Original ID: 485639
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
        (0, o.default)(this, t),
        (i = u(this, t)).entity = void 0,
        i.componentName = void 0,
        i.materialData = void 0,
        i.entity = e,
        i.componentName = n;
        var r = i.entity.getMaterial(i.componentName);
        return i.materialData = a  ||  r  &&  r.getMaterialData(),
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager,
            t = e.createRequest(HSFPConstants.RequestType.ContentMaterialChangeUVRequest, [this.entity, this.componentName, this.materialData]);
            e.commit(t)
        }
}, {

key: "onReceive",
value: function(e) {

    if ("changeUV"   == =  e.msg) {

        var t = e.data,
        n = this.entity.getMaterial(this.componentName);
        return n  &&  Object.assign(n, t), n  &&  n.onEntityDirty(), this.entity.dirtyMaterial(), !0
    }
return !1
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(c.HSApp.Cmd.Command)
}
