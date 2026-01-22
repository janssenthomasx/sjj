/**
 * Module: module_600840
 * Original ID: 600840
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
        a._lightSlotId = n,
        a._beforeData = {
        },
    a._afterData = {
    };
var i = a._content.getHost();
return a._transEntities = [e].concat(i),
HSCore.Util.Transaction.saveEntityToData(a._transEntities, a._beforeData),
a.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
a._content instanceof HSCore.Model.CustomizedModel  &&  (a._diyBefores = a.MaterialBrushUtil.getDiyFaceMaterialDump(a._content)),
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._apply(), HSCore.Util.Transaction.saveEntityToData(this._transEntities, this._afterData), this._content instanceof HSCore.Model.CustomizedModel  &&  (this._content.refreshFaceMaterial(), this._diyAfters = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._content))
        }
}, {

key: "onUndo",
value: function() {

    if (HSCore.Util.Transaction.restoreEntityFromData(this._transEntities, this._beforeData), this._content  &&  this._lightSlotId) {

        var e = this._content.getLightSlotEntityById(this._lightSlotId);
        e  &&  e.dirtyGeometry()
    }
this._diyBefores  &&  this.MaterialBrushUtil.setDiyFaceMaterialDump(this._content, this._diyBefores)
}
}, {

key: "onRedo",
value: function() {

    if (HSCore.Util.Transaction.restoreEntityFromData(this._transEntities, this._afterData), this._content  &&  this._lightSlotId) {

        var e = this._content.getLightSlotEntityById(this._lightSlotId);
        e  &&  e.dirtyGeometry()
    }
this._diyAfters  &&  this.MaterialBrushUtil.setDiyFaceMaterialDump(this._content, this._diyAfters)
}
}, {

key: "_apply",
value: function() {
}
}])
}(HSCore.Transaction.Request)
}
