/**
 * Module: module_628118
 * Original ID: 628118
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
c = a(n(77999)),
u = n(635589);

function p(e, t, n) {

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

    function t(e, n, a) {

        var i,
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
        l = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
        s = arguments.length > 5 ? arguments[5] : void 0,
        c = arguments.length > 6 ? arguments[6] : void 0,
        u = arguments.length > 7 ? arguments[7] : void 0;
        return (0, o.default)(this, t),
        (i = p(this, t, [e, n, a, r, l]))._polygon = void 0,
        i._targetFace2d = void 0,
        i._cmdType = void 0,
        i._polygon = s,
        i._targetFace2d = c,
        i._cmdType = u,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "customizedMove",
        value: function() {

            this._content.contentType  &&  this._content.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.ext_Ceiling)  &&  this._canDoAutoFit  &&  this.updateSmartCustomizedCeiling(), (this._content.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  ||  this._content.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.CustomizedPMCeiling)  &&  this._canDoAutoFit)  &&  (this._targetFace2d ? this._content.initCeiling(this._targetFace2d) : this._content.initCeiling(this._polygon))
        }
}, {

key: "updateSmartCustomizedCeiling",
value: function() {

    if (this._content.updateSmartCustomizedCeiling  &&  this._content.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)) this._content.updateSmartCustomizedCeiling(!0, this._polygon)  ||  LiveHint.show(ResourceManager.getString("customized_ceiling_no_enough_space"), 2500, void 0, {

        canclose: !0,
        status: LiveHint.statusEnum.warning
    });
else if (this._content  &&  !this._content.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.CustomizedCeiling)  &&  this._cmdType  &&  (this._cmdType   == =  HSFPConstants.CommandType.PlaceProduct  ||  this._cmdType   == =  HSFPConstants.CommandType.DuplicateSequence)) {

    var e = u.HSCore.Util.Content.getCeilingContentIn(this._content, HSApp.App.getApp().floorplan.scene.activeLayer)  ||  this._content.host;
    HSApp.Util.CustomizedModel.fitCeilingToRoom(this._content, e, this._polygon), HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel  &&  e  &&  e.customizedFeatureModel  &&  e.customizedFeatureModel.sketch.dirtyMaterial()
}
}
}])
}(c.default)
}
