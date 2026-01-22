/**
 * Module: module_272564
 * Original ID: 272564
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

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t))._lightBand = e,
        n._parentCustomizedModel = e.getUniqueParent(),
        n._webcadDocBefore = HSCore.Model.CustomizedModel.stringifyWebCADDocument(n._parentCustomizedModel.webCADDocument),
        n._webcadDocAfter = "",
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "doRequest",
        value: function() {

            HSCore.Util.Content.removeCustomizedModelLightBand(this._lightBand)
        }
}, {

key: "onCommit",
value: function() {

    this.doRequest(), this._webcadDocAfter = HSCore.Model.CustomizedModel.stringifyWebCADDocument(this._parentCustomizedModel.webCADDocument)
}
}, {

key: "onUndo",
value: function() {

    this._parentCustomizedModel.webCADDocument = HSCore.Model.CustomizedModel.parseWebCADDocument(this._webcadDocBefore), HSCore.Util.Content.restoreRemovedLightBand(this._lightBand, this._parentCustomizedModel)
}
}, {

key: "onRedo",
value: function() {

    HSCore.Util.Content.removeCustomizedModelLightBand(this._lightBand), this._parentCustomizedModel.webCADDocument = HSCore.Model.CustomizedModel.parseWebCADDocument(this._webcadDocAfter)
}
}])
}(HSCore.Transaction.Request)
}
