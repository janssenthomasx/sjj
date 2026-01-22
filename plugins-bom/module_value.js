/**
 * Module: module_value
 * Original ID: value
 */

function(e) {

    var t = this,
    a = {
    };
a.entity = (0, u.turnEntityToBom3Entity)(e);
var n = e.getChildren();
return a.tubes = n.map((function(e) {

    return new d.B3ConcealedWorkTube(t.context).buildBom3Data(e)
})),
a
}
