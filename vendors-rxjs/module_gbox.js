/**
 * Module: module_gbox
 * Original ID: gbox
 */

function() {

    var e = this.bbox(),
    t = this.transform();
    return e.x  +=  t.x,
    e.x2  +=  t.x,
    e.cx  +=  t.x,
    e.y  +=  t.y,
    e.y2  +=  t.y,
    e.cy  +=  t.y,
    e
}
