/**
 * Module: CmdDeleteVertex
 * Original ID: 190036
 * Exports: CmdDeleteVertex
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteVertex = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(518193);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t)).sketch2dBuilder = e,
        i.vertex = n,
        i
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context,
            t = e.transManager,
            n = e.selectionManager,
            i = this._createRequest();
            t.commit(i), n.unselectAll()
        }
}, {

key: "_createRequest",
value: function() {

    return this.context.transManager.createRequest(HSFPConstants.RequestType.SlabEdit.DeleteVertex, [this.sketch2dBuilder, this.vertex])
}
}, {

key: "getDescription",
value: function() {

    return "楼板编辑删除顶点"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabEdit
}
}])
}(u.HSApp.Cmd.Command)
}
