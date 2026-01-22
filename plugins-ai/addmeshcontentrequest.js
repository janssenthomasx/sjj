/**
 * Module: AddMeshContentRequest
 * Original ID: 161789
 * Exports: AddMeshContentRequest, ZRotation, XRotation, YRotation
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddMeshContentRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.AddMeshContentRequest = function(e) {

    function t(e, n, a, i) {

        var r;
        return (0, o.default)(this, t),
        (r = u(this, t))._position = n,
        r._rotation = a,
        r._scale = i,
        r._meta = void 0,
        r._meta = e,
        r
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            return this._createContent()
        }
}, {

key: "_createContent",
value: function() {

    var e = c.HSCore.Doc.getDocManager().activeDocument.scene.activeLayer,
    t = c.HSCore.Model.MeshContent.create(this._meta);
    return t  &&  (e  &&  e.addChild(t), this._position  &&  (this._position.x  &&  "number"  ==  typeof this._position.x  &&  (t.x = this._position.x), this._position.y  &&  "number"  ==  typeof this._position.y  &&  (t.y = this._position.y), this._position.z  &&  "number"  ==  typeof this._position.z  &&  (t.z = this._position.z)), this._rotation  &&  ("number"  ==  typeof this._rotation ? t.ZRotation = this._rotation : (this._rotation.x  &&  "number"  ==  typeof this._rotation.x  &&  (t.XRotation = this._rotation.x), this._rotation.y  &&  "number"  ==  typeof this._rotation.y  &&  (t.YRotation = this._rotation.y), this._rotation.z  &&  "number"  ==  typeof this._rotation.z  &&  (t.ZRotation = this._rotation.z)))), t
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
