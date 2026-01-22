/**
 * Module: Camera
 * Original ID: 84507
 * Exports: Camera_IO, CameraFlagEnum, CameraViewTypeEnum, CameraTypeEnum, Camera
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Camera_IO = t.CameraFlagEnum = t.CameraViewTypeEnum = t.CameraTypeEnum = t.Camera = void 0;
const n = o(97842),
r = o(24567),
a = o(41861);
var s,
l,
c;
! function (e) {

    e.FirstPerson = "firstperson",
    e.OrbitView = "orbitview",
    e.OrthView = "orthview"
}(s  ||  (s = {
})),
t.CameraTypeEnum = s,
Object.freeze(s),
function (e) {

    e.Perspective = "perspective",
    e.Orthographic = "orthographic"
}(l  ||  (l = {
})),
t.CameraViewTypeEnum = l,
Object.freeze(l),
function (e) {

    e[e.toggleOff = 256] = "toggleOff"
}(c  ||  (c = {
})),
t.CameraFlagEnum = c,
Object.freeze(c);
class d extends r.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.type = e.type,
    r.view_type = e.view_type,
    r.x = e.x,
    r.y = e.y,
    r.z = e.z,
    r.target_x = e.target_x,
    r.target_y = e.target_y,
    r.target_z = e.target_z,
    r.horizontal_fov = e.horizontal_fov,
    r.pitch = e.pitch,
    r.near = e.near,
    r.clip = e.clip,
    r.zoom = e.zoom,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    let i = t.horizontal_fov;
    i < HSConstants.Constants.ORBITVIEW_CAMERA_HORIZONTAL_FOV_MIN  &&  (i = HSConstants.Constants.ORBITVIEW_CAMERA_HORIZONTAL_FOV),
    e.type = t.type,
    e.view_type = t.view_type  ||  l.Perspective;
    const n = e;
    n.__x = t.x,
    n.__y = t.y,
    n.__z = t.z,
    n.__target_x = t.target_x,
    n.__target_y = t.target_y,
    n.__target_z = t.type   == =  s.OrbitView ? HSConstants.Constants.ORBITVIEW_CAMERA_TARGETPOINT_HEIGHT : t.target_z,
    n.__horizontal_fov = i,
    n.__pitch = t.pitch,
    n.__near = HSConstants.Constants.FIRSTPERSON_CAMERA_NEAR,
    n.__clip = HSConstants.Constants.FIRSTPERSON_CAMERA_CLIP,
    n.__zoom = t.zoom  ||  1,
    n.isValid()  ||  n.reset(!0)
}
}
t.Camera_IO = d;
class h extends r.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.type = s.FirstPerson,
        this.__view_type = l.Perspective,
        this.__x = 0,
        this.__y = 0,
        this.__z = 0,
        this.__target_x = 0,
        this.__target_y = 0,
        this.__target_z = 0,
        this.__horizontal_fov = 0,
        this.__render_fov = void 0,
        this.__pitch = 0,
        this.__near = 0,
        this.__clip = 0,
        this.__zoom = 1
    }
verify() {

    return [this.__target_x,
        this.__target_y,
        this.__x,
        this.__y,
        this.__z,
        this.__pitch,
        this.__near,
        this.__zoom].every(HSCore.Util.Object.isNumber)  ||  (log.error(`${
        this.tag
    }: invalid data.`, "HSCore.Verify.Error", !0), this.reset()),
super.verify()
}
onFieldChanged(e, t, o) {

    "clip"   == =  e  &&  (o  ||  (this.__near = HSConstants.Constants.FIRSTPERSON_CAMERA_NEAR)),
    super.onFieldChanged(e, t, o)
}
static create(e) {

    const t = new h;
    return t.type = e,
    t.reset(),
    t
}
reset(e = !1) {

    switch (this.type) {

        case s.OrbitView:
        e ? (this.__x = HSConstants.Constants.ORBITVIEW_CAMERA_X, this.__y = HSConstants.Constants.ORBITVIEW_CAMERA_Y, this.__z = HSConstants.Constants.ORBITVIEW_CAMERA_Z, this.__target_x = HSConstants.Constants.ORBITVIEW_CAMERA_TARGET_X, this.__target_y = HSConstants.Constants.ORBITVIEW_CAMERA_TARGET_Y, this.__target_z = HSConstants.Constants.ORBITVIEW_CAMERA_TARGETPOINT_HEIGHT, this.__horizontal_fov = HSConstants.Constants.ORBITVIEW_CAMERA_HORIZONTAL_FOV, this.__pitch = HSConstants.Constants.ORBITVIEW_CAMERA_PITCH, this.__near = HSConstants.Constants.FIRSTPERSON_CAMERA_NEAR, this.__clip = Number(HSConstants.Constants.FIRSTPERSON_CAMERA_CLIP), this.__zoom = 1) : (this.x = HSConstants.Constants.ORBITVIEW_CAMERA_X, this.y = HSConstants.Constants.ORBITVIEW_CAMERA_Y, this.z = HSConstants.Constants.ORBITVIEW_CAMERA_Z, this.target_x = HSConstants.Constants.ORBITVIEW_CAMERA_TARGET_X, this.target_y = HSConstants.Constants.ORBITVIEW_CAMERA_TARGET_Y, this.target_z = HSConstants.Constants.ORBITVIEW_CAMERA_TARGETPOINT_HEIGHT, this.x = HSConstants.Constants.ORBITVIEW_CAMERA_X, this.y = HSConstants.Constants.ORBITVIEW_CAMERA_Y, this.horizontal_fov = HSConstants.Constants.ORBITVIEW_CAMERA_HORIZONTAL_FOV, this.pitch = HSConstants.Constants.ORBITVIEW_CAMERA_PITCH, this.near = HSConstants.Constants.FIRSTPERSON_CAMERA_NEAR, this.clip = Number(HSConstants.Constants.FIRSTPERSON_CAMERA_CLIP), this.zoom = 1);
        break;
        case s.FirstPerson:
        e ? (this.__x = 0, this.__y = 0, this.__z = HSConstants.Constants.FIRSTPERSON_CAMERA_HEIGHT, this.__target_x = HSConstants.Constants.FIRSTPERSON_CAMERA_TARGET_X, this.__target_y = HSConstants.Constants.FIRSTPERSON_CAMERA_TARGET_Y, this.__horizontal_fov = HSConstants.Constants.FIRSTPERSON_CAMERA_HORIZONTAL_FOV, this.__pitch = HSConstants.Constants.FIRSTPERSON_CAMERA_PITCH, this.__near = HSConstants.Constants.FIRSTPERSON_CAMERA_NEAR, this.__clip = Number(HSConstants.Constants.FIRSTPERSON_CAMERA_CLIP), this.__zoom = 1) : (this.x = 0, this.y = 0, this.z = HSConstants.Constants.FIRSTPERSON_CAMERA_HEIGHT, this.target_x = HSConstants.Constants.FIRSTPERSON_CAMERA_TARGET_X, this.target_y = HSConstants.Constants.FIRSTPERSON_CAMERA_TARGET_Y, this.horizontal_fov = HSConstants.Constants.FIRSTPERSON_CAMERA_HORIZONTAL_FOV, this.pitch = HSConstants.Constants.FIRSTPERSON_CAMERA_PITCH, this.near = HSConstants.Constants.FIRSTPERSON_CAMERA_NEAR, this.clip = Number(HSConstants.Constants.FIRSTPERSON_CAMERA_CLIP), this.zoom = 1);
        case s.OrthView:
    }
}
getIO() {

    return d.instance()
}
refreshBoundInternal() {

    const e = {

        x: 0,
        y: 0
    },
t = this.boundInternal;
t.reset();
const o = HSCore.Util.Math.Vec2.fromCoordinate(this),
i = HSCore.Util.Math.rotatePointCW(e, {

    x: -.05,
    y: .05
}, 0).add(this),
n = HSCore.Util.Math.rotatePointCW(e, {

    x: .05,
    y: .05
}, 0).add(this),
r = [i,
    n,
    {

        x: 2 * o.x - i.x,
        y: 2 * o.y - i.y
    },
{

    x: 2 * o.x - n.x,
    y: 2 * o.y - n.y
}];
for (const e of r) t.appendPoint(e);
this.outline = r
}
isValid() {

    if (!super.isValid()) return !1;
    const e = new THREE.Vector3(this.target_x - this.x, this.target_y - this.y, this.target_z - this.z);
    if (0   == =  e.x  &&  0   == =  e.y  &&  0  ! ==   e.z) return !1;
    const t = new THREE.Vector3(this.x, this.y, 0),
    o = new THREE.Vector3(this.target_x, this.target_y, this.target_z);
    return !GeLib.VectorUtils.isPointEqual(t, o)
}
move(e, t) {

    const o = HSCore.Util.Object.isValidNumber.bind(HSCore.Util.Object);
    o(e)  &&  o(t) ? (this.x  +=  e, this.target_x  +=  e, this.y  +=  t, this.target_y  +=  t) : a.Logger.console.assert(!1, `${
        this.tag
    }: invalid values (${
    e
}, ${
t
}).`)
}
moveTo(e, t) {

    const o = e - this.x,
    i = t - this.y;
    this.move(o, i)
}
clone() {

    const e = new h;
    return e._flag = this._flag,
    e.type = this.type,
    e.view_type = this.view_type,
    e.x = this.x,
    e.y = this.y,
    e.z = this.z,
    e.target_x = this.target_x,
    e.target_y = this.target_y,
    e.target_z = this.target_z,
    e.horizontal_fov = this.horizontal_fov,
    e.pitch = this.pitch,
    e.near = this.near,
    e.clip = this.clip,
    e.zoom = this.zoom,
    e
}
}
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "view_type", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "x", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "y", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "z", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "target_x", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "target_y", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "target_z", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "horizontal_fov", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "render_fov", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "pitch", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "near", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "clip", void 0),
i([(0, n.EntityField)({

        noTransaction: !0
    })], h.prototype, "zoom", void 0),
t.Camera = h,
r.Entity.registerClass(HSConstants.ModelClass.NgCamera, h)
}
