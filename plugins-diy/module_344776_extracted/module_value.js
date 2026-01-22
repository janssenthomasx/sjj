/**
 * Module: module_value
 * Original ID: value
 */

function() {

    var e = HSCore.Util.Math.Vec2.lerp(this._workPath[0], this._workPath[1], .5),
    t = this._findClosestBaseCabinet(e);
    this._depth = t.YLength,
    this._moveDirection = new THREE.Vector3(this._workPath[1].x - this._workPath[0].x, this._workPath[1].y - this._workPath[0].y, 0).normalize();
    var n = new THREE.Vector3(0, 0, 1),
    a = new THREE.Vector3(0, 0, 0).cross(n, this._moveDirection),
    o = new THREE.Vector3(this._referencePos.x - e.x, this._referencePos.y - e.y, 0).normalize();
    a.dot(o) < 0  &&  a.negate(),
    this._frontDir = a;
    var i = HSCore.Util.Math.lineLineAngleCCW({

        x: 0,
        y: 0
    }, this._frontDir, {

    x: 0,
    y: 0
}, {

x: 0,
y: -1
});
this._rotation = -i,
this._height = t.z + t.ZLength + this._areaInfo.height
}
