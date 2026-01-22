/**
 * Module: module_add
 * Original ID: add
 */

function(e, t) {

    var n = u();
    t  >=  0  &&  t  <=  n.length ? (v.keys = [].concat((0, i.default)(v.keys.slice(0, t)), [v.id], (0, i.default)(v.keys.slice(t))), o([].concat((0, i.default)(n.slice(0, t)), [e], (0, i.default)(n.slice(t))))) : (v.keys = [].concat((0, i.default)(v.keys), [v.id]), o([].concat((0, i.default)(n), [e]))),
    v.id  +=  1
}
