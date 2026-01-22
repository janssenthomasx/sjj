/**
 * Module: module_397938
 * Original ID: 397938
 */

e => {

    function t() {

        this.setByUnit("m")
    }
t.prototype.setByUnit = function(e) {

    switch (e) {

        case "m":
        default:
        this._setByMeter();
        break;
        case "cm":
        this._setByCentiMeter()
    }
},
t.prototype._setByMeter = function() {

    this.EQUAL_TOLERANCE = 1e-7,
    this.DISTANCE_TOLERENCE = 1e-7,
    this.PLANE_DISTANCE_TOLERENCE = 1e-6,
    this.DISTANCE_SQ_TOLERENCE = 1e-14,
    this.VECTOR_EQUAL_TOLERANCE = 1e-5,
    this.CLIPPER_MINI_AREA = 1e-7,
    this.CLIPPER_SCALE_FACTOR = 1e7,
    this.CLIPPER_MINI_AREA_SCALE = this.CLIPPER_MINI_AREA * this.CLIPPER_SCALE_FACTOR * this.CLIPPER_SCALE_FACTOR,
    this.KDTREE_SQ_NEAREST_TOL = 1e-10
},
t.prototype._setByCentiMeter = function() {

    this.EQUAL_TOLERANCE = 1e-5,
    this.DISTANCE_TOLERENCE = 1e-5,
    this.PLANE_DISTANCE_TOLERENCE = 1e-4,
    this.DISTANCE_SQ_TOLERENCE = 1e-10,
    this.VECTOR_EQUAL_TOLERANCE = 1e-5,
    this.CLIPPER_MINI_AREA = .001,
    this.CLIPPER_SCALE_FACTOR = 1e5,
    this.CLIPPER_MINI_AREA_SCALE = this.CLIPPER_MINI_AREA * this.CLIPPER_SCALE_FACTOR * this.CLIPPER_SCALE_FACTOR,
    this.KDTREE_SQ_NEAREST_TOL = 1e-6
},
t.global = new t,
e.exports = t
}
