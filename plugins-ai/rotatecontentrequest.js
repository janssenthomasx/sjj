/**
 * Module: RotateContentRequest
 * Original ID: 35183
 * Exports: RotateContentRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RotateContentRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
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

function g(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.RotateContentRequest = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = p(this, t))._content = void 0,
        i._oldRotation = void 0,
        i._newRotation = void 0,
        i._content = e,
        i._oldRotation = {

            XRotation: n[0],
            YRotation: n[1],
            rotation: n[2]
        },
    i._newRotation = {

        XRotation: a[0],
        YRotation: a[1],
        rotation: a[2]
    },
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this.rotateContent(this._newRotation), g(t, "onCommit", this, 3)([])
        }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "rotateContent",
value: function(e) {

    var t = e.XRotation,
    n = e.YRotation,
    a = e.rotation;
    this._content.XRotation  ! ==   t  &&  (this._content.XRotation = t), this._content.YRotation  ! ==   n  &&  (this._content.YRotation = n), this._content.rotation  ! ==   a  &&  (this._content.rotation = a)
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]), this.rotateContent(this._oldRotation)
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this.rotateContent(this._newRotation)
}
}, {

key: "getDescription",
value: function() {

    return "旋转模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
