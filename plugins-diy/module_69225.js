/**
 * Module: module_69225
 * Original ID: 69225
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
        (0, o.default)(this, t),
        (a = c(this, t))._content = e,
        a._lightBandId = n,
        a._beforeData = {
        },
    a._afterData = {
    };
var i = a._content.getHost();
return a._transEntities = [e].concat(i),
HSCore.Util.Transaction.saveEntityToData(a._transEntities, a._beforeData),
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._apply(), HSCore.Util.Transaction.saveEntityToData(this._transEntities, this._afterData)
        }
}, {

key: "onUndo",
value: function() {

    if (HSCore.Util.Transaction.restoreEntityFromData(this._transEntities, this._beforeData), this._content  &&  this._lightBandId) {

        var e = this._content.getLightBandEntityById(this._lightBandId);
        e  &&  e.dirtyGeometry()
    }
}
}, {

key: "onRedo",
value: function() {

    if (HSCore.Util.Transaction.restoreEntityFromData(this._transEntities, this._afterData), this._content  &&  this._lightBandId) {

        var e = this._content.getLightBandEntityById(this._lightBandId);
        e  &&  e.dirtyGeometry()
    }
}
}, {

key: "_apply",
value: function() {
}
}])
}(HSCore.Transaction.Request)
}
