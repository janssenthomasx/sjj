/**
 * Module: module_807822
 * Original ID: 807822
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294));

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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

        var a;
        return (0, r.default)(this, t),
        (a = u(this, t)).camera = e,
        a
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "moveTo",
        value: function(e, t) {

            var a = this.camera,
            n = a.x,
            r = a.y;
            a.x = e, a.y = t, !0  ! ==   this.withTarget  &&  a.type  ! ==   HSCore.Model.CameraTypeEnum.FirstPerson  ||  (a.target_x  +=  a.x - n, a.target_y  +=  a.y - r)
        }
}, {

key: "move",
value: function(e) {

    var t = !1;
    this.distance  +=  HSApp.Camera.CameraConstants.FIRSTPERSON_AUTOMOVE_SPEED * e, this.distance > 1  &&  (this.distance = 1, t = !0);
    var a = this.distance * this.end.x + (1 - this.distance) * this.originalPos.x - this.camera.x,
    n = this.distance * this.end.y + (1 - this.distance) * this.originalPos.y - this.camera.y;
    return this.camera.target_x  +=  a, this.camera.target_y  +=  n, this.camera.x  +=  a, this.camera.y  +=  n, t
}
}, {

key: "onExecute",
value: function(e) {

    void 0  ! ==   e.x  &&  void 0  ! ==   e.y ? (this.originalPos = {

        x: this.camera.x,
        y: this.camera.y
    }, this.end = {

    x: e.x,
    y: e.y
}) : void 0  ! ==   e.target_x  &&  void 0  ! ==   e.target_y  &&  (this.originalPos = {

x: this.camera.x,
y: this.camera.y
}, this.end = {

x: this.camera.x + (e.target_x - this.camera.target_x),
y: this.camera.y + (e.target_y - this.camera.target_y)
}), this.distance = 0
}
}, {

key: "onReceive",
value: function(e, a) {

    var n, r, o, i, s;
    "newframe"   == =  e ? this.move(a)  &&  this.mgr.complete(this) : (n = t, r = "onReceive", o = this, i = 3, s = (0, c.default)((0, l.default)(1 & i ? n.prototype : n), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

        return s.apply(o, e)
    } : s)([e, a])
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "isTransient",
value: function() {

    return !0
}
}])
}(HSApp.Cmd.Command)
}
