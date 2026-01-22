/**
 * Module: module_844125
 * Original ID: 844125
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

        var a;
        return (0, o.default)(this, t),
        (a = c(this, t))._meta = e,
        a._parentCustomizedModel = n,
        a._webcadDocBefore = HSCore.Model.CustomizedModel.stringifyWebCADDocument(a._parentCustomizedModel.webCADDocument),
        a._webcadDocAfter = "",
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = HSCore.Util.CustomizedModel.createCustomizedModelMolding(this._meta);
            this._spec = {

                molding: e,
                parent: this._parentCustomizedModel
            }, HSCore.Util.Content.addCustomizedModelMolding(this._spec), this._webcadDocAfter = HSCore.Model.CustomizedModel.stringifyWebCADDocument(this._parentCustomizedModel.webCADDocument)
    }
}, {

key: "onUndo",
value: function() {

    HSCore.Util.Content.removeCustomizedModelMolding(this._spec.molding), this._parentCustomizedModel.webCADDocument = HSCore.Model.CustomizedModel.parseWebCADDocument(this._webcadDocBefore)
}
}, {

key: "onRedo",
value: function() {

    HSCore.Util.Content.addCustomizedModelMolding(this._spec), this._parentCustomizedModel.webCADDocument = HSCore.Model.CustomizedModel.parseWebCADDocument(this._webcadDocAfter)
}
}])
}(HSCore.Transaction.Request)
}
