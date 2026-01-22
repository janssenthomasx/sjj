/**
 * Module: CmdDeleteVertex
 * Original ID: 635208
 * Exports: CmdDeleteVertex
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteVertex = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdDeleteVertex = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = c(this, t)).sketch2dBuilder = e,
        a.vertex = n,
        a
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context,
            t = e.transManager,
            n = e.selectionManager,
            a = this._createRequest();
            t.commit(a), n.unselectAll()
        }
}, {

key: "_createRequest",
value: function() {

    return this.context.transManager.createRequest(HSFPConstants.RequestType.OutdoorDrawing.DeleteVertex, [this.sketch2dBuilder, this.vertex])
}
}, {

key: "getDescription",
value: function() {

    return "外部区域绘制-删除顶点"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.OutdoorDrawing
}
}])
}(u.HSApp.Cmd.Command)
}
