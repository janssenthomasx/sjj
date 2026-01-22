/**
 * Module: module_330370
 * Original ID: 330370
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
t.default = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = u(this, t))._room = e,
        o._isCeilingOn = n,
        o
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._room,
            n = this._isCeilingOn;
            n  ||  HSApp.App.getApp().floorplan.forEachContent((function(t) {

                var n = t.getHost();
                if (!(n  &&  n.contentType  &&  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Ceiling))  &&  (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  HSCore.Util.Room.isContentInRoom(t, e))) {

                    var o = this.mgr.createRequest(HSFPConstants.RequestType.DeleteProduct, [t]);
                    this.append(o)
                }
        }), this);
    var o, a, i, r, c, u = this.mgr.createRequest(HSConstants.RequestType.ChangeFlag, [e, HSCore.Model.RoomFlagEnum.ceilingOff, !n]);
    return this.append(u), (o = t, a = "onCommit", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

        return c.apply(i, e)
    } : c)([])
}
}])
}(HSCore.Transaction.Request)
}
