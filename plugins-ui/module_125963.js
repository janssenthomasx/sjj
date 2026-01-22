/**
 * Module: module_125963
 * Original ID: 125963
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
        (n = c(this, t))._members = e.slice(),
        n
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.app,
            t = HSCore.Util.Content.getGroupContentType(e.selectionManager.selected());
            e.selectionManager.unselectAll();
            var n = {

                id: "none",
                name: ResourceManager.getString("productDetailsTab_freegroup_name"),
                v: ResourceManager.getString("productDetailsTab_freegroup_brand"),
                contentType: t,
                XLength: 1,
                YLength: 1,
                ZLength: 1,
                ungroupable: !0
            },
        i = this.context.transManager,
        o = i.createRequest(HSFPConstants.RequestType.GroupContents, [this._members, n]);
        i.commit(o), this.output = o.result, this.mgr.complete(this)
    }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "模型组合"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
