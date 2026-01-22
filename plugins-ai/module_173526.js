/**
 * Module: module_173526
 * Original ID: 173526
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

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t)).opening = e,
        n.defaultSwingOrder = new Map([
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 0]
        ]),
    n.AdoubeSwingOrderMap = new Map([
        [0, 3],
        [3, 2],
        [2, 1],
        [1, 0]
    ]),
n.doubeSwingOrderMap = new Map([
    [0, 1],
    [1, 0],
    [2, 3],
    [3, 2]
]),
n.swingAnchorMap = new Map([
    [0, [-1, 1]],
    [1, [1, -1]],
    [2, [-1, 1]],
    [3, [1, -1]]
]),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this.opening  ||  this.mgr.cancel(this);
            var e = this.defaultSwingOrder;
            this.opening.contentType.isTypeOf(HSCatalog.ContentTypeEnum.AdoubleSwingDoor)  ||  this.opening.contentType.isTypeOf(HSCatalog.ContentTypeEnum.FoldingDoor) ? e = this.AdoubeSwingOrderMap : this.opening.contentType.isTypeOf(HSCatalog.ContentTypeEnum.DoubleSwingDoor)  &&  (e = this.doubeSwingOrderMap);
            var t = e.get(this.opening.swing),
            n = this.context.transManager,
            a = n.createRequest(HSFPConstants.RequestType.FlipOpeningRequest, [this.opening, t]);
            n.commit(a), this.mgr.complete(this)
        }
}, {

key: "getDescription",
value: function() {

    return "翻转操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
