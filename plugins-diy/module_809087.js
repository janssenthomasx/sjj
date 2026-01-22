/**
 * Module: module_809087
 * Original ID: 809087
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    if (!t) return;
    var a = t.json ? t.json : t;
    if (!a) return;
    var o = a.states.find((function(e) {

        return "ID_handlefree_flag"   == =  e.localId
    }));
if (!o) return;
var i = a.states.find((function(e) {

    return "ID_door_offset_h"   == =  e.localId
})),
r = a.constraints.find((function(e) {

    return "id_doorAsm_h_eq"   == =  e.localId
}));
i  &&  r  &&  1   == =  o.value  &&  (r.equation = "id_doorAsm_h = ID_H - ID_door_offset_h");
if (n  &&  n.json  &&  Array.isArray(n.json.children)) {

    var l = [];
    n.json.children.forEach((function(e) {

        e.localId  &&  0   == =  e.localId.toLowerCase().indexOf("id_handle")  &&  l.push(e.localId)
    })),
n.excluded  ||  (n.excluded = {
}),
n.excluded.children  ||  (n.excluded.children = []),
l.forEach((function(e) {

    -1   == =  n.excluded.children.indexOf(e)  &&  n.excluded.children.push(e)
}))
}
}
}
