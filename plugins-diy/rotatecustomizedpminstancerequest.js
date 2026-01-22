/**
 * Module: RotateCustomizedPMInstanceRequest
 * Original ID: 837398
 * Exports: RotateCustomizedPMInstanceRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RotateCustomizedPMInstanceRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589);

function d(e, t, n) {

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
t.RotateCustomizedPMInstanceRequest = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = d(this, t))._instance = e,
        i._oldRotation_xz = n[0],
        i._oldRotation_yz = n[1],
        i._oldRotation_xy = n[2],
        i._newRotation_xz = a[0],
        i._newRotation_yz = a[1],
        i._newRotation_xy = a[2],
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._instance.XRotation = this._newRotation_xz, this._instance.YRotation = this._newRotation_yz, this._instance.ZRotation = this._newRotation_xy
        }
}, {

key: "onUndo",
value: function() {

    this._instance.XRotation = this._oldRotation_xz, this._instance.YRotation = this._oldRotation_yz, this._instance.ZRotation = this._oldRotation_xy
}
}, {

key: "onRedo",
value: function() {

    this._instance.XRotation = this._newRotation_xz, this._instance.YRotation = this._newRotation_yz, this._instance.ZRotation = this._newRotation_xy
}
}, {

key: "updateNewRotation",
value: function(e) {

    this._newRotation_xz = e[0], this._newRotation_yz = e[1], this._newRotation_xy = e[2]
}
}, {

key: "getComposeSpec",
value: function() {

    return [this._instance, [this._oldRotation_xz, this._newRotation_yz, this._oldRotation_xy],
        [this._newRotation_xz, this._newRotation_yz, this._newRotation_xy]
    ]
}
}])
}(c.HSCore.Transaction.Request)
}
