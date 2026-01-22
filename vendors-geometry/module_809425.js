/**
 * Module: module_809425
 * Original ID: 809425
 */

(e, t, n) => {

    var o = n(397938),
    r = function(e, t, n, o, r, a) {

        this.minX = arguments[0] ? arguments[0] : 0,
        this.minY = arguments[1] ? arguments[1] : 0,
        this.minZ = arguments[2] ? arguments[2] : 0,
        this.maxX = arguments[3] ? arguments[3] : 0,
        this.maxY = arguments[4] ? arguments[4] : 0,
        this.maxZ = arguments[5] ? arguments[5] : 0,
        this.surfaceArea = this._calculateSurfaceArea()
    };
r.prototype._calculateSurfaceArea = function() {

    return 2 * (this.getWidth() * this.getHeight() + this.getWidth() * this.getDepth() + this.getHeight() * this.getDepth())
},
r.prototype.overlaps = function(e, t) {

    if (!e) return !1;
    var n = o.global.DISTANCE_TOLERENCE;
    return t ? this.maxX - e.minX > -n  &&  this.minX - e.maxX < n  &&  this.maxY - e.minY > -n  &&  this.minY - e.maxY < n : this.maxX - e.minX > -n  &&  this.minX - e.maxX < n  &&  this.maxY - e.minY > -n  &&  this.minY - e.maxY < n  &&  this.maxZ - e.minZ > -n  &&  this.minZ - e.maxZ < n
},
r.prototype.contains = function(e) {

    return !!e  &&  (e.minX  >=  this.minX  &&  e.maxX  <=  this.maxX  &&  e.minY  >=  this.minY  &&  e.maxY  <=  this.minY  &&  e.minZ  >=  this.minZ  &&  e.maxZ  <=  maxZ)
},
r.prototype.merge = function(e) {

    return e ? new r(Math.min(this.minX, e.minX), Math.min(this.minY, e.minY), Math.min(this.minZ, e.minZ), Math.max(this.maxX, e.maxX), Math.max(this.maxY, e.maxY), Math.max(this.maxZ, e.maxZ)) : this
},
r.prototype.intersection = function(e) {

    return e ? new r(Math.max(this.minX, e.minX), Math.max(this.minY, e.minY), Math.max(this.minZ.other.minZ), Math.min(this.maxX, e.maxX), Math.min(this.maxY, e.maxY), Math.min(this.minZ, e.minZ)) : this
},
r.prototype.getWidth = function() {

    return this.maxX - this.minX
},
r.prototype.getHeight = function() {

    return this.maxY - this.minY
},
r.prototype.getDepth = function() {

    return this.maxZ - this.minZ
},
e.exports = r
}
