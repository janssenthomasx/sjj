/**
 * Module: CmdRotateContent
 * Original ID: 433805
 * Exports: CmdRotateContent
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRotateContent = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(713688)),
p = a(n(690294)),
d = n(635589);

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function m(e, t, n, a) {

    var o = (0, u.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CmdRotateContent = function(e) {

    function t(e, n, a) {

        var o;
        (0, r.default)(this, t),
        (o = g(this, t)).content = void 0,
        o.basePoint = void 0,
        o.lastTargetingAngle = void 0,
        o.originalAngle = [],
        o.snapEnabled = void 0,
        o.plane = void 0,
        o._rotation = void 0,
        o.miniImagePreviewCtrl = void 0;
        var i = HSApp.Selection.Manager.selected()[0];
        return o.content = e  ||  i,
        o.basePoint = {

            x: 0,
            y: 0
        },
    o.lastTargetingAngle = 0,
    o.snapEnabled = void 0   == =  a  ||  a,
    o.plane = n,
    o._rotation = [],
    o
}
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var t = this.context.transManager,
            n = this.content;
            if (n  &&  !n.instanceOf(HSConstants.ModelClass.NgOpening)  ||  this.mgr.cancel(this), this.content.isSimulated) {

                var a = t.createRequest(HSFPConstants.RequestType.RestoreSoftCloth, [this.content]);
                t.commit(a)
            }
        this.basePoint.x = n.x, this.basePoint.y = n.y, this.basePoint.z = n.z, this.originalAngle = [n.XRotation, n.YRotation, n.ZRotation], "xy"   == =  this.plane ? this.lastTargetingAngle = n.ZRotation : "yz"   == =  this.plane ? this.lastTargetingAngle = n.YRotation : "xz"   == =  this.plane  &&  (this.lastTargetingAngle = n.XRotation), e  &&  this.onReceive("dragmove", e)
    }
}, {

key: "onCleanup",
value: function() {

    this.isSupportImagePreview(this.content)  &&  this.destroyMiniImagePreview()
}
}, {

key: "onReceive",
value: (a = (0, i.default)(o.default.mark((function e(n, a) {

    var i, r, l, s, c, u, p, d, g, f, h, y, v;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            i = !0, r = [HSConstants.ModelClass.DAssembly, HSConstants.ModelClass.DExtruding, HSConstants.ModelClass.DContent, HSConstants.ModelClass.DMolding], (l = r.includes(this.content.Class))  ||  HSConstants.ModelClass.NgGroup  ! ==   this.content.Class  ||  (s = this.content.toFlatMemberList(), l = s.find((function(e) {

                return r.includes(e.Class)
            }))), v = n, e.next = "sliderdragend"   == =  v  ||  "hotkeyend"   == =  v ? 1 : "dragmove"   == =  v  ||  "hotkey"   == =  v ? 3 : "sliderdragmove"   == =  v ? 5 : "dragend"   == =  v ? 7 : "reset"   == =  v ? 9 : 11;
        break;
        case 1:
        return e.next = 2, this.dealRotateRequest(l);
        case 2:
        case 8:
        case 10:
        return e.abrupt("continue", 12);
        case 3:
        if (c = a.delta, !isNaN(c)) {

            e.next = 4;
            break
        }
    return e.abrupt("continue", 12);
    case 4:
    return u = (this.lastTargetingAngle + c) % 360, this.lastTargetingAngle = u, p = {

        angle: u,
        offset: 10,
        mark: 45
    }, d = a.event  &&  a.event.ctrlKey, this.snapEnabled  &&  !d  &&  (g = HSApp.View.T3d.Util.snapToAngle(p), u = void 0  ! ==   g ? g : u), this.content.XRotation = this.originalAngle[0], this.content.YRotation = this.originalAngle[1], this.content.ZRotation = this.originalAngle[2], "xy"   == =  this.plane ? this.rotateAroundWorldAxis(new THREE.Vector3(0, 0, 1), u - this.originalAngle[2]) : "xz"   == =  this.plane ? this.rotateAroundWorldAxis(new THREE.Vector3(1, 0, 0), u - this.originalAngle[0]) : "yz"   == =  this.plane  &&  this.rotateAroundWorldAxis(new THREE.Vector3(0, 1, 0), u - this.originalAngle[1]), f = [this.content.XRotation, this.content.YRotation, this.content.ZRotation], this._rotation = f, this.isSupportImagePreview(this.content)  &&  (h = "", this.content.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_SoftCloth)  &&  (h = this.content.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SoftClothCurtain) ? "plugin_place_soft_cloth_curtain" : "plugin_place_soft_cloth"), this.content.contentType.isTypeOf(HSCatalog.ContentTypeEnum.AdjustableArchWallOpening)  &&  (h = "plugin_adjustable_arch_wall_opening"), a.title = ResourceManager.getString(h), this.renderMiniImagePreview(a)), e.abrupt("continue", 12);
case 5:
if (y = a.value, !isNaN(y)) {

    e.next = 6;
    break
}
return e.abrupt("continue", 12);
case 6:
return "xy"   == =  this.plane ? this.content.ZRotation = y : "xz"   == =  this.plane ? this.content.XRotation = y : "yz"   == =  this.plane  &&  (this.content.YRotation = y), this._rotation = [this.content.XRotation, this.content.YRotation, this.content.ZRotation], e.abrupt("continue", 12);
case 7:
return e.next = 8, this.dealRotateRequest(l);
case 9:
return this._rotation = [0, 0, 0], e.next = 10, this.dealRotateRequest();
case 11:
return i = m(t, "onReceive", this, 3)([n, a]), e.abrupt("continue", 12);
case 12:
return e.abrupt("return", i);
case 13:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t) {

return a.apply(this, arguments)
})
}, {

key: "dealRotateRequest",
value: (n = (0, i.default)(o.default.mark((function e(t) {

    var n, a, i;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = this.context.transManager, a = t ? HSFPConstants.RequestType.RotateCustomizedModel : HSFPConstants.RequestType.RotateContent, i = n.createRequest(a, [this.content, this.originalAngle, this._rotation]), e.next = 1, n.commitAsync(i);
            case 1:
            this.mgr.complete(this), this.isSupportImagePreview(this.content)  &&  this.destroyMiniImagePreview();
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "destroyMiniImagePreview",
value: function() {

    this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null)
}
}, {

key: "isSupportImagePreview",
value: function(e) {

    return e  &&  e.contentType  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_SoftCloth)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.AdjustableArchWallOpening))
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (this.miniImagePreviewCtrl  ||  (this.miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init()), this.miniImagePreviewCtrl  &&  e  &&  e.event) {

        this.miniImagePreviewCtrl.title = e.title;
        var t = e.event,
        n = {

            x: t.clientX,
            y: t.clientY
        };
    return this.miniImagePreviewCtrl.render(n), !0
}
return !1
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "rotateAroundWorldAxis",
value: function(e, t) {

    d.HSCore.Util.Content.rotateAroundWorldAxis(this.content, e, t)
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
}]);
var n,
a
}(HSApp.Cmd.Command)
}
